// src/components/MovieSkeleton.tsx

// Component khung xám mô phỏng đúng kích thước của MovieCard để tránh bị giật giao diện (Layout Shift) khi tải xong
export function MovieSkeleton() {
  return (
    <div className="movie-card">
      {/* Khung poster giả đúng tỉ lệ 2:3 */}
      <div className="movie-poster-box skeleton-box" />

      {/* Khu vực dòng chữ giả bên dưới */}
      <div className="movie-info">
        {/* Thanh xám giả làm tên phim (cao 16px, rộng 75%) */}
        <div className="skeleton-box h-4 w-3/4" />

        {/* Hàng giả làm năm phát hành và điểm đánh giá */}
        <div className="flex items-center justify-between pt-1">
          <div className="skeleton-box h-3 w-1/4" />
          <div className="skeleton-box h-3 w-1/5" />
        </div>
      </div>
    </div>
  );
}
