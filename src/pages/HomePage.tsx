// src/pages/HomePage.tsx
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
// Chú ý dùng "../" để đi lùi ra 1 thư mục vì file này nằm trong src/pages/
import { MovieCard } from "../components/MovieCard";
import { MovieSkeleton } from "../components/MovieSkeleton";
import { useDebounce } from "../hooks/useDebounce";
import type { Movie } from "../types/movie";

export function HomePage() {
  // State lưu danh sách phim hiển thị (Trending hoặc kết quả Search)
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // State ô tìm kiếm và giá trị đã debounce 500ms
  const [searchTerm, setSearchTerm] = useState<string>("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Gọi API mỗi khi giá trị sau debounce thay đổi
  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        if (!apiKey) {
          throw new Error("Chưa có VITE_TMDB_API_KEY trong file .env");
        }

        const keyword = debouncedSearch.trim();
        const endpoint = keyword
          ? `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(keyword)}&language=en-US`
          : `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=en-US`;

        const response = await fetch(endpoint);

        if (!response.ok) {
          throw new Error(`Lỗi gọi API TMDB (Mã lỗi: ${response.status})`);
        }

        const data = await response.json();
        setMovies(data.results);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovies();
  }, [debouncedSearch]);

  const trimmedKeyword = debouncedSearch.trim();

  return (
    <main className="app-container py-8">
      {/* Thanh tìm kiếm phim */}
      <div className="search-box">
        <Search className="search-icon w-5 h-5" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Tìm tên phim (vd: Avengers, Batman...)"
          className="search-input"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="search-clear-btn"
            aria-label="Xóa từ khóa tìm kiếm"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Tiêu đề danh sách */}
      <h2 className="text-2xl font-bold mb-6">
        {trimmedKeyword
          ? `Kết quả tìm kiếm cho "${trimmedKeyword}"`
          : "Phim Thịnh Hành Tuần Này"}
      </h2>

      {/* Khung chờ Loading Skeleton */}
      {isLoading && (
        <div className="movie-grid">
          {Array.from({ length: 10 }).map((_, index) => (
            <MovieSkeleton key={index} />
          ))}
        </div>
      )}

      {/* Hộp báo lỗi */}
      {error && <div className="error-box">{error}</div>}

      {/* Khi tìm không thấy phim nào */}
      {!isLoading && !error && movies.length === 0 && (
        <div className="empty-state">
          Không tìm thấy bộ phim nào khớp với từ khóa &ldquo;{trimmedKeyword}
          &rdquo;.
        </div>
      )}

      {/* Lưới phim */}
      {!isLoading && !error && movies.length > 0 && (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
