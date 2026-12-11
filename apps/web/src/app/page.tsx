import { MESSAGES } from '@can-nguoi/shared';

// Trang chia sẻ tin nằm ở /viec/[slug] (FN-12). Không bao giờ hiển thị liên hệ (BR-33).
export default function HomePage() {
  return (
    <main>
      <h1>{MESSAGES.common.appName}</h1>
      <p>{MESSAGES.common.appTagline}</p>
    </main>
  );
}
