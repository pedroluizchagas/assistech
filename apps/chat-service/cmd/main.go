package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/gorilla/handlers"
	"github.com/gorilla/mux"
	"github.com/gorilla/websocket"
	"github.com/sirupsen/logrus"
)

// Message representa uma mensagem do chat
type Message struct {
	ID        string    `json:"id"`
	TenantID  string    `json:"tenant_id"`
	UserID    string    `json:"user_id"`
	Content   string    `json:"content"`
	Type      string    `json:"type"` // text, image, file
	Timestamp time.Time `json:"timestamp"`
}

// Client representa um cliente WebSocket conectado
type Client struct {
	ID       string
	TenantID string
	UserID   string
	Conn     *websocket.Conn
	Send     chan []byte
	Hub      *Hub
}

// Hub gerencia todas as conexões WebSocket
type Hub struct {
	clients    map[*Client]bool
	broadcast  chan []byte
	register   chan *Client
	unregister chan *Client
	tenants    map[string]map[*Client]bool // tenant_id -> clients
	mutex      sync.RWMutex
}

// NewHub cria um novo hub
func NewHub() *Hub {
	return &Hub{
		clients:    make(map[*Client]bool),
		broadcast:  make(chan []byte),
		register:   make(chan *Client),
		unregister: make(chan *Client),
		tenants:    make(map[string]map[*Client]bool),
	}
}

// Run executa o hub
func (h *Hub) Run() {
	for {
		select {
		case client := <-h.register:
			h.mutex.Lock()
			h.clients[client] = true
			if h.tenants[client.TenantID] == nil {
				h.tenants[client.TenantID] = make(map[*Client]bool)
			}
			h.tenants[client.TenantID][client] = true
			h.mutex.Unlock()

		case client := <-h.unregister:
			h.mutex.Lock()
			if _, ok := h.clients[client]; ok {
				delete(h.clients, client)
				close(client.Send)
				if h.tenants[client.TenantID] != nil {
					delete(h.tenants[client.TenantID], client)
				}
			}
			h.mutex.Unlock()

		case message := <-h.broadcast:
			h.mutex.RLock()
			for client := range h.clients {
				select {
				case client.Send <- message:
				default:
					close(client.Send)
					delete(h.clients, client)
				}
			}
			h.mutex.RUnlock()
		}
	}
}

// BroadcastToTenant envia mensagem para todos os clientes de um tenant
func (h *Hub) BroadcastToTenant(tenantID string, message []byte) {
	h.mutex.RLock()
	defer h.mutex.RUnlock()
	
	if clients, exists := h.tenants[tenantID]; exists {
		for client := range clients {
			select {
			case client.Send <- message:
			default:
				close(client.Send)
				delete(h.clients, client)
				delete(clients, client)
			}
		}
	}
}

// readPump lê mensagens do WebSocket
func (c *Client) readPump() {
	defer func() {
		c.Hub.unregister <- c
		c.Conn.Close()
	}()

	c.Conn.SetReadLimit(512)
	c.Conn.SetReadDeadline(time.Now().Add(60 * time.Second))
	c.Conn.SetPongHandler(func(string) error {
		c.Conn.SetReadDeadline(time.Now().Add(60 * time.Second))
		return nil
	})

	for {
		_, message, err := c.Conn.ReadMessage()
		if err != nil {
			if websocket.IsUnexpectedCloseError(err, websocket.CloseGoingAway, websocket.CloseAbnormalClosure) {
				log.Printf("error: %v", err)
			}
			break
		}

		// Parse da mensagem
		var msg Message
		if err := json.Unmarshal(message, &msg); err != nil {
			log.Printf("error parsing message: %v", err)
			continue
		}

		// Adiciona metadados
		msg.ID = uuid.New().String()
		msg.TenantID = c.TenantID
		msg.UserID = c.UserID
		msg.Timestamp = time.Now()

		// Serializa e envia para o tenant
		messageBytes, _ := json.Marshal(msg)
		c.Hub.BroadcastToTenant(c.TenantID, messageBytes)
	}
}

// writePump escreve mensagens no WebSocket
func (c *Client) writePump() {
	ticker := time.NewTicker(54 * time.Second)
	defer func() {
		ticker.Stop()
		c.Conn.Close()
	}()

	for {
		select {
		case message, ok := <-c.Send:
			c.Conn.SetWriteDeadline(time.Now().Add(10 * time.Second))
			if !ok {
				c.Conn.WriteMessage(websocket.CloseMessage, []byte{})
				return
			}

			w, err := c.Conn.NextWriter(websocket.TextMessage)
			if err != nil {
				return
			}
			w.Write(message)

			if err := w.Close(); err != nil {
				return
			}
		case <-ticker.C:
			c.Conn.SetWriteDeadline(time.Now().Add(10 * time.Second))
			if err := c.Conn.WriteMessage(websocket.PingMessage, nil); err != nil {
				return
			}
		}
	}
}

// serveWs gerencia a conexão WebSocket
func serveWs(hub *Hub, w http.ResponseWriter, r *http.Request) {
	// Extrai tenant_id e user_id dos headers ou query params
	tenantID := r.Header.Get("X-Tenant-ID")
	if tenantID == "" {
		tenantID = r.URL.Query().Get("tenant_id")
	}

	userID := r.Header.Get("X-User-ID")
	if userID == "" {
		userID = r.URL.Query().Get("user_id")
	}

	if tenantID == "" || userID == "" {
		http.Error(w, "tenant_id and user_id required", http.StatusBadRequest)
		return
	}

	// Upgrade para WebSocket
	upgrader := websocket.Upgrader{
		CheckOrigin: func(r *http.Request) bool {
			return true // Em produção, validar origem
		},
	}

	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Println(err)
		return
	}

	client := &Client{
		ID:       uuid.New().String(),
		TenantID: tenantID,
		UserID:   userID,
		Hub:      hub,
		Conn:     conn,
		Send:     make(chan []byte, 256),
	}

	client.Hub.register <- client

	// Inicia goroutines para leitura e escrita
	go client.writePump()
	go client.readPump()
}

// healthCheck retorna status do serviço
func healthCheck(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"status":    "ok",
		"timestamp": time.Now().Format(time.RFC3339),
		"service":   "chat-service",
		"version":   "1.0.0",
	})
}

func main() {
	// Configuração do logger
	logger := logrus.New()
	logger.SetFormatter(&logrus.JSONFormatter{})
	logger.SetOutput(os.Stdout)

	// Cria hub
	hub := NewHub()
	go hub.Run()

	// Configuração do router
	router := mux.NewRouter()

	// Rotas
	router.HandleFunc("/healthz", healthCheck).Methods("GET")
	router.HandleFunc("/ws", func(w http.ResponseWriter, r *http.Request) {
		serveWs(hub, w, r)
	})

	// Middleware
	router.Use(handlers.CORS(
		handlers.AllowedOrigins([]string{"*"}),
		handlers.AllowedMethods([]string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}),
		handlers.AllowedHeaders([]string{"Content-Type", "Authorization", "X-Tenant-ID", "X-User-ID"}),
	))

	// Configuração do servidor
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	logger.Infof("Chat service starting on port %s", port)
	logger.Fatal(http.ListenAndServe(fmt.Sprintf(":%s", port), router))
} 