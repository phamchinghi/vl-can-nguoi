# Cần Người Bình Đại – CLAUDE.md

Ứng dụng tìm việc thời vụ ở xã Bình Đại (tỉnh Vĩnh Long). Người tuyển (chủ quán, chủ shop, chủ đầm tôm…) đăng tin; người tìm việc lọc theo ngành nghề, giờ giấc, mức lương rồi gọi hoặc nhắn Zalo/Facebook. **Miễn phí cho cả hai phía; cách kiếm tiền tính sau.**

File này vừa là hướng dẫn làm việc, vừa là **bảng theo dõi tiến độ**. Mỗi lần xong một chức năng, cập nhật bảng ở Mục 4 và Mục 6.

---

## 1. Tài liệu gốc (đọc trước khi làm)

| Tài liệu                                                | Dùng để                                                                                                                                |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `can-nguoi-binh-dai/BRS-Can-Nguoi-Binh-Dai.docx` (v1.1) | Yêu cầu nghiệp vụ BR-xx, quy tắc QT-xx, **Mục 12: công nghệ và Jenkins**                                                               |
| `can-nguoi-binh-dai/FSD-Can-Nguoi-Binh-Dai.docx` (v1.0) | Đặc tả hành vi từng chức năng FN-01 → FN-21: luồng chính, ngoại lệ, trường dữ liệu, tiêu chí chấp nhận                                 |
| `can-nguoi-binh-dai/ui/man-hinh.html`                   | Bản mẫu 57 màn hình (mở bằng trình duyệt, nhảy tới `#FN-05`…)                                                                          |
| `can-nguoi-binh-dai/ui/DESIGN.md`                       | Token màu, cỡ chữ, khoảng cách của phong cách A                                                                                        |
| `can-nguoi-binh-dai/evidence/`                          | Bằng chứng kiểm thử theo chức năng: `FN-xx-<tên>/TCnn-<mô tả>/` (ảnh giả lập, file đối chiếu API/CSDL); mục lục ở `evidence/README.md` |
| `can-nguoi-binh-dai/kiem-tien.md`                       | Ghi chú kiếm tiền (chưa triển khai)                                                                                                    |

Đọc file .docx bằng `pandoc -t markdown <file>` hoặc `textutil -convert txt -stdout <file>`.

## 2. Quyết định đã chốt (không hỏi lại)

- **Phong cách giao diện A** (flat, viền 1px, không bóng, xanh dương `#1D6FD8`, font Be Vietnam Pro). Không dark mode ở bản đầu.
- **Front-end:** React Native + Expo SDK + TypeScript, Expo Router, TanStack Query, Zustand, React Hook Form + Zod, expo-notifications. Trang web chia sẻ tin: Next.js (SSR).
- **Back-end:** Node.js 22 + NestJS + TypeScript, PostgreSQL 16 + Prisma, Redis 7 + BullMQ. Tìm kiếm không dấu bằng `unaccent` + `pg_trgm`.
- **Monorepo** pnpm + Turborepo: `apps/mobile`, `apps/web`, `apps/api`, `packages/shared` (kiểu dữ liệu, schema Zod, danh mục mặc định).
- **Triển khai:** Docker Compose + Nginx; **Jenkins** Multibranch Pipeline (PR chỉ kiểm tra, `develop` → Staging, `main`/tag → Production sau bước duyệt thủ công); app di động qua EAS Build/Submit/Update.
- **Người dùng:** ai cũng đăng ký được; một cờ vai trò `employer` hoặc `seeker` chọn khi đăng ký, đổi được sau. Quản trị viên là vai trò `admin` riêng.
- **Xem tin tự do, ẩn liên hệ tới khi đăng nhập.**
- Không bán hay cho thuê lại phần mềm. Không thu phí ai ở phiên bản này.

## 3. Quy tắc bắt buộc khi viết code

### 3.1 Nghiệp vụ và bảo mật

1. **Liên hệ không bao giờ lọt ra khỏi API công khai** (BR-33): số điện thoại, Zalo, Facebook nằm ở bảng riêng `job_contacts`, chỉ trả qua API riêng cho người đã đăng nhập. Không có trong danh sách tin, chi tiết tin, bản xem trước khi chia sẻ, trang Next.js, nhật ký, hay Sentry. Response luôn đi qua DTO/mapper, không trả thẳng entity.
2. **Kiểm tra quyền ở máy chủ** cho mọi API (guard theo vai trò). Không tin giao diện.
3. **Một nguồn schema:** schema Zod ở `packages/shared`, app và API dùng chung.
4. **Bám FSD:** thông báo lỗi dùng đúng câu tiếng Việt trong FSD; mỗi chức năng phải đạt các **tiêu chí chấp nhận (AC)** của nó và có test cho các AC đó.
5. **Bám bản mẫu UI** `man-hinh.html` và token ở `DESIGN.md`; không tự thêm màu hay phong cách.
6. Nhật ký và Sentry **không ghi số điện thoại, OTP, token** (Nghị định 13/2023).
7. Trạng thái tin đi qua một máy trạng thái duy nhất (FSD Mục 3.2), không sửa trạng thái rải rác.
8. Không tự thêm tính năng ngoài FSD. Muốn thêm thì hỏi.
9. Không commit khi chưa được yêu cầu; khi commit theo Mục 3.7. Không đưa mật khẩu, khóa API vào mã (dùng `.env` và Jenkins Credentials).

### 3.2 Viết mã theo SOLID

