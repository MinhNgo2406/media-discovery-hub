// src/pages/WatchlistPage.tsx
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { MovieCard } from "../components/MovieCard";
import { useWatchlist } from "../context/WatchlistContext";

export function WatchlistPage() {
  // Lấy mảng phim đã lưu và hàm toggleWatchlist từ Context dùng chung
  const { watchlist, toggleWatchlist } = useWatchlist();

  return (
    <main className="app-container py-8">
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
        <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
        Danh Sách Yêu Thích ({watchlist.length})
      </h2>

      {/* Nếu chưa lưu phim nào -> hiện màn hình trống kèm nút quay về Trang chủ */}
      {watchlist.length === 0 ? (
        <div className="empty-state space-y-4">
          <Heart className="w-12 h-12 text-slate-700 mx-auto" />
          <p>Bạn chưa lưu bộ phim nào vào Watchlist.</p>
          <Link to="/" className="btn-trailer">
            Khám phá phim ngay
          </Link>
        </div>
      ) : (
        /* Có phim -> hiển thị theo đúng lưới Responsive .movie-grid */
        <div className="movie-grid">
          {watchlist.map((movie) => (
            <div key={movie.id}>
              {/* Tái sử dụng lại MovieCard để bấm vào xem chi tiết được */}
              <MovieCard movie={movie} />

              {/* Nút xóa nhanh ngay dưới mỗi thẻ phim */}
              <button
                type="button"
                onClick={() => toggleWatchlist(movie)}
                className="btn-remove-watchlist"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa khỏi Watchlist
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
