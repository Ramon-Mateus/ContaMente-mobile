// Configuração base para a API
const API_BASE_URL = 'https://sua-api.com/api'; // Substitua pela URL da sua API .NET

// Função helper para fazer requisições
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

// Serviços da API
export const api = {
  // Transações
  getTransactions: () => apiRequest('/transactions'),
  createTransaction: (transaction: any) => 
    apiRequest('/transactions', {
      method: 'POST',
      body: JSON.stringify(transaction),
    }),
  updateTransaction: (id: string, transaction: any) =>
    apiRequest(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(transaction),
    }),
  deleteTransaction: (id: string) =>
    apiRequest(`/transactions/${id}`, { method: 'DELETE' }),

  // Categorias
  getCategories: () => apiRequest('/categories'),
  
  // Resumo financeiro
  getSummary: () => apiRequest('/summary'),
};