| Nguyên tắc                        | Áp dụng trong dự án                                                                                                                                                                                                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **S** – một lý do để thay đổi     | Controller chỉ nhận request và gọi service. Service chứa nghiệp vụ. Repository là nơi duy nhất chạm Prisma. Màn hình/component chỉ hiển thị; logic đặt trong hook; gọi API đặt trong lớp `api` của feature. Một file một trách nhiệm.                                                                  |
| **O** – mở để thêm, đóng để sửa   | Thêm hành vi bằng cách thêm class/mục mới, không sửa chỗ đang chạy. Ví dụ: mỗi bộ lọc tìm kiếm là một class cùng interface `JobFilter`; mỗi quy tắc phát hiện từ khóa đáng ngờ là một `SuspiciousRule`; chuyển trạng thái tin là một bảng khai báo, không phải chuỗi `if`.                             |
| **L** – thay thế được             | Mọi bản cài đặt của một interface dùng thay nhau được mà không đổi hành vi hợp đồng. Ví dụ `FakeOtpSender` (dev, test) và `SmsOtpSender` (thật) phải cho cùng kết quả đối với bên gọi.                                                                                                                 |
| **I** – interface nhỏ             | Tách theo vai trò: `OtpSender`, `PushSender`, `ImageStorage`, `Clock`, `JobRepository`… Không gom thành một interface "dịch vụ ngoài" to. Bên dùng chỉ phụ thuộc phần nó cần.                                                                                                                          |
| **D** – phụ thuộc vào abstraction | Service nhận interface qua dependency injection của NestJS (injection token), không tự `new` dịch vụ ngoài, không import trực tiếp SDK trong service. Ở app, API client và storage được cấp qua provider/hook để thay được khi test. Thời gian lấy từ `Clock`, không gọi `Date.now()` trong nghiệp vụ. |

### 3.3 Không hard-code: khai báo tập trung, dùng lại

**Mọi chuỗi chữ và mọi giá trị hằng phải được khai báo đúng một lần ở nơi tập trung, rồi import để dùng.** Không viết trực tiếp trong JSX, service, controller, test.

| Loại                                                                                                  | Nơi khai báo duy nhất                                                                                                           | Ví dụ                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chữ hiển thị cho người dùng (nhãn, nút, tiêu đề, thông báo lỗi, thông báo đẩy, nội dung nhắc an toàn) | `packages/shared/src/messages/vi.ts`, theo khóa có nhóm. Chuỗi có tham số là hàm hoặc mẫu có chỗ điền. App, web, API dùng chung | `MESSAGES.auth.otpWrong(attemptsLeft)`                                                                                                                            |
| Giá trị cấu hình nghiệp vụ                                                                            | `packages/shared/src/constants/limits.ts`, `timings.ts`…                                                                        | `MAX_ACTIVE_JOBS = 10`, `CONTACT_VIEWS_PER_DAY = 30`, `REPORTS_TO_AUTO_HIDE = 3`, `QUIET_HOURS = { start: '21:00', end: '06:00' }`, `REFRESH_TOKEN_TTL_DAYS = 90` |
| Tập giá trị cố định (vai trò, trạng thái tin, ca làm, hình thức lương, lý do báo cáo, loại sự kiện)   | `packages/shared/src/constants/enums.ts` dùng `as const` hoặc enum; Prisma enum lấy cùng nguồn                                  | `UserRole.Employer`, `JobStatus.Active` – không viết `'employer'`, `'active'`                                                                                     |
| Mã lỗi API                                                                                            | `packages/shared/src/constants/error-codes.ts`; lỗi nghiệp vụ là `AppError(ErrorCode.X)`                                        | `ErrorCode.ContactDailyLimitReached`                                                                                                                              |
| Cấu hình môi trường (URL, khóa, tên bucket, cổng)                                                     | `.env` qua `ConfigModule`, kiểm tra bằng Zod lúc khởi động; truy cập qua một `AppConfigService`                                 | Không đọc `process.env` rải rác                                                                                                                                   |
| Token giao diện (màu, cỡ chữ, khoảng cách, bo góc, độ cao nút)                                        | `apps/mobile/src/theme/tokens.ts`, lấy từ `DESIGN.md`                                                                           | Không viết mã màu hay số pixel trong component                                                                                                                    |
| Đường dẫn route, khóa TanStack Query, khóa MMKV/SecureStore, tên hàng đợi BullMQ, tên sự kiện         | Mỗi loại một file khai báo (`routes.ts`, `query-keys.ts`, `storage-keys.ts`, `queue-names.ts`)                                  | `QUERY_KEYS.jobs.detail(id)`                                                                                                                                      |
| Danh mục (ngành nghề, ca làm, khu vực, mẫu tin)                                                       | Lấy từ API/CSDL; chỉ giá trị khởi tạo nằm ở file seed                                                                           | Không liệt kê cứng trong giao diện                                                                                                                                |

Quy tắc kèm theo:

- Thấy cùng một giá trị hoặc cùng một đoạn logic **lần thứ hai** thì tách ra dùng lại, không chép.
- Chỉ được viết thẳng các số `0`, `1`, `-1` và chuỗi rỗng khi nghĩa toán học rõ ràng (chỉ số mảng, bộ đếm).
- Test cũng dùng hằng và khóa thông báo chung để đối chiếu, không chép lại câu chữ.
- Đổi một thông báo hay một giới hạn là sửa **một chỗ**.

### 3.4 Mã dễ đọc, dễ bảo trì, không lồng

**Không viết lồng method.** Hiểu là bốn điều sau (nếu hiểu khác thì người dùng nói):

1. Không định nghĩa hàm bên trong hàm. Ngoại lệ duy nhất: callback ngắn một dòng cho `map`, `filter`, `find`, `some`.
2. Không gọi lồng nhiều tầng kiểu `a(b(c(d())))`. Gán kết quả trung gian vào biến có tên.
3. Không lồng `if`, `for`, `try` quá **2 tầng**. Dùng _guard clause_ (trả về sớm) và tách thành hàm nhỏ có tên.
4. Dùng `async/await`, không lồng `.then()`; không lồng toán tử ba ngôi.

Các giới hạn mặc định (ESLint ép, xem Mục 3.5):

| Hạng mục                 | Giới hạn                                    |
| ------------------------ | ------------------------------------------- |
| Độ dài một hàm           | ≤ 20 dòng                                   |
| Số tham số               | ≤ 3 (nhiều hơn thì dùng một object có kiểu) |
| Độ lồng khối             | ≤ 2                                         |
| Độ phức tạp (cyclomatic) | ≤ 8                                         |
| Độ dài file              | ≤ 200 dòng; component React ≤ 150 dòng      |

Quy ước khác:

