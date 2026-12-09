// src/App.tsx
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Film, Heart } from "lucide-react";
import { WatchlistProvider, useWatchlist } from "./context/WatchlistContext";
import { HomePage } from "./pages/HomePage";
import { MovieDetailPage } from "./pages/MovieDetailPage";
import { WatchlistPage } from "./pages/WatchlistPage";

// Tách Header thành component Navbar riêng để nằm BÊN TRONG WatchlistProvider mới gọi được useWatchlist()
function Navbar() {
  const { watchlist } = useWatchlist();

  return (
    <header className="app-header">
      <div className="app-container py-4 flex items-center justify-between gap-4">
        {/* Bấm vào Logo để quay về Trang chủ "/" */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-90">
          <Film className="w-7 h-7 text-sky-400" />
          <h1 className="text-lg sm:text-xl font-bold">Media Discovery Hub</h1>
        </Link>

        {/* Nút chuyển sang trang /watchlist kèm huy hiệu đếm số lượng phim */}
        <Link to="/watchlist" className="nav-watchlist-btn">
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          <span>Watchlist</span>
          <span className="nav-badge">{watchlist.length}</span>
        </Link>
      </div>
    </header>
  );
}

function App() {
  return (
    // WatchlistProvider bọc ngoài cùng để Navbar và tất cả các trang con dùng chung được dữ liệu
    <WatchlistProvider>
      <BrowserRouter>
        <div className="page-wrapper">
          <Navbar />

          {/* Routes chọn đúng 1 Route khớp với URL hiện tại để hiển thị */}
          <Routes>
            {/* Khi URL là "/" -> hiện HomePage */}
            <Route path="/" element={<HomePage />} />

            {/* Khi URL là "/movie/123" -> hiện MovieDetailPage (":id" là phần thay đổi linh hoạt) */}
            <Route path="/movie/:id" element={<MovieDetailPage />} />

            {/* Khi URL là "/watchlist" -> hiện WatchlistPage */}
            <Route path="/watchlist" element={<WatchlistPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </WatchlistProvider>
  );
}

export default App;
