import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MESSAGES, buildShareSummary, formatPay } from '@can-nguoi/shared';
import { fetchPublicJob } from '@/lib/fetch-public-job';
import { OG_FONT, OG_IMAGE, WEB_COLORS, WEB_FONT } from '@/theme/web-theme';

export const size = OG_IMAGE;
export const contentType = 'image/png';
export const dynamic = 'force-dynamic';

const TITLE_SIZE = 64;
const PAY_SIZE = 48;
const SUMMARY_SIZE = 32;
const PADDING = 64;
const FONT_PATH = 'src/assets/BeVietnamPro_600SemiBold.ttf';

async function loadFont(): Promise<Buffer> {
  return readFile(join(process.cwd(), FONT_PATH));
}

const frame = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 24,
  padding: PADDING,
  background: WEB_COLORS.accent,
  color: WEB_COLORS.onAccent,
  fontFamily: WEB_FONT,
} as const;

// "Ảnh mặc định" của tin: khung xanh thương hiệu kèm tiêu đề và lương (FSD FN-12). Không có liên hệ.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await fetchPublicJob(slug);
  const font = await loadFont();
  const fonts = [
    { name: OG_FONT.name, data: font, weight: OG_FONT.weight, style: 'normal' as const },
  ];
  const pay = job ? formatPay({ from: job.payFrom, to: job.payTo, type: job.payType }) : '';
  return new ImageResponse(
    <div style={frame}>
      <div style={{ fontSize: SUMMARY_SIZE }}>{MESSAGES.common.appName}</div>
      <div style={{ fontSize: TITLE_SIZE }}>{job ? job.title : MESSAGES.share.webNotFound}</div>
      <div style={{ fontSize: PAY_SIZE }}>{pay}</div>
      <div style={{ fontSize: SUMMARY_SIZE }}>{job ? buildShareSummary(job) : ''}</div>
    </div>,
    { ...OG_IMAGE, fonts },
  );
}