- Tên rõ nghĩa, bằng tiếng Anh trong mã (chữ hiển thị mới là tiếng Việt, lấy từ `messages`). Hàm bắt đầu bằng động từ (`calculateExpiry`), biến boolean bắt đầu bằng `is`, `has`, `can`. Không viết tắt khó hiểu.
- Nghiệp vụ thuần (tính hạn tin, so khớp từ khóa, kiểm tra chuyển trạng thái, lọc lương) viết thành **hàm thuần** để test dễ.
- Chú thích chỉ nói **vì sao** (ví dụ: `// BR-33: liên hệ không được trả cho khách`). Code khó hiểu thì sửa code, không bù bằng chú thích.
- TypeScript `strict`. Không `any`, không `@ts-ignore`, không `console.log`, không code chết, không biến thừa.
- Lỗi nghiệp vụ dùng `AppError` có `ErrorCode`, không ném chuỗi hay `Error` chung chung.
- Tên file, thư mục theo kiểu `kebab-case`; một class hoặc một component chính mỗi file.

### 3.5 Cấu trúc thư mục và cách ép quy tắc

```
apps/api/src/modules/<module>/
  <module>.controller.ts     # chỉ nhận request, gọi service
  <module>.service.ts        # nghiệp vụ
  <module>.repository.ts     # truy cập Prisma
  dto/  mappers/  policies/  # DTO, đổi entity ↔ response, quy tắc quyền
apps/mobile/src/features/<feature>/
  screens/  components/  hooks/  api/
apps/mobile/src/theme/tokens.ts
packages/shared/src/
  constants/  messages/  schemas/  types/
```

Ép bằng công cụ (cấu hình ở Giai đoạn 0, chạy trong Jenkins, lỗi thì pipeline đỏ):

- ESLint: `max-lines-per-function`, `max-depth`, `max-params`, `complexity`, `max-lines`, `max-nested-callbacks`, `no-magic-numbers`, `no-nested-ternary`, `no-console`, `@typescript-eslint/no-explicit-any`.
- `react/jsx-no-literals`: cấm chữ viết thẳng trong JSX, buộc dùng `MESSAGES`.
- `no-restricted-imports`: cấm controller/service import Prisma và SDK ngoài trực tiếp (chỉ repository và file `*.client.ts` hạ tầng được), cấm feature này import nội bộ của feature khác. Cấu hình ở `eslint.config.mjs`.

### 3.6 Danh sách kiểm tra trước khi báo xong một chức năng

- [ ] Không còn chuỗi chữ hay số "ma thuật" nằm ngoài file khai báo tập trung (rà bằng ESLint và `grep`).
- [ ] Không hàm nào lồng hàm, không `if` lồng quá 2 tầng, không hàm quá 20 dòng.
- [ ] Mỗi class, hàm, component chỉ làm một việc; nghiệp vụ nằm ở service/hook, không nằm ở controller hay JSX.
- [ ] Dịch vụ ngoài đi qua interface và được tiêm vào; có bản giả dùng cho test.
- [ ] Lint, kiểm tra kiểu, test đều xanh; các AC của FSD đều có test.
- [ ] Không có liên hệ, OTP, token trong response công khai, nhật ký hay Sentry.

### 3.7 Quy ước commit (Conventional Commits)

Theo https://www.conventionalcommits.org/ (v1.0.0). Dạng: `<type>(<scope>): <mô tả>`.

- **type**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **scope** (tùy chọn): `api`, `mobile`, `web`, `shared`, `db`, `infra`, hoặc mã chức năng như `fn-01`.
- **mô tả**: tiếng Anh, thức mệnh lệnh, viết thường, không chấm cuối, tối đa 72 ký tự (ví dụ `feat(api): add otp login endpoint`).
- Thay đổi phá vỡ tương thích: thêm `!` sau type/scope và đoạn `BREAKING CHANGE:` ở phần chân.
- Thân commit (nếu cần) nói **vì sao**, cách phần mô tả một dòng trống.
- **Không** thêm `Co-Authored-By` hay dòng ghi công ai khác vào message.
- Tác giả commit: `bumchini`.
- **Tên branch**: `feature/` (hoặc `feat/`) cho tính năng mới, ví dụ `feature/fn-01-otp-login`; `bugfix/` (hoặc `fix/`) sửa lỗi; `hotfix/` sửa khẩn cấp; `release/` chuẩn bị phát hành, ví dụ `release/v1.2.0`; `chore/` việc không phải mã (phụ thuộc, tài liệu). Tên viết thường, nối bằng dấu gạch ngang. Làm mỗi chức năng FN-xx trên một branch riêng.
- Mỗi commit một thay đổi có ý nghĩa; không commit `.env`, khóa, mật khẩu.

## 4. Thứ tự ưu tiên và tiến độ

Trạng thái: ⬜ chưa làm · 🟨 đang làm · ✅ xong (đã qua AC) · ⏸ hoãn

Lý do sắp xếp: làm **vòng lặp cốt lõi** (đăng tin → xem tin → liên hệ) trước để có thứ chạy thật sớm; **an toàn chống lừa đảo phải xong trước khi mở cho người dùng thật**; phần giữ chân và quản trị mở rộng làm sau.

### Giai đoạn 0 – Nền tảng (làm trước tiên)

| #   | Việc                                                                                                                                                                                     | Trạng thái |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 0.1 | Khởi tạo monorepo (pnpm + Turborepo), TypeScript `strict`, Prettier, **ESLint ép các quy tắc ở Mục 3.4–3.5** (độ dài hàm, độ lồng, magic number, chữ trong JSX, ranh giới module)        | ✅         |
| 0.2 | `packages/shared`: kiểu dữ liệu, schema Zod, **kho chữ `messages/vi.ts`**, **hằng số `constants/` (limits, timings, enums, error-codes)**, danh mục mặc định                             | ✅         |
| 0.3 | `apps/api` NestJS: khung dự án, cấu hình, `/health`, Swagger, nhật ký pino                                                                                                               | ✅         |
| 0.4 | PostgreSQL + Prisma: schema (users, jobs, job_contacts, saved_jobs, reports, events, catalog…), migration, **dữ liệu khởi tạo** (ngành nghề, ca làm, khu vực, mẫu tin, từ khóa đáng ngờ) | ✅         |
| 0.5 | Docker Compose cho dev (PostgreSQL, Redis, S3Mock (adobe/s3mock) thay S3, vì image MinIO không tải được)                                                                                 | ✅         |
| 0.6 | `apps/mobile` Expo: khung dự án, Expo Router, bộ token + font theo DESIGN.md, các component dùng chung (nút, ô nhập, thẻ tin, chip, bottom sheet, thanh tab theo vai trò)                | ✅         |
| 0.7 | `apps/web` Next.js: khung dự án (chỉ để phục vụ FN-12)                                                                                                                                   | ✅         |
| 0.8 | Jenkinsfile: kiểm tra (lint, tsc, test) cho PR; khung build Docker                                                                                                                       | ✅         |

