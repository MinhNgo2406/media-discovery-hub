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
