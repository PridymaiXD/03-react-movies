import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';
import { fetchMovies } from '../../services/movieService';
import { type Movie } from '../../types/movie';
import './App.module.css';

const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearchSubmit = async (query: string) => {
    try {
      setIsLoading(true);
      setIsError(false);
      setMovies([]); // Очищаем старые фильмы перед новым поиском

      const fetchedData = await fetchMovies(query);

      if (fetchedData.length === 0) {
        toast.error('No movies found for your request.');
        return;
      }

      setMovies(fetchedData);
    } catch (error) {
      setIsError(true);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <>
      <SearchBar onSubmit={handleSearchSubmit} />

      <main>
        {isLoading && <Loader />}
        
        {isError && <ErrorMessage />}

        {movies.length > 0 && !isLoading && !isError && (
          <MovieGrid movies={movies} onSelect={handleOpenModal} />
        )}
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}

      {/* Компонент для всплывающих уведомлений */}
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
};

export default App;