### Giai đoạn 1 – Vòng lặp cốt lõi (MVP)

| Thứ tự | FN    | Chức năng                                     | Phụ thuộc    | Back-end | Front-end | Trạng thái |
| ------ | ----- | --------------------------------------------- | ------------ | -------- | --------- | ---------- |
| 1      | FN-01 | Đăng nhập / đăng ký OTP, chọn vai trò, hồ sơ  | 0.x          | ✅       | ✅        | ✅         |
| 2      | FN-08 | Danh sách tin (Trang chủ)                     | FN-01        | ✅       | ✅        | ✅         |
| 3      | FN-10 | Xem chi tiết tin                              | FN-08        | ✅       | ✅        | ✅         |
| 4      | FN-11 | Xem liên hệ, Gọi / Zalo / Facebook            | FN-01, FN-10 | ✅       | ✅        | ✅         |
| 5      | FN-05 | Đăng tin tuyển                                | FN-01        | ✅       | ✅        | ✅         |
| 6      | FN-06 | Quản lý tin của tôi (sửa, đóng, gia hạn, xóa) | FN-05        | ✅       | ✅        | ✅         |
| 7      | FN-21 | Tự động hết hạn tin và nhắc người tuyển       | FN-05        | ✅       | ⬜        | 🟨         |

> Làm FN-05 sớm hơn nếu cần có dữ liệu thật để thử FN-08/FN-10 (dùng dữ liệu seed trong lúc chờ).

### Giai đoạn 2 – Tìm kiếm, chia sẻ, tài khoản

| Thứ tự | FN    | Chức năng                                    | Phụ thuộc    | Back-end | Front-end | Trạng thái |
| ------ | ----- | -------------------------------------------- | ------------ | -------- | --------- | ---------- |
| 8      | FN-09 | Tìm kiếm và lọc                              | FN-08        | ✅       | ✅        | ✅         |
| 9      | FN-12 | Chia sẻ tin (kèm trang web Next.js cho link) | FN-10        | ✅       | ✅        | ✅         |
| 10     | FN-13 | Lưu tin                                      | FN-01, FN-08 | ✅       | ✅        | ✅         |
| 11     | FN-03 | Quản lý hồ sơ, đổi vai trò                   | FN-01        | ✅       | ✅        | ✅         |
| 12     | FN-02 | Đăng xuất                                    | FN-01        | ✅       | ✅        | ✅         |

### Giai đoạn 3 – An toàn (bắt buộc xong trước khi mở cho người dùng thật)

| Thứ tự | FN    | Chức năng                                                      | Phụ thuộc    | Back-end | Front-end | Trạng thái |
| ------ | ----- | -------------------------------------------------------------- | ------------ | -------- | --------- | ---------- |
| 13     | FN-15 | Báo cáo tin vi phạm                                            | FN-10        | ✅       | ✅        | ✅         |
| 14     | FN-16 | Kiểm duyệt tin, xử lý báo cáo (gồm màn admin, quét từ khóa)    | FN-05, FN-15 | ✅       | ✅        | 🟨         |
| 15     | FN-17 | Khóa / mở khóa tài khoản                                       | FN-16        | ⬜       | ⬜        | ⬜         |
| 16     | FN-04 | Xóa tài khoản (**Apple bắt buộc có trong app mới được duyệt**) | FN-01        | ⬜       | ⬜        | ⬜         |

### Giai đoạn 4 – Giữ chân người dùng

| Thứ tự | FN    | Chức năng                    | Phụ thuộc    | Back-end | Front-end | Trạng thái |
| ------ | ----- | ---------------------------- | ------------ | -------- | --------- | ---------- |
| 17     | FN-14 | Thông báo việc mới phù hợp   | FN-03, FN-05 | ⬜       | ⬜        | ⬜         |
| 18     | FN-07 | Thống kê tin cho người tuyển | FN-11        | ⬜       | ⬜        | ⬜         |

### Giai đoạn 5 – Quản trị mở rộng (làm khi đã có người dùng)

| Thứ tự | FN    | Chức năng                                                      | Phụ thuộc | Back-end | Front-end | Trạng thái |
| ------ | ----- | -------------------------------------------------------------- | --------- | -------- | --------- | ---------- |
| 19     | FN-18 | Quản lý danh mục (giao diện admin; dữ liệu seed đã có từ GĐ 0) | FN-16     | ⬜       | ⬜        | ⬜         |
| 20     | FN-19 | Bảng thống kê quản trị                                         | FN-16     | ⬜       | ⬜        | ⬜         |
| 21     | FN-20 | Xác minh người tuyển                                           | FN-16     | ⬜       | ⬜        | ⬜         |

### Giai đoạn 6 – Phát hành

| #   | Việc                                                                                         | Trạng thái |
| --- | -------------------------------------------------------------------------------------------- | ---------- |
| 6.1 | Jenkins: pipeline đầy đủ API/Web (build image, đẩy registry, triển khai Staging, smoke test) | ⬜         |
| 6.2 | Jenkins: pipeline app di động (EAS Build, TestFlight / Google Play Internal)                 | ⬜         |
| 6.3 | Môi trường Production (VPS tại Việt Nam, Nginx, HTTPS, sao lưu PostgreSQL)                   | ⬜         |
| 6.4 | Điều khoản sử dụng, Chính sách quyền riêng tư (cần trước khi lên cửa hàng)                   | ⬜         |
| 6.5 | Nhà cung cấp SMS OTP thật (brandname) và Expo/FCM/APNs cho thông báo đẩy                     | ⬜         |
| 6.6 | Gửi App Store và Google Play                                                                 | ⬜         |

