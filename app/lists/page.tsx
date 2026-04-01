"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Movie } from "../types/movie";

export default function Page() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [latest, setLatest] = useState<Movie[]>([]);
  const [highRated, setHighRated] = useState<Movie[]>([]);
  const [joes, setJoes] = useState<Movie[]>([]);
  const [best, setBest] = useState<Movie[]>([]);
  const [randomMovie, setRandomMovie] = useState<Movie | null>(null);

  const getRandomMovie = () => {
    const movie = movies[Math.floor(Math.random() * movies.length)];
    setRandomMovie(movie);
  };

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const res = await fetch("/api/movie?type=popular");
        const data = await res.json();
        const list = data.movies || [];

        // Sort by rating (highest → lowest)
        const sortedByRating = [...list].sort((a, b) => b.rating - a.rating);

        // Sort by year (newest → oldest)
        const sortedByYear = [...list].sort((a, b) => b.year - a.year);

        // Build sections
        const latestReleases = sortedByYear.slice(0, 8);
        const highRatedMovies = sortedByRating.filter((m) => m.rating >= 7.5).slice(0, 8);
        const joesPicks = sortedByRating.slice(8, 16);
        const bestMovies = sortedByRating.slice(0, 8);

        // Save all groups
        setMovies(list);
        setLatest(latestReleases);
        setHighRated(highRatedMovies);
        setJoes(joesPicks);
        setBest(bestMovies);
      } catch (err) {
        console.error(err);
      }
    };

    loadPopular();
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">

      {/* Header */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-2xl">🎬</span>
          </div>
        </div>

        <h1 className="text-4xl font-black tracking-wider mb-2">
          MOVIE RANKING DATABASE
        </h1>

        <p className="text-gray-400 text-sm mb-6">
          WHAT TO WATCH, AND WHERE TO WATCH IT.
        </p>

        <div className="flex gap-3 justify-center mb-6 flex-wrap">
          <button
            onClick={getRandomMovie}
            className="bg-red-400 text-black px-6 py-2 font-bold text-sm rounded"
          >
            RANDOM MOVIE GENERATOR
          </button>

          <button className="bg-red-600 text-white px-6 py-2 font-bold text-sm rounded">
            HOLIDAY MOVIE GENERATOR
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          <button className="bg-gray-700 text-gray-300 px-3 py-2 rounded text-sm">
            Filters
          </button>

          <input
            type="text"
            placeholder="Use filters to find where movies are streaming, and more..."
            className="flex-1 bg-gray-800 px-3 py-2 rounded text-sm text-gray-300 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-5xl mx-auto space-y-12">

        {/* ⭐ Latest Releases */}
        <section>
          <h2 className="text-red-300 font-black text-sm mb-4">Latest Releases</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {latest.map((movie) => (
              <div
                key={movie.id}
                onClick={() => setRandomMovie(movie)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded bg-gray-800 aspect-[3/4.5] mb-2">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:opacity-80 transition"
                  />
                </div>

                <div className="bg-white text-black p-2 rounded text-xs">
                  <div className="font-bold truncate">{movie.title}</div>
                  <div className="text-gray-600">{movie.year}</div>
                  <div className="text-yellow-500 font-bold mt-1">
                    ⭐ {movie.rating.toFixed(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ⭐ Weekly Streaming — Joe's Picks */}
        <section>
          <h2 className="text-red-300 font-black text-sm mb-4">
            WEEKLY STREAMING MOVIES SUGGESTIONS
          </h2>

          <h3 className="text-red-300 text-xs font-bold mb-3">JOE'S PICKS</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {joes.map((movie) => (
              <div
                key={movie.id}
                onClick={() => setRandomMovie(movie)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded bg-gray-800 aspect-[3/4.5] mb-2">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:opacity-80 transition"
                  />
                </div>

                <div className="bg-white text-black p-2 rounded text-xs">
                  <div className="font-bold truncate">{movie.title}</div>
                  <div className="text-gray-600">{movie.year}</div>
                  <div className="text-yellow-500 font-bold mt-1">
                    ⭐ {movie.rating.toFixed(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ⭐ Best Movies (Top Rated) */}
        <section>
          <h2 className="text-red-300 font-black text-sm mb-4">
            BEST MOVIES (TOP RATED)
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {best.map((movie) => (
              <div
                key={movie.id}
                onClick={() => setRandomMovie(movie)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded bg-gray-800 aspect-[3/4.5] mb-2">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:opacity-80 transition"
                  />
                </div>

                <div className="bg-white text-black p-2 rounded text-xs">
                  <div className="font-bold truncate">{movie.title}</div>
                  <div className="text-gray-600">{movie.year}</div>
                  <div className="text-yellow-500 font-bold mt-1">
                    ⭐ {movie.rating.toFixed(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Modal */}
      {randomMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg max-w-2xl w-full p-6">
            <div className="flex gap-6">
              <Image
                src={randomMovie.poster}
                alt={randomMovie.title}
                width={192}
                height={288}
                className="object-cover rounded"
              />

              <div>
                <h2 className="text-3xl font-black mb-2">
                  {randomMovie.title}
                </h2>

                <p className="text-gray-400 mb-4">{randomMovie.year}</p>

                <div className="flex items-center gap-2 mb-6">
                  <span className="text-2xl">⭐</span>
                  <span className="text-xl font-bold">
                    {randomMovie.rating}/10
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setRandomMovie(null)}
                    className="bg-gray-700 text-white px-4 py-2 rounded font-bold"
                  >
                    Close
                  </button>

                  <button
                    onClick={getRandomMovie}
                    className="bg-red-400 text-black px-4 py-2 rounded font-bold"
                  >
                    Another Random
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}