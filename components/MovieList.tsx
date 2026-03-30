"use client";

export default function MovieList({ movies, deleteMovie, setMovieToEdit }: any) {
  if (movies.length === 0) {
    return <p className="text-gray-500 text-center">Nu există filme adăugate încă.</p>;
  }

  return (
    <div className="bg-white p-4 rounded shadow-md text-black">
      <h2 className="text-xl font-bold mb-4">Lista Filme</h2>
      <ul>
        {movies.map((movie: any) => (
          <li key={movie.id} className="border-b py-3 flex justify-between items-center">
            <div>
              <p className="font-bold">{movie.titlu} <span className="text-gray-500 font-normal">({movie.an})</span></p>
              <p className="text-sm text-gray-600">Gen: {movie.gen} | Rating: {movie.rating}/10</p>
            </div>
            <div>
              <button onClick={() => setMovieToEdit(movie)} className="bg-yellow-400 text-white px-3 py-1 rounded mr-2">
                Editează
              </button>
              <button onClick={() => deleteMovie(movie.id)} className="bg-red-500 text-white px-3 py-1 rounded">
                Șterge
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}