**Điều kiện để mở cho người dùng thật:** xong Giai đoạn 0–3, FN-04 và Giai đoạn 6.

### Hoãn lại

| Việc                                               | Lý do                               |
| -------------------------------------------------- | ----------------------------------- |
| BR-06 Đăng nhập nhanh bằng Zalo                    | Mức "Có thể", chưa đặc tả trong FSD |
| BR-27 Sắp xếp theo khoảng cách                     | Mức "Có thể"                        |
| Mô hình kiếm tiền, mục "Việc làm xa: nhà máy, KCN" | Chưa quyết định                     |
| Dark mode                                          | Chưa cần ở bản đầu                  |

## 5. Quy trình khi được yêu cầu "làm chức năng FN-xx"

1. Mở mục FN-xx trong FSD (luồng chính, ngoại lệ, trường, quy tắc, AC) và màn tương ứng trong `man-hinh.html#FN-xx`.
2. Kiểm tra **phụ thuộc** ở Mục 4 đã xong chưa. Chưa xong thì báo và đề nghị làm phụ thuộc trước.
3. Làm Back-end trước (API + test), rồi Front-end (màn hình + trạng thái lỗi/rỗng/giới hạn như bản mẫu).
4. Chạy lint, kiểm tra kiểu, test; với màn hình thì chạy thử trên giả lập hoặc Expo và xem bằng mắt. Chụp bằng chứng vào `can-nguoi-binh-dai/evidence/FN-xx-<tên>/` theo từng ca test. Đối chiếu **danh sách ở Mục 3.6** (SOLID, không hard-code, không lồng).
5. Đối chiếu từng AC của FSD, nêu rõ AC nào đạt, AC nào chưa.
6. Cập nhật bảng Mục 4 (đổi trạng thái) và ghi một dòng vào Mục 6.
7. Báo lại: đã làm gì, chưa làm gì, điều gì cần người dùng quyết.

## 6. Nhật ký tiến độ

