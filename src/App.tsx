// src/App.tsx
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Film } from "lucide-react";
import { HomePage } from "./pages/HomePage";
import { MovieDetailPage } from "./pages/MovieDetailPage";

function App() {
  return (
    // BrowserRouter theo dõi thanh URL của trình duyệt cho toàn bộ ứng dụng
    <BrowserRouter>
      <div className="page-wrapper">
        {/* Header đặt bên ngoài <Routes> để luôn giữ cố định ở mọi trang */}
        <header className="app-header">
          <div className="app-container py-4 flex items-center justify-between">
            {/* Bấm vào Logo để quay về Trang chủ "/" */}
            <Link to="/" className="flex items-center gap-2 hover:opacity-90">
              <Film className="w-7 h-7 text-sky-400" />
              <h1 className="text-xl font-bold">Media Discovery Hub</h1>
            </Link>
          </div>
        </header>

        {/* Routes chọn đúng 1 Route khớp với URL hiện tại để hiển thị */}
        <Routes>
          {/* Khi URL là "/" -> hiện HomePage */}
          <Route path="/" element={<HomePage />} />

          {/* Khi URL là "/movie/123" -> hiện MovieDetailPage (":id" là phần thay đổi linh hoạt) */}
          <Route path="/movie/:id" element={<MovieDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
