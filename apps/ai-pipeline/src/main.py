from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from pydantic import BaseModel
from typing import Optional, List
import os
import json
import logging
from datetime import datetime

# Configuração de logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Assistência Técnica AI Pipeline",
    description="API para processamento de IA e análise de dados",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Models
class HealthResponse(BaseModel):
    status: str
    timestamp: str
    service: str
    version: str

class TranscriptionRequest(BaseModel):
    audio_url: str
    tenant_id: str

class TranscriptionResponse(BaseModel):
    text: str
    confidence: float
    language: str

class AnalysisRequest(BaseModel):
    text: str
    tenant_id: str
    context: Optional[str] = None

class AnalysisResponse(BaseModel):
    summary: str
    sentiment: str
    keywords: List[str]
    suggestions: List[str]

# Health check
@app.get("/healthz", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="ok",
        timestamp=datetime.now().isoformat(),
        service="ai-pipeline",
        version="1.0.0"
    )

# Transcrever áudio
@app.post("/transcribe", response_model=TranscriptionResponse)
async def transcribe_audio(
    request: TranscriptionRequest,
    authorization: str = Depends(security)
):
    try:
        # Aqui você implementaria a integração com Whisper
        # Por enquanto, retorna um mock
        logger.info(f"Transcribing audio for tenant: {request.tenant_id}")
        
        return TranscriptionResponse(
            text="Mock transcription text",
            confidence=0.95,
            language="pt-BR"
        )
    except Exception as e:
        logger.error(f"Error transcribing audio: {e}")
        raise HTTPException(status_code=500, detail="Error processing audio")

# Analisar texto
@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_text(
    request: AnalysisRequest,
    authorization: str = Depends(security)
):
    try:
        # Aqui você implementaria a análise com LLM
        # Por enquanto, retorna um mock
        logger.info(f"Analyzing text for tenant: {request.tenant_id}")
        
        return AnalysisResponse(
            summary="Resumo da análise do texto fornecido",
            sentiment="positive",
            keywords=["smartphone", "reparo", "técnico"],
            suggestions=[
                "Verificar disponibilidade de peças",
                "Agendar visita técnica",
                "Documentar problema detalhadamente"
            ]
        )
    except Exception as e:
        logger.error(f"Error analyzing text: {e}")
        raise HTTPException(status_code=500, detail="Error analyzing text")

# Gerar resposta automática
@app.post("/generate-response")
async def generate_response(
    request: AnalysisRequest,
    authorization: str = Depends(security)
):
    try:
        # Aqui você implementaria a geração de resposta com LLM
        logger.info(f"Generating response for tenant: {request.tenant_id}")
        
        return {
            "response": "Obrigado pelo contato. Vamos analisar seu caso e retornaremos em breve.",
            "confidence": 0.85,
            "suggested_actions": [
                "Agendar avaliação técnica",
                "Solicitar fotos do equipamento",
                "Verificar garantia"
            ]
        }
    except Exception as e:
        logger.error(f"Error generating response: {e}")
        raise HTTPException(status_code=500, detail="Error generating response")

# Middleware para logging
@app.middleware("http")
async def log_requests(request, call_next):
    start_time = datetime.now()
    response = await call_next(request)
    end_time = datetime.now()
    
    logger.info(
        f"{request.method} {request.url.path} - "
        f"{response.status_code} - "
        f"{(end_time - start_time).total_seconds():.3f}s"
    )
    
    return response

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port) 