"use client";

import Image from "next/image";
import { Movie } from "../types/movie";

type MovieCardVariant = "grid" | "small" | "rated" | "detailed";

export default function MovieCard({
  movie,
  variant = "grid",
}: {
  movie: Movie;
  variant?: MovieCardVariant;
}) {
  const basePoster = (
    <div className="relative overflow-hidden rounded bg-gray-800 aspect-2/3 mb-2 group">
      {movie.poster ? (
        <Image
          src={movie.poster}
          alt={movie.title}
          fill
          className="object-cover group-hover:opacity-80 transition-opacity duration-200"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-700 text-gray-400">
          <span className="text-2xl">🎬</span>
        </div>
      )}
    </div>
  );

  if (variant === "small") {
    return (
      <div>
        {basePoster}
        <div className="bg-white text-black p-2 rounded text-xs">
          <div className="font-bold truncate">{movie.title}</div>
          <div className="text-gray-600">{movie.year}</div>
        </div>
      </div>
    );
  }

  if (variant === "rated") {
    return (
      <div className="relative">
        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded shadow-lg z-10">
          ⭐ {movie.rating.toFixed(1)}
        </div>
        {basePoster}
        <div className="bg-white text-black p-2 rounded text-xs">
          <div className="font-bold truncate">{movie.title}</div>
          <div className="text-gray-600">{movie.year}</div>
        </div>
      </div>
    );
  }

  if (variant === "detailed") {
    return (
      <div className="bg-gray-800 rounded-lg p-4 max-w-sm">
        <div className="relative overflow-hidden rounded mb-3 group">
          {movie.poster ? (
            <Image
              src={movie.poster}
              alt={movie.title}
              width={200}
              height={300}
              className="w-full h-auto object-cover group-hover:opacity-80 transition-opacity duration-200"
            />
          ) : (
            <div className="w-full h-48 flex items-center justify-center bg-gray-700 text-gray-400 rounded">
              <span className="text-4xl">🎬</span>
            </div>
          )}
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-lg text-white truncate">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">{movie.year}</span>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-white font-semibold">
                {movie.rating.toFixed(1)}
              </span>
            </div>
          </div>
          {movie.overview && (
            <p className="text-gray-300 text-sm line-clamp-3">
              {movie.overview}
            </p>
          )}
        </div>
      </div>
    );
  }

  // default "grid"
  return (
    <div>
      {basePoster}
      <div className="bg-white text-black p-2 rounded text-xs">
        <div className="font-bold truncate">{movie.title}</div>
        <div className="text-gray-600">{movie.year}</div>
      </div>
    </div>
  );
}
