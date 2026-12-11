import { useCallback, useEffect, useState } from 'react';
import { KEYWORD_DEBOUNCE_MS } from '@/constants/search';

export interface KeywordInput {
  text: string;
  setText: (text: string) => void;
}

// Trả về hàm hủy, dùng làm hàm dọn của effect.
function scheduleCommit(commit: (text: string) => void, text: string): () => void {
  const timer = setTimeout(commit, KEYWORD_DEBOUNCE_MS, text);
  return () => clearTimeout(timer);
}

// Chờ người dùng ngừng gõ rồi mới đổi từ khóa thật, để không gọi API sau mỗi phím.
export function useKeywordInput(committed: string, onCommit: (text: string) => void): KeywordInput {
  const [text, setText] = useState(committed);
  const [seen, setSeen] = useState(committed);

  // Từ khóa đổi từ nơi khác (khôi phục lúc mở) thì cập nhật ô nhập ngay khi vẽ.
  if (seen !== committed) {
    setSeen(committed);
    setText(committed);
  }

  const commit = useCallback(
    (value: string) => {
      setSeen(value);
      onCommit(value);
    },
    [onCommit],
  );

  useEffect(() => {
    if (text !== seen) return scheduleCommit(commit, text);
  }, [text, seen, commit]);

  return { text, setText };
}
