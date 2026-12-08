import { MESSAGES } from '@can-nguoi/shared';

// Trang chia sẻ tin (FN-12) sẽ nằm ở /viec/[id]. Không bao giờ hiển thị liên hệ (BR-33).
export default function HomePage() {
  return (
    <main>
      <h1>{MESSAGES.common.appName}</h1>
      <p>{MESSAGES.common.appTagline}</p>
    </main>
  );
}
