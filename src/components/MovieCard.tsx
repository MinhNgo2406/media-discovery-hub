// src/components/MovieCard.tsx
import { Star } from "lucide-react";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function MovieCard({ movie }: MovieCardProps) {
  // Ghép link ảnh đầy đủ nếu có poster_path
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : "";

  // Cắt lấy năm phát hành (4 ký tự đầu)
  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "N/A";

  return (
    <div className="movie-card">
      <div className="movie-poster-box">
        <img src={posterUrl} alt={movie.title} className="movie-poster" />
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
    </div>
  );
}
