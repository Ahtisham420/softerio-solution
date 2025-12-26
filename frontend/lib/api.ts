// API client for connecting to backend server

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://backend.softeriosolutions.com';

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Submit contact form
export async function submitContactForm(data: ContactFormData): Promise<ApiResponse<any>> {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  return response.json();
}

// Get all contacts (admin)
export async function getContacts(page = 1, limit = 10, status?: string): Promise<ApiResponse<any>> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  
  if (status) {
    params.append('status', status);
  }

  const response = await fetch(`${API_URL}/api/contact?${params}`);
  return response.json();
}

// Get contact stats (admin)
export async function getContactStats(): Promise<ApiResponse<any>> {
  const response = await fetch(`${API_URL}/api/contact/stats`);
  return response.json();
}

// Health check
export async function checkHealth(): Promise<any> {
  const response = await fetch(`${API_URL}/api/health`);
  return response.json();
}

