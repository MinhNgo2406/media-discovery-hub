// src/components/MovieCard.tsx
import { Star } from "lucide-react";
// Dùng "import type" vì Movie là interface (chỉ dùng kiểm tra kiểu lúc code, tránh lỗi cấu hình Vite)
import type { Movie } from "../types/movie";

// Định nghĩa Props: quy định component MovieCard bắt buộc phải nhận vào 1 object "movie"
interface MovieCardProps {
  movie: Movie;
}

// Đường dẫn gốc chứa ảnh của TMDB (w500 nghĩa là ảnh chiều rộng 500px, tải vừa nhanh vừa nét)
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function MovieCard({ movie }: MovieCardProps) {
  // Nếu có poster_path thì ghép thành link ảnh hoàn chỉnh, chưa có thì để chuỗi rỗng (Ngày 3 sẽ xử lý ảnh dự phòng)
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : "";

  // Lấy 4 ký tự đầu của "YYYY-MM-DD" để ra năm phát hành (vd: "2024-05-10" -> "2024")
  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "N/A";

  return (
    // group: đánh dấu thẻ cha để khi hover vào thẻ cha thì ảnh bên trong cũng phóng to theo
    <div className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-sky-500 transition-all duration-300">
      {/* Khung chứa ảnh giữ đúng tỉ lệ poster dọc 2:3 */}
      <div className="aspect-[2/3] bg-slate-800 overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.title}
          // object-cover: ảnh tự cắt vừa khung không bị méo | group-hover:scale-105: phóng to 5% khi rê chuột
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Khu vực thông tin phim bên dưới ảnh */}
      <div className="p-3 space-y-1.5">
        {/* line-clamp-1: nếu tên phim dài quá 1 dòng sẽ tự hiện dấu "..." */}
        <h3
          className="font-semibold text-white text-sm md:text-base line-clamp-1"
          title={movie.title}
        >
          {movie.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{releaseYear}</span>

          {/* Điểm đánh giá kèm icon ngôi sao từ lucide-react */}
          <span className="flex items-center gap-1 text-yellow-400 font-medium">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            {/* toFixed(1): làm tròn điểm về 1 chữ số thập phân (vd: 7.84 -> 7.8) */}
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}
