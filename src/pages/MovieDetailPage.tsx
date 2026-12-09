// src/pages/MovieDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Film,
  Heart,
  Play,
  Star,
  X,
} from "lucide-react";
import type { MovieDetail } from "../types/movie";
import { useWatchlist } from "../context/WatchlistContext";

export function MovieDetailPage() {
  // useParams() lấy tham số ":id" từ đường dẫn URL (vd: /movie/550 -> id = "550")
  const { id } = useParams();

  // State lưu thông tin chi tiết 1 bộ phim
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Lấy hàm lưu/xóa và hàm kiểm tra trạng thái đã lưu từ Context
  const { toggleWatchlist, isInWatchlist } = useWatchlist();
  // State điều khiển việc đóng/mở Modal xem Trailer YouTube
  const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);

  // Gọi API mỗi khi `id` trên URL thay đổi
  useEffect(() => {
    async function fetchMovieDetail() {
      try {
        setIsLoading(true);
        setError(null);

        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        if (!apiKey) {
          throw new Error("Chưa có VITE_TMDB_API_KEY trong file .env");
        }

        // append_to_response=videos giúp lấy luôn danh sách Trailer trong CÙNG 1 lần gọi API
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US&append_to_response=videos`,
        );

        if (!response.ok) {
          throw new Error(
            `Không tìm thấy thông tin phim (Mã lỗi: ${response.status})`,
          );
        }

        const data: MovieDetail = await response.json();
        setMovie(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    if (id) {
      fetchMovieDetail();
    }
  }, [id]);

  // Tìm video YouTube ưu tiên loại "Trailer", nếu không có thì lấy video YouTube đầu tiên
  const trailer =
    movie?.videos?.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    ) || movie?.videos?.results.find((video) => video.site === "YouTube");

  if (isLoading) {
    return (
      <main className="app-container py-8">
        <p className="text-slate-400">Đang tải thông tin chi tiết phim...</p>
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="app-container py-8">
        <Link to="/" className="btn-back">
          <ArrowLeft className="w-4 h-4" />
          Quay lại Trang chủ
        </Link>
        <div className="error-box">{error || "Không có dữ liệu phim"}</div>
      </main>
    );
  }

  // Ghép link ảnh nền ngang (w1280 nét và tải nhanh) và poster dọc
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  // Trả về true nếu phim đang xem đã nằm trong Watchlist
  const saved = isInWatchlist(movie.id);

  return (
    <main className="app-container py-8">
      {/* Nút quay lại Trang chủ bằng Link của React Router (không tải lại trang) */}
      <Link to="/" className="btn-back">
        <ArrowLeft className="w-4 h-4" />
        Quay lại danh sách phim
      </Link>

      {/* Khung chi tiết phim có ảnh nền mờ */}
      <div className="detail-banner">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt={movie.title}
            className="detail-backdrop-img"
          />
        )}

        <div className="detail-content">
          {/* Cột trái: Poster phim */}
          <div className="detail-poster-box">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="movie-poster-fallback">
                <Film className="w-10 h-10 text-slate-600" />
                <span>No Poster</span>
              </div>
            )}
          </div>

          {/* Cột phải: Tên phim, thông số, thể loại, tóm tắt, nút Trailer */}
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-white">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-slate-400 italic mt-1">{movie.tagline}</p>
              )}
            </div>

            {/* Điểm đánh giá, ngày chiếu, thời lượng */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                <Star className="w-4 h-4 fill-yellow-400" />
                {movie.vote_average.toFixed(1)} / 10
              </span>

              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-slate-400" />
                {movie.release_date || "Chưa rõ"}
              </span>

              {movie.runtime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {movie.runtime} phút
                </span>
              )}
            </div>

            {/* Danh sách thẻ thể loại */}
            <div className="genre-list">
              {movie.genres.map((genre) => (
                <span key={genre.id} className="genre-badge">
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Tóm tắt nội dung */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">
                Nội dung phim
              </h2>
              <p className="text-slate-300 leading-relaxed">
                {movie.overview ||
                  "Hiện chưa có mô tả tóm tắt cho bộ phim này."}
              </p>
            </div>

            {/* Cụm nút hành động: Xem Trailer & Lưu Watchlist */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {trailer ? (
                <button
                  type="button"
                  onClick={() => setIsTrailerOpen(true)}
                  className="btn-trailer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Xem Trailer
                </button>
              ) : (
                <p className="text-sm text-slate-400">
                  Phim này hiện chưa có Trailer trên YouTube.
                </p>
              )}

              {/* Nút bật/tắt lưu phim vào Watchlist */}
              <button
                type="button"
                onClick={() => toggleWatchlist(movie)}
                className={`btn-watchlist ${saved ? "btn-watchlist-active" : ""}`}
              >
                <Heart
                  className={`w-4 h-4 ${saved ? "fill-rose-400 text-rose-400" : ""}`}
                />
                {saved ? "Đã lưu Watchlist" : "Lưu vào Watchlist"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal xem Trailer YouTube: chỉ render khi isTrailerOpen === true và có trailer */}
      {isTrailerOpen && trailer && (
        <div
          className="modal-overlay"
          // Bấm ra vùng tối bên ngoài sẽ đóng Modal
          onClick={() => setIsTrailerOpen(false)}
        >
          <div
            className="modal-box"
            // stopPropagation ngăn không cho cú click bên trong hộp video lan ra overlay làm đóng Modal nhầm
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 className="font-semibold text-white line-clamp-1">
                {trailer.name}
              </h3>
              <button
                type="button"
                onClick={() => setIsTrailerOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Đóng trailer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="modal-video-wrapper">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title={trailer.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