| Ngày       | Việc đã làm                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 07/12/2026 | Viết BRS v1.0, FSD v1.0, chọn phong cách A, dựng 57 màn mẫu HTML, bổ sung công nghệ và Jenkins vào BRS v1.1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 08/12/2026 | Tạo CLAUDE.md, sắp thứ tự ưu tiên 21 chức năng. Chưa viết mã.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 08/12/2026 | Xong Giai đoạn 0: monorepo + ESLint ép quy tắc; `packages/shared` (16 test); API NestJS (`/api/health`, 10 test, chạy được trong Docker); schema Prisma 15 bảng + migration (có `unaccent`, `pg_trgm`) + seed; Docker Compose dev; Expo app (token, font Be Vietnam Pro, component dùng chung, tab theo vai trò, Metro bundle được); Next.js khung; Jenkinsfile + Dockerfile. Lint, tsc, test xanh toàn workspace. Chưa chạy thử trên giả lập iOS.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 08/12/2026 | FN-01 (branch `feature/fn-01-otp-login`): API `/auth/otp/request`, `/auth/otp/verify`, `/auth/register`, `/auth/refresh`, `/catalog/areas`; OTP lưu băm trong Redis (hết hạn 5 phút, khóa 15 phút sau 5 lần sai, gửi lại sau 60 giây, tối đa 5 lần/ngày); refresh token xoay vòng, hạn 90 ngày; app có 4 màn (số điện thoại, OTP, vai trò, hồ sơ) và tab Tài khoản. AC-02, AC-03, AC-04 và A1–A9 có test; AC-01 mới có phần return URL (đầy đủ khi làm FN-11). Chưa xem trên giả lập iOS nên chưa đánh dấu xong.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 09/12/2026 | FN-01: đối chiếu `man-hinh.html` và làm lại giao diện 4 màn cho sát bản mẫu (nền trắng, nút ghim đáy, tiền tố +84, banner, 6 ô OTP, thanh bước, thẻ vai trò chọn được + nút Tiếp tục, dấu *, dấu tick, nút tắt màu xám, safe-area cho tab tạm; biểu tượng SVG lấy từ bản mẫu bằng `react-native-svg`, thanh tab có icon và nút cộng nổi, số điện thoại `0912 345 678` và đếm ngược `0:42` ở màn OTP, liên kết Điều khoản màu nhấn); lỗi OTP tự xóa khi sửa mã. Đã làm màn "Tài khoản đã bị khóa" (A6): nút Liên hệ quản trị viên mở Zalo quản trị qua biến `EXPO_PUBLIC_ADMIN_ZALO` (để trống thì ẩn nút); chưa hiện ngày hết khóa vì API chưa trả `lockedUntil`. Đã xem lại trên giả lập iOS; bằng chứng ở `can-nguoi-binh-dai/evidence/FN-01-dang-nhap-otp` là của giao diện cũ, cần chụp lại.                                                                                                                                                                          |
| 09/12/2026 | FN-01 xong: đã xem lại trên giả lập (sửa lệch chữ số trong ô OTP), chụp lại bằng chứng; AC-01 (quay lại đúng tin) chỉ kiểm được khi có FN-11. Còn thiếu: màn "Đăng tin đầu tiên" (FN-05) và "Chọn ngành nghề quan tâm" (FN-03).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 09/12/2026 | FN-08 (branch `feature/fn-08-job-list`): API công khai `GET /jobs?page=` (Đang tuyển, chưa hết hạn; Cần gấp trước rồi làm mới giảm dần; 20 tin/trang; DTO không có liên hệ). App có Trang chủ: thanh trên (Đăng nhập/avatar), thẻ tin theo bản mẫu, tải thêm khi cuộn, kéo để làm mới, trạng thái rỗng A1 (người tuyển có nút Đăng tin đầu tiên), thông báo ngoại tuyến A2, lỗi tải kèm Thử lại. AC-01, AC-02 có test; đã thử với CSDL thật (`pnpm --filter api db:seed:demo` tạo 27 tin mẫu) và trên giả lập iOS. Chưa làm: ô tìm kiếm, Bộ lọc, chip ngành (FN-09); bấm thẻ mở chi tiết (FN-10); biểu tượng Lưu chỉ hiển thị (FN-13); danh sách ngoại tuyến chỉ giữ trong phiên chạy.                                                                                                                                                                                                                                                                                    |
| 09/12/2026 | FN-10 (branch `feature/fn-10-job-detail`): API công khai `GET /jobs/:id` (Đang tuyển, Đã tuyển đủ, Hết hạn xem được kèm cờ `isRecruiting`; Chờ duyệt, Bị ẩn, Đã xóa hoặc không có mã trả 404 `JOB_NOT_FOUND`; DTO không có liên hệ; kèm tối đa 5 tin tương tự cùng ngành hoặc khu vực). App có màn chi tiết `app/jobs/[id]`: nhãn, tiêu đề, mức lương và ghi chú, 4 ô thông tin, mô tả, khung nhắc an toàn (chỉ tin đang tuyển), dải "Tin này đã ngừng tuyển" (A1), màn "Tin không tồn tại hoặc đã bị gỡ" (A2), Việc tương tự; bấm thẻ ở Trang chủ mở chi tiết. AC-01 (tin đã tuyển đủ: có dải ngừng tuyển, không có số điện thoại) và AC-02 (khung an toàn) có test. Chưa làm: khối liên hệ (FN-11), nút Lưu/Chia sẻ/Báo cáo (FN-13/12/15), ảnh tin (chưa có lưu trữ ảnh, thuộc FN-05), A3 người đăng xem tin của mình và ngoại lệ quản trị xem tin Chờ duyệt/Bị ẩn (cần API có xác thực, làm cùng FN-06/FN-11), ghi nhận lượt xem (FN-07), thẻ meta cho Google (FN-12). |
| 09/12/2026 | Tổ chức lại thư mục bằng chứng theo chức năng: `evidence/FN-01-dang-nhap-otp` (chuyển từ `evidence-test`), `FN-08-danh-sach-tin` (9 ca), `FN-10-chi-tiet-tin` (7 ca), mỗi chức năng có README (bảng ca, AC, lưu ý) và có mục lục `evidence/README.md`. Dữ liệu mẫu có thêm mô tả, ghi chú lương, giờ làm, địa chỉ cho tin đầu tiên.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 09/12/2026 | FN-11 (branch `feature/fn-11-job-contact`): API cần đăng nhập `GET /jobs/:id/contact` (chỉ tin Đang tuyển, `Cache-Control: no-store`) và `POST /jobs/:id/contact/clicks`; có `AccessTokenGuard` dùng chung (kiểm token, tài khoản bị khóa trả 403 `ACCOUNT_LOCKED`); tối đa 30 tin/ngày giờ Việt Nam (xem lại không tính, người đăng và quản trị viên miễn), quá 10 lần/phút thì chặn 5 phút bằng Redis; ghi sự kiện `contact_view`, `call_click`, `zalo_click`, `facebook_click`. App: khối liên hệ ghim đáy trang chi tiết (khách thấy số che và nút đăng nhập, xong quay lại đúng tin; đã đăng nhập thấy số và nút theo kênh có), API client có token và tự đổi refresh token khi gặp 401, tài khoản bị khóa giữa chừng thì đăng xuất sang màn khóa. AC-01, AC-03, A1–A4 có test và bằng chứng ở `evidence/FN-11-xem-lien-he`; AC-02 (mở Zalo thật) cần thử trên điện thoại có Zalo; A5 (Sao chép số) chưa làm vì cần thư viện clipboard native.                       |
| 11/12/2026 | FN-05 (branch `feature/fn-05-post-job`): API `POST /jobs` và `GET /employer/posting-setup` (chỉ người tuyển, có `RolesGuard`); `GET /catalog/categories`, `/catalog/templates`; máy trạng thái tin (`job-state-machine`); tối đa 10 tin Đang tuyển + Chờ duyệt, 20 tin/ngày; từ khóa đáng ngờ → Chờ duyệt, không hạn; chặn số điện thoại/link và nội dung nhắm người chưa đủ tuổi. App: luồng 3 bước (chọn mẫu → biểu mẫu → xem trước) + màn kết quả, nháp lưu SecureStore, khung hạn mức và tiếp tục nháp. Đã chạy trên giả lập với API thật, bằng chứng ở `evidence/FN-05-dang-tin`. Chưa làm: ảnh tin, nút chia sẻ (FN-12), thông báo FN-14, Zalo/Facebook mặc định từ hồ sơ; "Quản lý tin" tạm trỏ tab Tài khoản tới khi có FN-06.                                                                                                                                                                                                                                    |
| 11/12/2026 | FN-06 (branch `feature/fn-06-my-jobs`): API cần đăng nhập, chỉ người tuyển, dưới `/employer/jobs`: danh sách theo trạng thái kèm số đếm và thao tác do máy chủ quyết định, chi tiết, sửa (chạy lại kiểm tra, tin đáng ngờ về Chờ duyệt), Đã tuyển đủ, Gia hạn (3/7/14 ngày, tối đa 60 ngày, gia hạn tin hết hạn tính hạn mức, quá 30 ngày thì không), Xóa; đi qua máy trạng thái. App: màn Tin của tôi (5 tab, thẻ, menu thao tác, khung Gia hạn/xác nhận, tin Bị ẩn chỉ xem lý do/xóa), màn Sửa tin, Đăng lại (nạp bản sao vào luồng FN-05), nút ở tab Tài khoản. Có test API (13 ca e2e + policy), test app; đã thử API với CSDL thật và giả lập iOS, bằng chứng ở `evidence/FN-06-quan-ly-tin`. Chưa chụp giả lập: Đã tuyển đủ, Xóa, Đăng lại, tin Bị ẩn.                                                                                                                                                                                                              |
| 11/12/2026 | FN-21 (branch `feature/fn-21-auto-expire`): tác vụ BullMQ chạy mỗi 15 phút (`job-expiry`): chuyển tin Đang tuyển quá hạn sang Hết hạn qua máy trạng thái; nhắc người tuyển tin sắp hết hạn trong 24 giờ và hỏi "đã tuyển được người chưa" với tin quá 3 ngày không phải tin gấp, mỗi loại một lần cho mỗi tin, không gửi trong giờ 21:00–06:00; gia hạn thì xóa dấu đã nhắc. Có test (AC-01, giờ yên lặng, gửi một lần) và đã thử qua hàng đợi với CSDL thật, bằng chứng ở `evidence/FN-21-het-han-tu-dong`. Chưa làm: gửi thông báo thật (chờ hạ tầng đẩy ở 6.5, hiện `PendingOwnerNotifier` không gửi nên chưa đánh dấu đã nhắc) và hủy thông báo FN-14 (FN-14 chưa có); phần Front-end thuộc app nhận thông báo nên để ⬜.                                                                                                                                                                                                                                             |
| 11/12/2026 | FN-09 (branch `feature/fn-09-search-filter`): `GET /jobs` nhận thêm `q`, `categoryIds`, `areaIds`, `shifts`, `payType`+`minPay`, `urgentOnly`; mỗi bộ lọc là một class `JobFilter` gom qua `JobFilterChain`; từ khóa không dấu bằng `unaccent` (bỏ qua nếu dưới 2 ký tự). App: ô tìm kiếm (chờ 400ms), hàng chip ngành, bảng Bộ lọc có số đếm "Xem N tin", chip điều kiện + Xóa lọc, màn không có kết quả kèm nút bỏ điều kiện hẹp nhất; điều kiện lưu vào URL và SecureStore. AC-01–AC-03, A1, A2 có test; AC-02, AC-03 thử với CSDL thật và giả lập iOS, bằng chứng ở `evidence/FN-09-tim-kiem-loc`. Chưa làm: A3 "Gần tôi nhất" (BR-27); URL/nhớ lại sau khi mở lại app mới chỉ có test đơn vị. |
| 11/12/2026 | FN-12 (branch `feature/fn-12-share-job`): API công khai `POST /jobs/:id/shares` (chỉ tin Đang tuyển; ghi sự kiện `share`; trả liên kết `/viec/<mã>-<tiêu-đề-không-dấu>` và nội dung chia sẻ gồm tiêu đề, lương, ca, khu vực, không có liên hệ). Web Next.js `/viec/[slug]`: trang xem tin không cần đăng nhập, thẻ Open Graph và ảnh xem trước 1200×630 (phông Be Vietnam Pro), tin không có thì 404, tin ngừng tuyển có dải thông báo. App: nút Chia sẻ ở chi tiết tin (khi còn tuyển) và ở màn kết quả đăng tin, dùng bảng chia sẻ của hệ điều hành. Có test shared, API (4 e2e), app; đã thử trên giả lập iOS và web thật, bằng chứng ở `evidence/FN-12-chia-se-tin`. Chưa làm: ảnh tin (chưa có lưu trữ ảnh), dán thử vào Zalo thật (cần link công khai), dịch vụ web trong Docker Compose. |
| 11/12/2026 | FN-13 (branch `feature/fn-13-save-job`): API cần đăng nhập `GET /saved-jobs`, `GET /saved-jobs/ids`, `PUT`/`DELETE /saved-jobs/:id`, `DELETE /saved-jobs/stopped`; chỉ lưu tin đang tuyển, lưu lặp lại không lỗi, tối đa 200 tin (409 `SAVED_JOBS_FULL`), tin Chờ duyệt/Bị ẩn/Đã xóa tự biến khỏi danh sách. App: biểu tượng Lưu trên thẻ tin (tô đặc, cập nhật ngay, hoàn lại khi lỗi), nút Lưu tin ở chi tiết, tab Đã lưu (mới lưu lên đầu, tin ngừng tuyển mờ kèm nhãn, nút xóa tin ngừng tuyển, trạng thái rỗng, lời mời đăng nhập cho khách), thông báo ngắn "Đã lưu tin"/"Đã bỏ lưu"; khách bấm Lưu thì đăng nhập rồi tự lưu và quay lại (AC-01). Đã thử trên giả lập iOS với API thật, bằng chứng ở `evidence/FN-13-luu-tin`. Lỗi gặp khi thử: quên gắn token cho các lệnh gọi Đã lưu (máy chủ trả 401), đã sửa và có test giữ điểm này. Chưa làm: ghi sự kiện `Save` cho FN-07; biểu tượng Lưu ở "Việc tương tự" vẫn chỉ hiển thị; giới hạn 200 chỉ tính tin còn hiển thị; chưa chụp giả lập A2 và tin ngừng tuyển. |
| 11/12/2026 | FN-03 + FN-02 (branch `feature/fn-03-profile-role`): API cần đăng nhập `GET`/`PUT /me/profile`, `POST /me/role` (module `profile`; ngành/khu vực quan tâm tối đa 5, kiểm theo danh mục; Facebook chỉ facebook.com/fb.com/m.me; đổi vai trò tối đa 3 lần/24 giờ qua Redis, quá thì 429; người tuyển còn tin Đang tuyển chọn Đóng tất cả (chuyển Đã tuyển đủ qua máy trạng thái) hoặc Giữ tin). App: màn Hồ sơ (số điện thoại và vai trò chỉ xem, sửa tên/khu vực/Zalo/Facebook, chip ngành và khu vực cho người tìm việc, nút đổi vai trò kèm hộp xác nhận), nút Hồ sơ và Đăng xuất ở tab Tài khoản, hộp "Bạn muốn đăng xuất?" (xóa phiên và bộ nhớ đệm, về Trang chủ như khách). Có test shared, API (13 ca), app; đã thử API với CSDL thật và giả lập iOS, bằng chứng ở `evidence/FN-03-ho-so-doi-vai-tro` và `FN-02-dang-xuat`. Chưa chụp giả lập: A2, A3, lưu thành công; chưa làm: tin mới tự điền Zalo/Facebook từ hồ sơ, màn chọn ngành sau đăng ký, thu hồi refresh token phía máy chủ khi đăng xuất. |
| 11/12/2026 | FN-15 (branch `feature/fn-15-report-job`): API cần đăng nhập `POST /jobs/:id/reports` và `GET /jobs/:id/reports/mine` (module `reports`; chỉ báo cáo tin Đang tuyển/Đã tuyển đủ/Hết hạn, chủ tin 403, trùng 409, lý do Khác bắt buộc ghi chú, tối đa 10 báo cáo/ngày thì 429 và gắn cờ lạm dụng `Report.isAbuseFlagged`); đủ 3 người khác nhau báo cáo thì tin tự chuyển Bị ẩn qua máy trạng thái, ghi `ModerationLog`, biến khỏi API công khai. App: nút Báo cáo tin ở chi tiết tin, bảng chọn lý do + ghi chú, cảm ơn bằng toast, nút đổi thành Đã báo cáo (khóa); khách bấm thì đăng nhập rồi quay lại đúng tin. Có test shared (5), API (9 e2e), app; đã thử API thật với CSDL và giả lập iOS, bằng chứng ở `evidence/FN-15-bao-cao-tin`. Chưa làm: xếp tin lý do Lừa đảo lên đầu hàng chờ và thông báo quản trị viên (FN-16), ngưỡng tự ẩn chỉnh được từ admin, màn xem cờ lạm dụng; A3 chưa chụp giả lập. |
| 12/12/2026 | FN-16 (branch `feature/fn-16-moderation`): API chỉ cho quản trị viên (`RolesGuard`) `GET /admin/moderation/queue`, `GET /admin/moderation/items/:id`, `POST /admin/moderation/items/:id/actions` (module `moderation`). Hàng chờ gồm tin Chờ duyệt và tin có báo cáo mới, xếp lừa đảo → tự ẩn → từ khóa → khác, cũ nhất trước, quá 24 giờ báo đỏ; chi tiết có từ khóa bị bắt, báo cáo, người đăng, số vi phạm và hành động cho phép. Hành động Duyệt (hạn mới tính từ lúc duyệt), Khôi phục (tin quá hạn thành Hết hạn), Ẩn, Xóa (bắt buộc lý do), Bỏ qua báo cáo; đi qua máy trạng thái, đóng báo cáo, ghi `ModerationLog`, báo người đăng qua port `ModerationNotifier`. App: tab Kiểm duyệt cho quản trị viên, màn hàng chờ có chip nhóm, màn Xem xét tin (nút Ẩn/Xóa khóa tới khi chọn lý do). Có test shared (6), API (16), app (15); đã thử API thật và giả lập iOS, bằng chứng ở `evidence/FN-16-kiem-duyet`. Chưa làm: khóa tài khoản từ màn xem xét (FN-17), A4 khóa mục khi hai quản trị viên cùng mở, quản lý từ khóa đáng ngờ, gửi thông báo thật (6.5), tô từ khóa không dấu; sửa độ trễ sau khi xử lý chưa dựng lại bản Release để xem lại. |

