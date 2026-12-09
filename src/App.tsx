// src/App.tsx
import { useEffect, useState } from "react";
import { Film, Search, X } from "lucide-react";
import { MovieCard } from "./components/MovieCard";
import { MovieSkeleton } from "./components/MovieSkeleton";
import { useDebounce } from "./hooks/useDebounce";
import type { Movie } from "./types/movie";

function App() {
  // State lưu danh sách phim hiển thị (Trending hoặc kết quả Search)
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // State lưu chuỗi người dùng đang gõ ngay lập tức trong ô input
  const [searchTerm, setSearchTerm] = useState<string>("");
  // Giá trị đã qua Debounce 500ms -> chỉ đổi sau khi ngừng gõ 0.5 giây
  const debouncedSearch = useDebounce(searchTerm, 500);

  // useEffect chạy lúc mới mở trang VÀ chạy lại mỗi khi `debouncedSearch` thay đổi
  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        if (!apiKey) {
          throw new Error("Chưa có VITE_TMDB_API_KEY trong file .env");
        }

        // Cắt khoảng trắng thừa ở 2 đầu từ khóa
        const keyword = debouncedSearch.trim();

        // Nếu có từ khóa thì gọi API Search, ngược lại gọi API Trending như cũ
        // encodeURIComponent giúp mã hóa dấu cách và ký tự đặc biệt an toàn trên URL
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

  // Kiểm tra xem người dùng có đang ở chế độ tìm kiếm không để đổi tiêu đề cho hợp lý
  const trimmedKeyword = debouncedSearch.trim();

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
        {/* Thanh tìm kiếm phim */}
        <div className="search-box">
          <Search className="search-icon w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            // Mỗi lần gõ phím sẽ cập nhật searchTerm ngay lập tức để ô input không bị khựng
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm tên phim (vd: Avengers, Batman...)"
            className="search-input"
          />
          {/* Chỉ hiện nút X xóa nhanh khi ô input đang có chữ */}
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

        {/* Đổi tiêu đề linh hoạt theo trạng thái */}
        <h2 className="text-2xl font-bold mb-6">
          {trimmedKeyword
            ? `Kết quả tìm kiếm cho "${trimmedKeyword}"`
            : "Phim Thịnh Hành Tuần Này"}
        </h2>

        {/* Hiển thị Loading Skeleton khi đang tải */}
        {isLoading && (
          <div className="movie-grid">
            {Array.from({ length: 10 }).map((_, index) => (
              <MovieSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Hiển thị lỗi nếu có */}
        {error && <div className="error-box">{error}</div>}

        {/* Trường hợp gọi thành công nhưng không có phim nào khớp từ khóa */}
        {!isLoading && !error && movies.length === 0 && (
          <div className="empty-state">
            Không tìm thấy bộ phim nào khớp với từ khóa &ldquo;{trimmedKeyword}
            &rdquo;.
          </div>
        )}

        {/* Hiển thị lưới phim khi có dữ liệu */}
        {!isLoading && !error && movies.length > 0 && (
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
