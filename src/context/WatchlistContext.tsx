// src/context/WatchlistContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Movie } from "../types/movie";

// Tên khóa (key) dùng để lưu dữ liệu trong localStorage của trình duyệt
const WATCHLIST_STORAGE_KEY = "media_discovery_watchlist";

// Định nghĩa những dữ liệu và hàm mà Context sẽ cung cấp cho toàn bộ ứng dụng
interface WatchlistContextType {
  watchlist: Movie[]; // Mảng các bộ phim đã lưu
  toggleWatchlist: (movie: Movie) => void; // Hàm thêm (nếu chưa có) hoặc xóa (nếu đã có)
  isInWatchlist: (movieId: number) => boolean; // Kiểm tra xem 1 phim đã được lưu chưa
}

// Tạo Context (ban đầu là null vì chưa bọc vào Provider)
const WatchlistContext = createContext<WatchlistContextType | null>(null);

// Component Provider đóng vai trò "kho chứa" bọc quanh App để mọi trang con đều dùng được dữ liệu
export function WatchlistProvider({ children }: { children: ReactNode }) {
  // Dùng hàm khởi tạo trong useState để đọc localStorage 1 lần duy nhất lúc mở web
  const [watchlist, setWatchlist] = useState<Movie[]>(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_STORAGE_KEY);
      // JSON.parse chuyển chuỗi văn bản trong localStorage ngược lại thành mảng Movie[]
      return saved ? JSON.parse(saved) : [];
    } catch {
      // Nếu dữ liệu cũ bị lỗi định dạng thì trả về mảng rỗng để web không bị sập
      return [];
    }
  });

  // Mỗi khi mảng `watchlist` thay đổi -> tự động lưu bản mới nhất xuống localStorage
  useEffect(() => {
    // localStorage chỉ lưu được chuỗi (string), nên phải dùng JSON.stringify
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  // Hàm bật/tắt lưu phim: có rồi thì bỏ ra, chưa có thì thêm vào
  function toggleWatchlist(movie: Movie) {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      if (exists) {
        // Giữ lại các phim có id khác movie.id (tức là xóa phim này đi)
        return prev.filter((item) => item.id !== movie.id);
      }
      // Thêm phim mới vào cuối mảng (không sửa trực tiếp prev mà tạo mảng mới)
      return [...prev, movie];
    });
  }

  // Kiểm tra nhanh phim có trong danh sách yêu thích không -> trả về true / false
  function isInWatchlist(movieId: number): boolean {
    return watchlist.some((item) => item.id === movieId);
  }

  return (
    <WatchlistContext.Provider
      value={{ watchlist, toggleWatchlist, isInWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

// Custom Hook ngắn gọn để các trang khác gọi dùng chỉ với 1 dòng: const { watchlist } = useWatchlist();
// eslint-disable-next-line react-refresh/only-export-components
export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error(
      "useWatchlist phải được sử dụng bên trong WatchlistProvider",
    );
  }
  return context;
}
