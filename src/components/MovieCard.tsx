// src/components/MovieCard.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Film, Star } from "lucide-react";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function MovieCard({ movie }: MovieCardProps) {
  const [hasImageError, setHasImageError] = useState<boolean>(false);

  const posterUrl =
    movie.poster_path && !hasImageError
      ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
      : null;

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "N/A";

  return (
    // Dùng Link thay cho thẻ div/a thường để chuyển trang SPA không bị F5 tải lại web
    // Thêm class "block" vì mặc định thẻ <a> là inline
    <Link to={`/movie/${movie.id}`} className="movie-card block">
      <div className="movie-poster-box">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-poster"
            onError={() => setHasImageError(true)}
          />
        ) : (
          <div className="movie-poster-fallback">
            <Film className="w-10 h-10 text-slate-600" />
            <span>No Poster</span>
          </div>
        )}
      </div>

      <div className="movie-info">
        <h3 className="movie-title" title={movie.title}>
          {movie.title}
        </h3>

        <div className="movie-meta">
          <span>{releaseYear}</span>
          <span className="movie-rating">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
