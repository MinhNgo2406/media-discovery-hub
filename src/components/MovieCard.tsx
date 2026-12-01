// src/components/MovieCard.tsx
import { useState } from "react";
import { Film, Star } from "lucide-react";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function MovieCard({ movie }: MovieCardProps) {
  // State ghi nhận nếu đường dẫn ảnh bị lỗi khi trình duyệt tải (vd: lỗi 404 hoặc mất mạng)
  const [hasImageError, setHasImageError] = useState<boolean>(false);

  // Chỉ tạo URL ảnh khi phim có poster_path VÀ ảnh chưa bị lỗi
  const posterUrl =
    movie.poster_path && !hasImageError
      ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
      : null;

  // Cắt lấy năm phát hành (4 ký tự đầu)
  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "N/A";

  return (
    <div className="movie-card">
      <div className="movie-poster-box">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-poster"
            // Sự kiện onError tự chạy nếu ảnh không tải được -> bật hasImageError thành true
            onError={() => setHasImageError(true)}
          />
        ) : (
          // Khung dự phòng đẹp mắt thay thế cho ảnh vỡ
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
    </div>
  );
}
