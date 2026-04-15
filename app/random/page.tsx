"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Movie } from "../types/movie";

const sampleMovies: Movie[] = [];

export default function Home() {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usingSample, setUsingSample] = useState(false);

  const loadRandomMovie = async () => {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/movie?type=random", { cache: "no-store" });

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`API ${res.status} ${body}`);
      }

      const data = await res.json();

      if (data?.movie && data.movie.title) {
        setMovie(data.movie);
        setUsingSample(false);
      } else {
        throw new Error("API returned invalid random movie");
      }
    } catch (err: any) {
      console.error("Failed to load random movie:", err);

      const isInvalidKey =
        err?.message?.includes("Invalid API key") ||
        err?.message?.includes("TMDB 401");

      if (!isInvalidKey) {
        setError("Failed to load random movie. Please try again.");
      }

      const fallback =
        sampleMovies[Math.floor(Math.random() * sampleMovies.length)];
      setMovie(fallback);
      setUsingSample(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRandomMovie();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-4 sm:p-10 text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-red-500 mb-4">
        Random Movie
      </h1>

      {error && (
        <div className="mb-6 p-4 border border-red-500 rounded-lg bg-red-900/50 text-red-200">
          <strong>Load error:</strong> {error}
        </div>
      )}

      <button
        onClick={loadRandomMovie}
        disabled={loading}
        className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors"
      >
        {loading ? "Loading random movie..." : "Get Random Movie"}
      </button>

      {movie && (
        <div className="mt-8 p-6 border border-red-500 rounded-lg max-w-md mx-auto bg-gray-900">
          <h2 className="text-xl sm:text-2xl font-bold text-red-400 mb-4">
            {movie.title}
          </h2>

          <Image
            src={movie.poster}
            alt={movie.title}
            width={300}
            height={450}
            className="rounded-lg mx-auto w-full max-w-[300px] h-auto"
          />

          <p className="text-sm sm:text-base text-gray-200 mt-4">
            {movie.overview || "No description available."}
          </p>

          <p className="text-gray-400 mt-2">
            Year {movie.year}, Rating {movie.rating.toFixed(1)}
            <span className="text-2xl">⭐</span>
          </p>

          {usingSample && (
            <p className="text-yellow-300 mt-1">Using sample fallback movie</p>
          )}
        </div>
      )}
    </main>
  );
}