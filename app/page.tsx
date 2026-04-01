"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Movie } from "./types/movie";

export default function RandomPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [randomMovie, setRandomMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load popular movies on mount (does NOT affect home or lists)
  useEffect(() => {
    loadPopular();
  }, []);

  const loadPopular = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/movie?type=popular");
      const data = await res.json();
      setMovies(data.movies || []);
    } catch (err: any) {
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  };

  // SEARCH — Only affects Random page
  const searchMovies = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/movie?type=search&query=${encodeURIComponent(searchTerm)}`
      );

      if (!res.ok) throw new Error("Search failed");

      const data = await res.json();
      setMovies(data.movies || []);
    } catch (err: any) {
      setError("Search failed");
    } finally {
      setLoading(false);
    }
  };

  // RANDOM — Only affects Random page
  const getRandomMovie = () => {
    if (movies.length === 0) return;
    const movie = movies[Math.floor(Math.random() * movies.length)];
    setRandomMovie(movie);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-black mb-6 text-center">
          Movie Rate
        </h1>

        {/* Search Bar */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search for a movie..."
            className="flex-1 bg-gray-800 px-3 py-2 rounded text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button
            onClick={searchMovies}
            className="bg-red-500 px-4 py-2 rounded font-bold"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="text-center text-gray-400">Loading...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}

        {/* Movie Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => setRandomMovie(movie)}
              className="cursor-pointer group"
            >
              <div className="relative aspect-[3/4.5] rounded overflow-hidden bg-gray-800">
                <Image
                  src={movie.poster}
                  alt={movie.title}
                  fill
                  className="object-cover group-hover:opacity-80 transition"
                />
              </div>

              <div className="mt-2 text-xs">
                <div className="font-bold truncate">{movie.title}</div>
                <div className="text-gray-400">{movie.year}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {randomMovie && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 p-6 rounded-lg max-w-lg w-full">
              <div className="flex gap-4">
                <Image
                  src={randomMovie.poster}
                  alt={randomMovie.title}
                  width={160}
                  height={240}
                  className="rounded object-cover"
                />

                <div>
                  <h2 className="text-2xl font-black mb-2">
                    {randomMovie.title}
                  </h2>

                  <p className="text-gray-400 mb-2">{randomMovie.year}</p>

                  <p className="text-yellow-400 font-bold mb-4">
                    ⭐ {randomMovie.rating}/10
                  </p>

                  <button
                    onClick={() => setRandomMovie(null)}
                    className="bg-gray-700 px-4 py-2 rounded font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}