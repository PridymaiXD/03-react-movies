import axios from 'axios';
import { type Movie } from '../types/movie';


interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  if (!token) {
    throw new Error('TMDB access token is missing. Please check your .env file.');
  }

  const response = await axios.get<TMDBResponse>(`${TMDB_BASE_URL}/search/movie`, {
    params: {
      query,
      include_adult: false,
      language: 'en-US',
      page: 1,
    },
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });

  return response.data.results;
};