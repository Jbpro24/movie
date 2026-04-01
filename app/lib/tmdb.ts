import { Movie } from "../types/movie";

const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";


function toMovie(item: any): Movie {
  return {
    id: item.id,
    title: item.title || item.name || "Unknown",
    year: item.release_date ? Number(item.release_date.slice(0, 4)) : 0,
    rating: Number(item.vote_average) || 0,
    poster: item.poster_path ? `${IMG}${item.poster_path}` : "",
    overview: item.overview || "",
  };
}

async function tmdbFetch(path: string) {
  const key = process.env.TMDB_API_KEY;

  if (!key) throw new Error("TMDB_API_KEY missing or empty");

  const separator = path.includes("?") ? "&" : "?";
  const url = `${BASE}/${path}${separator}api_key=${encodeURIComponent(key)}`;

  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`TMDB ${res.status} ${res.statusText}${body ? `: ${body}` : ""}`);
  }

  return res.json();
}

export async function fetchPopularMovies(page = 1) {
  const data = await tmdbFetch(`movie/popular?language=en-US&page=${page}`);
  return (data.results || []).map(toMovie);
}

export async function fetchRandomMovie() {
  const list = await fetchPopularMovies();
  return list[Math.floor(Math.random() * list.length)];
}