## 7. Việc cần người dùng chuẩn bị (khi tới bước tương ứng)

- Nhà cung cấp SMS/ZNS để gửi OTP (cần ở Giai đoạn 1 nếu muốn thử OTP thật; dev dùng OTP giả).
- Máy chủ Jenkins đã có hay chưa, và địa chỉ VPS cho Staging/Production (Giai đoạn 6).
- Tài khoản Apple Developer, Google Play Console, Expo (Giai đoạn 6).
- Tên miền (link chia sẻ tin, ví dụ `cannguoi.vn`; trong bản mẫu đang dùng tạm).
- Tên chính thức của app (hiện là tên tạm “Cần Người Bình Đại”).

## 8. Lưu ý kỹ thuật đã chốt trong Giai đoạn 0

- TypeScript ghim `~5.9` (typescript-eslint chưa hỗ trợ 6/7); `expo install --fix` hay nâng lên 6, nhớ ghim lại.
- Test API chạy với `NODE_OPTIONS=--experimental-vm-modules` vì NestJS 12 là ESM.
- `react/jsx-no-literals` đặt `ignoreProps: true`: cấm chữ hiển thị trong JSX, cho phép giá trị prop kiểu enum (`variant="caption"`). Nhãn truy cập (`accessibilityLabel`) vẫn phải lấy từ `MESSAGES`.
- Ca làm và lý do báo cáo là enum (hằng trong `packages/shared`), không phải danh mục quản lý được như FSD FN-18 mô tả. Nếu muốn admin sửa được thì đổi sang bảng.
- Dockerfile API tạm giữ nguyên cây workspace (chưa tối ưu kích thước); Giai đoạn 6.1 sẽ tối ưu.
- OTP dev: `OTP_PROVIDER=fake` luôn dùng mã `123456`, không gửi SMS và không ghi mã ra nhật ký; bị chặn ở production. SMS thật làm ở 6.5.
- Giới hạn tham số ≤ 3 áp dụng cả constructor: service nào cần nhiều phụ thuộc thì tách thành service nhỏ (ví dụ `OtpRequestService`, `OtpVerifyService`, `RefreshTokenService`).
- Hook ở app: không gán arrow vào biến trong hàm; dùng `useCallback` hoặc hàm cấp module. Logic async đặt ở hàm thuần (`submit-*.ts`) để test không cần render.
- Test màn hình dùng `@testing-library/react-native` 14: `render` và `fireEvent` là bất đồng bộ, phải `await`.
- Chưa nối làm mới access token tự động ở app (chưa có API cần đăng nhập); làm cùng FN-11. Màn "Đăng tin đầu tiên" (FN-05) và "Chọn ngành nghề quan tâm" (FN-03) chưa có: sau đăng ký, người tuyển vào tab Đăng tin, người tìm việc vào Trang chủ.
- Chạy thử không cần bật tay từng phần: `pnpm stack:up` dựng PostgreSQL, Redis, S3 giả và API trong Docker (tự migrate + seed danh mục, tự khởi động lại; xem log `pnpm stack:logs`, tắt `pnpm stack:down`). Dữ liệu tin mẫu: `pnpm --filter api db:seed:demo`. App iOS không cần Metro: `cd apps/mobile && npx expo run:ios --configuration Release`; mặc định gọi `http://localhost:3333/api` (đổi bằng `EXPO_PUBLIC_API_URL`).
