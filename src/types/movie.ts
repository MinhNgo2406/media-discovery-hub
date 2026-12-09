// Interface là "bản thiết kế" mô tả hình dạng dữ liệu của 1 bộ phim trả về từ TMDB API
export interface Movie {
  id: number; // Mã định danh duy nhất của phim (dùng làm key khi render list & mở trang chi tiết)
  title: string; // Tên bộ phim
  overview: string; // Nội dung tóm tắt phim
  poster_path: string | null; // Đường dẫn ảnh poster dọc (có thể là null nếu phim bị thiếu ảnh)
  backdrop_path: string | null; // Đường dẫn ảnh nền ngang (dùng cho trang chi tiết ở Ngày 5)
  release_date: string; // Ngày khởi chiếu (định dạng "YYYY-MM-DD")
  vote_average: number; // Điểm đánh giá trung bình trên thang 10 (ví dụ: 8.2)
}
// src/types/movie.ts

// Interface là "bản thiết kế" mô tả hình dạng dữ liệu của 1 bộ phim trả về từ TMDB API
export interface Movie {
  id: number; // Mã định danh duy nhất của phim (dùng làm key khi render list & mở trang chi tiết)
  title: string; // Tên bộ phim
  overview: string; // Nội dung tóm tắt phim
  poster_path: string | null; // Đường dẫn ảnh poster dọc (có thể là null nếu phim bị thiếu ảnh)
  backdrop_path: string | null; // Đường dẫn ảnh nền ngang (dùng cho trang chi tiết ở Ngày 5)
  release_date: string; // Ngày khởi chiếu (định dạng "YYYY-MM-DD")
  vote_average: number; // Điểm đánh giá trung bình trên thang 10 (ví dụ: 8.2)
}

// Kiểu dữ liệu cho 1 thể loại phim (ví dụ: { id: 28, name: "Action" })
export interface Genre {
  id: number;
  name: string;
}

// Kiểu dữ liệu cho 1 video (Trailer, Teaser...) trả về từ TMDB
export interface MovieVideo {
  id: string;
  key: string; // Mã video YouTube (vd: "dQw4w9WgXcQ") để ghép vào link nhúng iframe
  name: string;
  site: string; // Nền tảng (thường là "YouTube")
  type: string; // Loại video ("Trailer", "Teaser", "Clip"...)
}

// Dùng từ khóa "extends" để kế thừa toàn bộ trường của Movie, tránh viết lặp lại code
export interface MovieDetail extends Movie {
  genres: Genre[]; // Mảng các thể loại của phim
  runtime: number | null; // Thời lượng phim (tính bằng phút)
  tagline: string; // Câu khẩu hiệu ngắn của phim
  videos?: {
    results: MovieVideo[]; // Danh sách video đi kèm khi gọi API
  };
}
