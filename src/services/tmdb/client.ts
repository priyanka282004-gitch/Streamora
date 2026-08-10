const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

export const isApiKeyValid = (): boolean => {
  return Boolean(API_KEY && API_KEY !== 'your_tmdb_api_key_here' && API_KEY.trim() !== '');
};

export async function fetchTMDB<T>(endpoint: string, params: Record<string, string | number | undefined> = {}): Promise<T> {
  if (!isApiKeyValid()) {
    throw new Error('MISSING_API_KEY');
  }

  const queryParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'en-US',
  });

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'all') {
      queryParams.append(key, String(value));
    }
  });

  const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}?${queryParams.toString()}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('INVALID_API_KEY');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    console.warn(`[TMDB API Error] Request to ${endpoint} failed:`, error);
    throw error;
  }
}
