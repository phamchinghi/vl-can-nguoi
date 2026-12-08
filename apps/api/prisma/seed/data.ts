// Dữ liệu khởi tạo (ngành nghề, khu vực, mẫu tin, từ khóa đáng ngờ). Sửa sau trong trang quản trị (FN-18).
import { JobShift, PayType } from '@can-nguoi/shared';

export const CATEGORIES = [
  { name: 'Phục vụ quán ăn, cà phê', icon: '☕' },
  { name: 'Bán hàng, shop', icon: '🛍️' },
  { name: 'Đầm tôm, nuôi trồng', icon: '🦐' },
  { name: 'Vườn dừa, làm vườn', icon: '🥥' },
  { name: 'Phụ bếp, nấu ăn', icon: '🍳' },
  { name: 'Giao hàng, chạy xe', icon: '🛵' },
  { name: 'Xây dựng, phụ hồ', icon: '🧱' },
  { name: 'Chợ, sạp, phụ bán', icon: '🧺' },
  { name: 'Chế biến thủy sản', icon: '🐟' },
  { name: 'Trông trẻ, giúp việc', icon: '🏠' },
  { name: 'Sự kiện, tiệc cưới', icon: '🎉' },
  { name: 'Khác', icon: '📌' },
] as const;

export const AREAS = [
  'Thị trấn Bình Đại',
  'Bình Thới',
  'Bình Thắng',
  'Thới Lai',
  'Lộc Thuận',
  'Phú Long',
  'Thạnh Trị',
  'Châu Hưng',
] as const;

export const TEMPLATES = [
  {
    category: 'Phục vụ quán ăn, cà phê',
    name: 'Phục vụ quán',
    hint: 'Bưng bê, dọn bàn',
    icon: '☕',
    title: 'Cần phục vụ quán',
    description: 'Bưng bê, dọn bàn, giữ vệ sinh quán.',
    shifts: [JobShift.Morning, JobShift.Afternoon],
    payType: PayType.Daily,
  },
  {
    category: 'Bán hàng, shop',
    name: 'Bán hàng',
    hint: 'Đứng quầy, tư vấn khách',
    icon: '🛍️',
    title: 'Cần nhân viên bán hàng',
    description: 'Đứng quầy, tư vấn và thu tiền.',
    shifts: [JobShift.AllDay],
    payType: PayType.Monthly,
  },
  {
    category: 'Đầm tôm, nuôi trồng',
    name: 'Công nhân đầm tôm',
    hint: 'Cho ăn, thu hoạch',
    icon: '🦐',
    title: 'Cần công nhân đầm tôm',
    description: 'Cho tôm ăn, kiểm tra ao, thu hoạch.',
    shifts: [JobShift.Flexible],
    payType: PayType.Daily,
  },
  {
    category: 'Vườn dừa, làm vườn',
    name: 'Làm vườn dừa',
    hint: 'Hái, bóc, chăm sóc',
    icon: '🥥',
    title: 'Cần người làm vườn dừa',
    description: 'Hái dừa, dọn vườn, chăm sóc cây.',
    shifts: [JobShift.Morning],
    payType: PayType.Daily,
  },
  {
    category: 'Giao hàng, chạy xe',
    name: 'Giao hàng',
    hint: 'Có xe máy',
    icon: '🛵',
    title: 'Cần người giao hàng',
    description: 'Giao hàng trong xã, tự túc xe máy.',
    shifts: [JobShift.Flexible],
    payType: PayType.Piecework,
  },
  {
    category: 'Sự kiện, tiệc cưới',
    name: 'Phụ tiệc cưới',
    hint: 'Phục vụ, dọn dẹp',
    icon: '🎉',
    title: 'Cần người phụ tiệc',
    description: 'Phục vụ bàn, dọn dẹp sau tiệc.',
    shifts: [JobShift.Weekend],
    payType: PayType.Daily,
  },
] as const;

export const SUSPICIOUS_KEYWORDS = [
  'đặt cọc',
  'đóng phí',
  'nộp phí',
  'thu phí',
  'phí hồ sơ',
  'giữ giấy tờ',
  'thu nhập khủng',
  'việc nhẹ lương cao',
  'không cần kinh nghiệm lương cao',
  'đa cấp',
] as const;
