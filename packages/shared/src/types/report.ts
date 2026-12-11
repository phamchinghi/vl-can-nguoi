// FN-15: kết quả gửi báo cáo; không cho biết ai đã báo cáo tin (người đăng không được biết).
export interface ReportResult {
  isReported: true;
}

export interface ReportStatusView {
  isReported: boolean;
}
