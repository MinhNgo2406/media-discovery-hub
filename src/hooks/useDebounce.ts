// src/hooks/useDebounce.ts
import { useEffect, useState } from "react";

// Custom Hook: chỉ cập nhật giá trị mới sau khi người dùng ngừng thay đổi đủ `delay` mili-giây
export function useDebounce(value: string, delay: number = 500): string {
  // State lưu giá trị đã được trì hoãn (sẽ dùng để gọi API ở Bước 2)
  const [debouncedValue, setDebouncedValue] = useState<string>(value);

  useEffect(() => {
    // Đặt hẹn giờ: sau `delay` ms (mặc định 500ms) mới cập nhật debouncedValue
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: Nếu `value` đổi trước khi hết 500ms (user vẫn đang gõ phím tiếp),
    // React sẽ tự chạy hàm return này để HỦY hẹn giờ cũ trước khi tạo hẹn giờ mới
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
