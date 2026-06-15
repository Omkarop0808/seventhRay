export const API_BASE_URL = 'http://127.0.0.1:8080/api';

export interface Contract {
  id: string;
  title: string;
  description: string;
  status: string;
  ownerName: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowHistory {
  id: string;
  previousStatus: string;
  newStatus: string;
  changedBy: string;
  changedAt: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

const getHeaders = (token?: string) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const fetchContracts = async (page = 0, size = 10, search?: string, status?: string, token?: string): Promise<PaginatedResponse<Contract>> => {
  const params = new URLSearchParams({
    page: page.toString(),
    size: size.toString(),
  });
  
  if (search) params.append('search', search);
  if (status) params.append('status', status);

  const res = await fetch(`${API_BASE_URL}/contracts?${params.toString()}`, { 
    cache: 'no-store',
    headers: getHeaders(token)
  });
  if (!res.ok) throw new Error('Failed to fetch contracts');
  return res.json();
};

export const fetchContractDetails = async (id: string, token?: string): Promise<Contract> => {
  const res = await fetch(`${API_BASE_URL}/contracts/${id}`, { 
    cache: 'no-store',
    headers: getHeaders(token)
  });
  if (!res.ok) throw new Error('Failed to fetch contract details');
  return res.json();
};

export const fetchContractHistory = async (id: string, token?: string): Promise<WorkflowHistory[]> => {
  const res = await fetch(`${API_BASE_URL}/contracts/${id}/history`, { 
    cache: 'no-store',
    headers: getHeaders(token)
  });
  if (!res.ok) throw new Error('Failed to fetch contract history');
  return res.json();
};

export const login = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Login failed');
  }
  return res.json(); // { token, name }
};

export const signup = async (name: string, email: string, password: string) => {
  const res = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Signup failed');
  }
  return res.json(); // { token, name }
};
