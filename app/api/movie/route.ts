import { NextRequest, NextResponse } from "next/server";
import { fetchPopularMovies, fetchRandomMovie } from "../../lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  try {
    // POPULAR
    if (type === "popular") {
      const movies = await fetchPopularMovies();
      return NextResponse.json({ movies });
    }

    // RANDOM
    if (type === "random") {
      const movie = await fetchRandomMovie();
      return NextResponse.json({ movie });
    }

    // SEARCH (NEW)
    if (type === "search") {
      const query = searchParams.get("query");

      if (!query) {
        return NextResponse.json({ movies: [] });
      }

      const tmdbRes = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          query
        )}&api_key=${process.env.TMDB_API_KEY}`
      );

      if (!tmdbRes.ok) {
        return NextResponse.json(
          { error: "TMDB search failed" },
          { status: 500 }
        );
      }

      const data = await tmdbRes.json();

      const movies = (data.results || []).map((m: any) => ({
        id: m.id,
        title: m.title,
        poster: m.poster_path
          ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
          : "/no-poster.png",
        year: m.release_date?.slice(0, 4) || "N/A",
        rating: m.vote_average || 0,
      }));

      return NextResponse.json({ movies });
    }

    // INVALID TYPE
    return NextResponse.json(
      { error: "Invalid type parameter" },
      { status: 400 }
    );
  } catch (error: unknown) {
    console.error("API Error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to fetch movies";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}