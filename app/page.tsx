"use client";
import { useState, useEffect } from "react";
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);
  const [movieToEdit, setMovieToEdit] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedMovies = localStorage.getItem("filme-data");
    if (storedMovies) {
      setMovies(JSON.parse(storedMovies));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("filme-data", JSON.stringify(movies));
    }
  }, [movies, isLoaded]);

  const addMovie = (newMovie: any) => {
    setMovies([...movies, newMovie]);
  };

  const updateMovie = (updatedMovie: any) => {
    setMovies(movies.map((movie) => (movie.id === updatedMovie.id ? updatedMovie : movie)));
    setMovieToEdit(null);
  };

  const deleteMovie = (id: any) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-black">Aplicație Filme</h1>
        
        <MovieForm 
          addMovie={addMovie} 
          movieToEdit={movieToEdit} 
          updateMovie={updateMovie} 
          clearEdit={() => setMovieToEdit(null)} 
        />

        <MovieList 
          movies={movies} 
          deleteMovie={deleteMovie} 
          setMovieToEdit={setMovieToEdit} 
        />
      </div>
    </main>
  );
}