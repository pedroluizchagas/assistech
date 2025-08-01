import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { OSListQuery, OSCreateData, OSUpdateData } from './types';

// OS Queries
export function useOSList(query: OSListQuery) {
  return useQuery({
    queryKey: ['os', 'list', query],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (query.page) params.append('page', query.page.toString());
      if (query.limit) params.append('limit', query.limit.toString());
      if (query.status?.length) params.append('status', query.status.join(','));
      if (query.technician) params.append('technician', query.technician);
      if (query.from) params.append('from', query.from);
      if (query.to) params.append('to', query.to);

      const response = await api.get(`/api/os?${params.toString()}`);
      return response.data;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useOS(id: string) {
  return useQuery({
    queryKey: ['os', 'detail', id],
    queryFn: async () => {
      const response = await api.get(`/api/os/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// OS Mutations
export function useCreateOS() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: OSCreateData) => {
      const response = await api.post('/api/os', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['os', 'list'] });
    },
  });
}

export function useUpdateOS() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: OSUpdateData }) => {
      const response = await api.patch(`/api/os/${id}`, data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['os', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['os', 'detail', data.id] });
    },
  });
}

export function useDeleteOS() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/os/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['os', 'list'] });
    },
  });
}

// Inventory Queries
export function useInventoryList(query: {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  isActive?: boolean;
}) {
  return useQuery({
    queryKey: ['inventory', 'list', query],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (query.page) params.append('page', query.page.toString());
      if (query.limit) params.append('limit', query.limit.toString());
      if (query.category) params.append('category', query.category);
      if (query.brand) params.append('brand', query.brand);
      if (query.isActive !== undefined) params.append('isActive', query.isActive.toString());

      const response = await api.get(`/api/parts?${params.toString()}`);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
  });
}

export function useInventoryItem(id: string) {
  return useQuery({
    queryKey: ['inventory', 'detail', id],
    queryFn: async () => {
      const response = await api.get(`/api/parts/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
}

export function useStockLowAlerts() {
  return useQuery({
    queryKey: ['inventory', 'stock-low'],
    queryFn: async () => {
      const response = await api.get('/api/parts/stock/low');
      return response.data;
    },
    staleTime: 1 * 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Inventory Mutations
export function useCreateInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/api/parts', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['inventory', 'stock-low'] });
    },
  });
}

export function useUpdateInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await api.patch(`/api/parts/${id}`, data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['inventory', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['inventory', 'detail', data.id] });
      queryClient.invalidateQueries({ queryKey: ['inventory', 'stock-low'] });
    },
  });
}

export function useDeleteInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/parts/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['inventory', 'stock-low'] });
    },
  });
}

// Billing Queries
export function useBillingSummary() {
  return useQuery({
    queryKey: ['billing', 'summary'],
    queryFn: async () => {
      const response = await api.get('/api/billing/summary');
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}

export function useBillingHistory(query: {
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
  status?: string;
}) {
  return useQuery({
    queryKey: ['billing', 'history', query],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (query.page) params.append('page', query.page.toString());
      if (query.limit) params.append('limit', query.limit.toString());
      if (query.from) params.append('from', query.from);
      if (query.to) params.append('to', query.to);
      if (query.status) params.append('status', query.status);

      const response = await api.get(`/api/billing/history?${params.toString()}`);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
  });
}

export function useBillingInvoice(id: string) {
  return useQuery({
    queryKey: ['billing', 'invoice', id],
    queryFn: async () => {
      const response = await api.get(`/api/billing/invoices/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}

// Billing Mutations
export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/api/billing/invoices', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['billing', 'summary'] });
      queryClient.invalidateQueries({ queryKey: ['billing', 'history'] });
    },
  });
}

export function useUpdateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await api.patch(`/api/billing/invoices/${id}`, data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['billing', 'summary'] });
      queryClient.invalidateQueries({ queryKey: ['billing', 'history'] });
      queryClient.invalidateQueries({ queryKey: ['billing', 'invoice', data.id] });
    },
  });
}

// Dashboard Queries
export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: async () => {
      const response = await api.get('/api/dashboard/stats');
      return response.data;
    },
    staleTime: 1 * 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useDashboardCharts() {
  return useQuery({
    queryKey: ['dashboard', 'charts'],
    queryFn: async () => {
      const response = await api.get('/api/dashboard/charts');
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
  });
} 