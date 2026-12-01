// src/App.tsx
import { useEffect, useState } from "react";
import { Film } from "lucide-react";
import { MovieCard } from "./components/MovieCard";
import type { Movie } from "./types/movie";
import { MovieSkeleton } from "./components/MovieSkeleton";

function App() {
  // State lưu danh sách phim từ API (mặc định là mảng rỗng)
  const [movies, setMovies] = useState<Movie[]>([]);
  // State theo dõi trạng thái đang tải dữ liệu
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // State lưu thông báo lỗi nếu gọi API thất bại
  const [error, setError] = useState<string | null>(null);

  // Chạy 1 lần duy nhất khi component App được gắn vào trang (mount)
  useEffect(() => {
    async function fetchTrendingMovies() {
      try {
        setIsLoading(true);
        setError(null);

        // Lấy API Key từ file .env thông qua Vite
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        if (!apiKey) {
          throw new Error("Chưa có VITE_TMDB_API_KEY trong file .env");
        }

        // Gọi API lấy danh sách phim thịnh hành trong tuần từ TMDB
        const response = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=en-US`,
        );

        // Kiểm tra mã trạng thái HTTP (vì fetch không tự ném lỗi khi gặp 401, 404...)
        if (!response.ok) {
          throw new Error(`Lỗi gọi API TMDB (Mã lỗi: ${response.status})`);
        }

        const data = await response.json();
        // Lưu mảng phim nằm trong data.results vào state
        setMovies(data.results);
      } catch (err) {
        // Bắt lỗi mạng hoặc lỗi tự throw để hiển thị ra UI
        const message =
          err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định";
        setError(message);
      } finally {
        // Luôn tắt trạng thái loading dù thành công hay thất bại
        setIsLoading(false);
      }
    }

    fetchTrendingMovies();
  }, []);

  return (
    <div className="page-wrapper">
      {/* Header cố định ở đầu trang */}
      <header className="app-header">
        <div className="app-container py-4 flex items-center gap-2">
          <Film className="w-7 h-7 text-sky-400" />
          <h1 className="text-xl font-bold">Media Discovery Hub</h1>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="app-container py-8">
        <h2 className="text-2xl font-bold mb-6">Phim Thịnh Hành Tuần Này</h2>

        {/* Hiển thị thông báo khi đang tải */}
        {/* Khi đang tải: hiển thị 10 thẻ khung xám nhấp nháy theo đúng lưới .movie-grid */}
        {isLoading && (
          <div className="movie-grid">
            {Array.from({ length: 10 }).map((_, index) => (
              <MovieSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Hiển thị hộp báo lỗi nếu có lỗi */}
        {error && <div className="error-box">{error}</div>}

        {/* Khi tải xong và không có lỗi thì hiển thị lưới phim */}
        {!isLoading && !error && (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
