# Ghế Cửa Sổ 18A · Chuyến Tàu Thống Nhất (Seat 18A Portfolio)

> **Portfolio tương tác 2.5D toàn màn hình** của **Nguyễn Viết Quốc (`Quocdeptraidev`)** — lấy cảm hứng từ góc nhìn thứ nhất ngồi bên khung cửa sổ **Ghế 18A trên chuyến tàu Thống Nhất SE2 (Sài Gòn → Hà Nội)**.
>
> Thiết kế theo triết lý **nhẹ như HTML thuần (`~60–80 KB` JS gzip), 0 KB Three.js, giàu bản sắc Việt Nam** với ảnh chụp thật từng địa danh, tọa độ thực tế (kèm _"tọa độ tự hào"_ `18.683500°B, 105.485750°Đ`), hiệu ứng loa phát thanh nhà ga xưa theo giọng vùng miền qua **Web Audio API**, và chuẩn **Feature-Based Architecture** thừa kế từ `portfolio-3d`.

---

## 1. Mục Tiêu & Ý Tưởng Cốt Lõi

Thay vì bố cục trang web cuộn dọc cổ điển, toàn bộ màn hình (`100vw × 100vh`) là **khoang tàu Thống Nhất nhìn từ mắt hành khách ngồi ghế cửa sổ 18A**:

1. **Cổng Soát Vé (`TicketGate`):** Mở màn bằng tấm vé tàu giấy cứng _Đường Sắt Việt Nam · SE2_ nghiêng 3D bằng CSS thuần. Cú bấm **đục lỗ vé lên tàu** (tiếng kìm _tách_ + đóng dấu mực đỏ `ĐÃ SOÁT VÉ`) đồng thời là _user gesture_ hợp lệ để mở khóa **Web Audio API** phát tiếng chuông _Đinh – Đong – Đeng_ và giọng loa nhà ga khởi hành (~4–5 giây). Luôn có nút **`Lên tàu im lặng / Bỏ qua →`** và lưu `sessionStorage` để F5 không lặp lại.
2. **Cửa Sổ Toa Tàu 2.5D (`TrainWindow`):** Chiếm ~60% phía trên màn hình. Cuộn chuột đẩy tàu chạy **ngang** qua 6 địa danh dọc tuyến đường sắt Bắc – Nam (`1.726 km`), ảnh chụp thật kết hợp lớp phản chiếu kính + bóng cột điện lướt theo tốc độ `km/h` + hiệu ứng mưa đêm. Kéo rèm cửa sổ (hoặc bấm đèn đọc sách) để chuyển mượt giữa **Ban Ngày** và **Chuyến Tàu Đêm**.
3. **Mặt Bàn Gỗ Tương Tác (`CabinDesk` — Thay thế Navbar):**
   - **Đèn đọc sách:** Bật/tắt chế độ Tàu Đêm (tỏa ánh sáng vàng ấm `#E8A849` xuống mặt bàn & sổ).
   - **Cuốn Sổ Hành Trình & Dự Án (`PortfolioNotebook`):** Tự lật trang tương ứng khi tàu dừng tại từng ga; bấm mở chi tiết dự án (ảnh, highlights, tech stack, Demo/GitHub).
   - **Ly Cà Phê Sữa Đá:** Sóng sánh nhẹ theo gia tốc tàu + _Easter Egg_ bấm đúp phát âm thanh vui kiểu tàu Bắc – Nam.
   - **Tấm Vé Tàu `SE2`:** Bấm mở nhanh thẻ Liên hệ (anti-spam email, 1-click copy, GitHub, LinkedIn, tải CV PDF) hoặc soát vé lại.
   - **Tai Nghe:** Bật/tắt toàn bộ hệ thống âm thanh kèm mini equalizer.
4. **Bảng LED Toa Tàu & Tọa Độ Thật (`TrainLedBar` + `LandmarkPostcard`):**
   - Hiển thị thời gian thực: `SE2 · [KM/H] · [TÊN GA] · [TỌA ĐỘ THẬT] · [KM / 1726 KM]`.
   - Bấm vào tọa độ (đặc biệt là **`18.683500°B, 105.485750°Đ` — Núi Rú Voi, Nam Đàn, Nghệ An**) để mở **Tấm Bưu Thiếp Địa Danh** kể câu chuyện ngắn và nút mở trực tiếp Google Maps.
5. **Hệ Thống Loa Phát Thanh Nhà Ga Xưa (`Web Audio API`):**
   - Mỗi ga phát giọng phát thanh vùng miền gốc (**Nam → Nam Trung Bộ → Quảng–Đà → Huế → Xứ Nghệ → Hà Nội xưa**).
   - Mọi file giọng mộc thu thường đi qua chuỗi filter Web Audio (`Highpass 380Hz → Lowpass 3000Hz → WaveShaper analog → Convolver vang sân ga → GainNode fade-in/out 300ms`) tự hóa thành âm thanh loa nhà ga thập niên 80–90.
   - **Chống chồng âm:** Debounce `500ms` khi tàu dừng ổn định mới phát; cuộn rời ga lập tức `fade-out 300ms`; mỗi ga tự phát 1 lần trong phiên (có nút nghe lại thủ công trên bảng LED).
6. **Chế Độ Đọc Nhanh (`QuickCvDrawer`):** Nút **`Xem CV nhanh`** luôn ghim góc phải trên cùng, mở giao diện hồ sơ tối giản chuẩn nhà tuyển dụng đọc trọn trong 5 giây + tải PDF CV.
7. **Mobile Responsive — Hướng A (_Phiên Bản Hành Khách Cầm Tay_):**
   - Không ép mặt bàn gỗ 5 món lên màn hình dọc `< 768px`.
   - **Nửa trên (`~40%`):** Giữ nguyên Bảng LED rút gọn + Cửa sổ tàu 2.5D (ảnh thật lướt ngang, kéo rèm Ngày/Đêm, mưa đêm, phát giọng loa vùng miền).
   - **Nửa dưới (`~60%`):** Thẻ Trang Sổ Hành Trình tối ưu đọc một tay + thanh 4 nút đáy (`Đèn Đêm · Loa · Vé · CV nhanh`).
   - Màn Soát Vé có gợi ý nhẹ mở trên máy tính để trải nghiệm trọn khoang bàn gỗ 18A; xoay ngang điện thoại / iPad tự bung khoang rộng.

---

## 2. Công Nghệ Đề Xuất (Tech Stack)

Kế thừa kỷ luật chất lượng từ `D:\portfolio-3d`, tinh gọn tối đa để đạt **Lighthouse 95–100**:

| Tầng                 | Công nghệ                                                                                                    | Ghi chú                                                                                |
| :------------------- | :----------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| **Core**             | React 19, TypeScript (strict), Vite 6                                                                        | Code-splitting + path alias `@/`                                                       |
| **Styling & Motion** | Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge` (`cn`), CSS Custom Properties (`tokens.css`) | 100% GPU `transform: translate3d` + `opacity`, không dùng Framer Motion/GSAP           |
| **State & i18n**     | Zustand v5, typed i18n (`vi.json` & `en.json` đồng bộ)                                                       | Zero-FOUC theme script `/theme.js` trong `<head>`                                      |
| **Scroll Physics**   | Custom Momentum Engine (`requestAnimationFrame`)                                                             | Quán tính tăng tốc/phanh/snap ga, hỗ trợ wheel, trackpad, phím mũi tên, click scrubber |
| **Audio**            | Native Web Audio API (`0 KB` thư viện ngoài)                                                                 | Bộ lọc loa ga xưa + tổng hợp tiếng bấm vé, chuông nhà ga, tiếng ray nền                |
| **Icons & Fonts**    | `lucide-react` + Self-hosted `.woff2` (`Be Vietnam Pro` + `JetBrains Mono`)                                  | Chuẩn dấu tiếng Việt, preload local, CLS ≈ 0                                           |
| **Quality Gates**    | ESLint 9 (`--max-warnings 0`), Prettier, EditorConfig, Husky                                                 | `npm run check`: `format:check && lint && build`                                       |

> **Chủ động không dùng:** Three.js / WebGL nặng, Framer Motion, CDN font/script bên ngoài, Backend/DB.

---

## 3. Dữ Liệu Thật Trích Xuất Từ Portfolio Cũ (`D:\portfolio-3d`)

### 3.1. Hồ sơ cá nhân (`Profile`)

- **Họ tên:** Nguyễn Viết Quốc (`Nguyen Viet Quoc`)
- **Handle:** `Quocdeptraidev`
- **Vai trò:** Frontend Engineer · Full-stack với NestJS
- **Địa điểm:** TP. Hồ Chí Minh, Việt Nam
- **Tóm tắt:** Kỹ sư Frontend tư duy sản phẩm, chuyên xây dựng các hệ thống web doanh nghiệp đa module (**40+ modules**) với **React.js, Next.js và TypeScript**, tối ưu hiệu năng CSR/SSR và chủ động đảm nhiệm Backend với **NestJS & RESTful APIs** (từ thiết kế API, RBAC đến trải nghiệm người dùng cuối).
- **Chỉ số nổi bật:** `40+` Modules CRM & HR thực chiến · `FE + BE` (React, Next.js & NestJS) · `API → UI` Tự chủ luồng dữ liệu trọn vẹn.
- **Liên hệ & Tài liệu:**
  - Email (lắp ghép chống spam): `nguyenvietq306` + `@` + `gmail.com`
  - GitHub: [https://github.com/Quocdeptraidev](https://github.com/Quocdeptraidev)
  - LinkedIn: [https://www.linkedin.com/in/nvquoc03](https://www.linkedin.com/in/nvquoc03)
  - Resume PDF: copy từ `D:\portfolio-3d\public\cv\CV_NguyenVietQuoc.pdf` → `public/cv/CV_NguyenVietQuoc.pdf`

### 3.2. Bộ Kỹ Năng (`Skills`) & Chứng Nhận

- **Core Frontend:** React.js, Next.js (App/Pages Router · CSR/SSR), TypeScript, JavaScript (ES6+), HTML5, CSS3 / SCSS
- **UI & Styling:** Tailwind CSS, Ant Design, Shadcn / MUI, Figma-to-Code, Responsive Web Design
- **State & Data / Backend:** React Hook Form, TanStack Query, Redux Toolkit, Zustand, RESTful APIs, NestJS (Backend)
- **AI-Assisted Coding:** Cursor, ChatGPT, Claude
- **Tools & Workflow:** Git, GitHub, GitLab, Figma, Vite, ESLint / Prettier, AI Workflows
- **Chứng nhận:**
  - **AWS Well-Architected Proficient** — Amazon Web Services Training and Certification (`05/2025`) — [Xác thực Credly](https://www.credly.com/badges/52b1a8c0-ab2d-4f16-bd07-9146025373d3/linked_in_profile)

### 3.3. Kinh Nghiệm Làm Việc (`Experience`)

1. **`11/2025 → Hiện tại`** — **Frontend Engineer** @ **Mebisoft** _(có ảnh: `D:\portfolio-3d\src\assets\images\mebi.webp`)_
2. **`10/2025 → 12/2025`** — **Freelance Full-Stack Developer (Remote)** @ **WISDOMROBOTICS COMPANY LIMITED**
3. **`12/05/2025 → 12/08/2025`** — **First Cloud Journey Trainee** @ **AWS Study Group Vietnam** _(có ảnh: `D:\portfolio-3d\src\assets\images\aws.png`)_

### 3.4. Danh Sách Dự Án Thực Chiến (`Projects`)

|  #  | Dự án                                                                                                       | Loại        | Thời gian           | Tech Stack chính                                                                    | Liên kết                                                                                                                                       |
| :-: | :---------------------------------------------------------------------------------------------------------- | :---------- | :------------------ | :---------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | **DAT Enterprise CRM & Omnichannel Platform** _(40+ modules · 150+ nhân sự @ Mebisoft)_                     | Công ty     | `04/2026 — Present` | React 19, TypeScript, Ant Design v6, Tailwind CSS, Redux Toolkit, Zustand, Recharts | Private                                                                                                                                        |
|  2  | **Internal HR & Employee Operations System** _(~30 modules · 100+ nhân sự @ Mebisoft)_                      | Công ty     | `11/2025 — 04/2026` | Next.js 16, React 19, TypeScript, Ant Design, Tailwind CSS, TanStack Query          | Private                                                                                                                                        |
|  3  | **Ruou Catalog · Storefront & Admin CMS** _(Full-Stack Monorepo gia đình)_                                  | Cá nhân     | `11/2026 — Present` | Next.js 16, NestJS 12 ESM, TypeScript, Prisma 7, PostgreSQL 17, Tailwind v4         | Private (In Progress)                                                                                                                          |
|  4  | **3D Cozy Portfolio · Một góc Đà Lạt** _(Open Source 3D Diorama)_                                           | Open Source | `2026`              | React 19, TypeScript, Three.js, R3F, Tailwind v4, Zustand                           | [Demo](https://nguyenvietquocportfolio-zeta.vercel.app/) · [Repo](https://github.com/Quocdeptraidev/portfolio-3d)                              |
|  5  | **Mây Homestay Support Bot** _(AI Messenger MVP · Clean Architecture)_                                      | Startup MVP | `06/2026`           | Python, FastAPI, Clean Architecture, PostgreSQL, Redis, OpenAI                      | [Video](https://drive.google.com/drive/folders/1okDP_Osnf0vVKFso-5l1_gyGOm_VAIc9) · [Repo](https://github.com/Quocdeptraidev/support-home-bot) |
|  6  | **Trạm Điện Xanh · EV Charging Mobile Ecosystem** _(Customer + Admin App @ WISDOMROBOTICS)_                 | Freelance   | `10/2025 — 12/2025` | React Native, Expo, TypeScript, NativeWind, Java Spring Boot, REST API              | [Google Play](https://play.google.com/store/apps/details?id=com.tramdienxanh.customer)                                                         |
|  7  | **Advanced VPC Network Architecture with Transit Gateway Workshop** _(7 chương song ngữ @ AWS Study Group)_ | Open Source | `05/2025 — 08/2025` | AWS VPC, Transit Gateway, EC2, Security Groups, Hub-and-Spoke, Hugo                 | [Demo](https://quocdeptraidev.github.io/) · [Repo](https://github.com/Quocdeptraidev/quocdeptraidev.github.io/tree/source)                     |
|  8  | **Mây Nail & Spa · Editorial Landing Page & Booking** _(Tùy chọn bổ sung từ `d:\nail-studio`)_              | Showcase    | `2026`              | React, TypeScript, Vite, Tailwind CSS, Lenis                                        | Local / Deploy sau                                                                                                                             |

---

## 4. Bản Đồ Phân Bổ Nội Dung Vào 6 Ga Bắc – Nam (`1.726 KM`)

|   Ga   | Địa danh                                        |   Km   | Tọa độ chuẩn                | Giọng loa vùng miền         | Nội dung hiển thị trên Sổ Tay                                                                                                                                                  |
| :----: | :---------------------------------------------- | :----: | :-------------------------- | :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **01** | **Ga Sài Gòn** _(Khởi hành)_                    | `0000` | `10.782500°B, 106.676600°Đ` | Giọng Nam Bộ xưa            | **Giới thiệu Nguyễn Viết Quốc** — Vai trò, tóm tắt, 3 chỉ số nổi bật (`40+ modules`, `FE+BE`, `API→UI`) & nút tải CV                                                           |
| **02** | **Mũi Điện – Phú Yên** _(Bình minh đầu tiên)_   | `0550` | `12.896900°B, 109.457800°Đ` | Giọng Nam Trung Bộ          | **Kỹ năng & Chứng nhận** — 5 nhóm Tech Stack + thẻ xác thực **AWS Well-Architected Proficient**                                                                                |
| **03** | **Đèo Hải Vân – Đà Nẵng**                       | `0791` | `16.188600°B, 108.131900°Đ` | Giọng Quảng – Đà            | **Dự án Doanh Nghiệp (Mebisoft)** — _DAT Enterprise CRM (40+ modules)_ & _Internal HR System (~30 modules)_                                                                    |
| **04** | **Ga Huế – Sông Hương**                         | `0915` | `16.456700°B, 107.573600°Đ` | Giọng Huế trầm ấm           | **Dự án Full-Stack, AI & Mobile** — _Ruou Catalog Monorepo_, _Mây Homestay Support Bot_ & _Trạm Điện Xanh_                                                                     |
| **05** | **Rú Voi – Nam Đàn, Nghệ An** _(Tọa độ tự hào)_ | `1407` | `18.683500°B, 105.485750°Đ` | Giọng xứ Nghệ gốc           | **Open Source & Cột Mốc Đáng Tự Hào** — _3D Cozy Portfolio Đà Lạt_, _AWS Transit Gateway Workshop_, _Mây Nail & Spa_ + **Bưu thiếp Rú Voi** (_"Đời đời nhớ ơn Bác Hồ vĩ đại"_) |
| **06** | **Ga Hà Nội – Cầu Long Biên** _(Ga cuối)_       | `1726` | `21.024500°B, 105.841200°Đ` | Giọng Hà Nội phát thanh xưa | **Hành trình & Liên hệ** — 3 cột mốc kinh nghiệm (kèm ảnh `mebi.webp`, `aws.png`), xấp ảnh kỷ niệm & thẻ Liên hệ / Tải CV                                                      |

---

## 5. Kiến Trúc Thư Mục & Quy Chuẩn Coding Standards

Tuân thủ **Feature-Based Architecture** (`app/ -> features/ -> shared/`) và các quy tắc bắt buộc tại [AGENTS.md](./AGENTS.md) cùng bộ tiêu chuẩn trong [docs/rule-coding/](./docs/rule-coding/):

- **Max 1 cấp import tương đối** (`./` hoặc `../`); vượt 2 cấp bắt buộc dùng `@/`.
- **Không nested ternaries**, **không nested `if / else`** (dùng guard clauses, `Record` lookup, pure helper).
- **Không magic strings**: mọi trạng thái ga, theme, command đều dùng `as const`.
- **Tôn trọng ranh giới feature**: `shared/` không import từ `features/`; giao tiếp chéo feature qua `index.ts`.
- **Tailwind v4 semantic tokens** (`src/shared/styles/tokens.css`), dùng `cn()`, đồng bộ đầy đủ `vi.json` và `en.json`.

```text
seat-18a-portfolio/
├── index.html                        # Zero-FOUC /theme.js + SEO/OG + preload .woff2
├── public/
│   ├── theme.js                      # Đọc localStorage trước first paint
│   ├── cv/CV_NguyenVietQuoc.pdf      # Resume PDF thật
│   ├── fonts/                        # Be Vietnam Pro & JetBrains Mono (.woff2)
│   ├── stations/                     # Ảnh thật từng ga (ga-01-saigon.webp ... ga-06-hanoi.webp)
│   └── audio/                        # Giọng vùng miền (ga-01-saigon.mp3 ... ga-06-hanoi.mp3)
└── src/
    ├── app/
    │   └── App.tsx
    ├── features/
    │   ├── gate/                     # Màn Soát Vé 3D CSS + đục lỗ + dấu đỏ
    │   ├── train/                    # Physics scroll, LED Bar, Cửa sổ 2.5D, Mặt bàn gỗ, Scrubber, Postcard
    │   ├── audio/                    # Web Audio API Vintage Station Filter + debounce + fade-out
    │   └── portfolio/                # Data thật (profile, projects, skills, route), Sổ tay, Modal, Quick CV Drawer
    ├── locales/                      # vi.json & en.json đồng bộ
    ├── shared/                       # constants, hooks, styles/tokens.css, types, utils (cn, math, storage)
    ├── i18n.ts
    ├── index.css
    └── main.tsx
```

---

## 6. Lộ Trình Triển Khai (6 Pha)

- [x] **Pha 1 — Khởi tạo & Quality Gates:** Scaffold Vite + React 19 + TypeScript strict + Tailwind v4 + Zustand + ESLint 9 (`--max-warnings 0`) + Prettier + Husky + `tokens.css` (Ban ngày / Tàu đêm) + `/theme.js` + copy CV PDF & ảnh kỷ niệm từ `D:\portfolio-3d`.
- [ ] **Pha 2 — Data & Engine Vật Lý Tàu:** Đổ toàn bộ dữ liệu thật của Nguyễn Viết Quốc vào `features/portfolio/data/` và hoàn thiện `useTrainPhysics` (wheel/trackpad/keyboard/click scrubber, vận tốc `km/h`, quán tính hãm phanh & snap ga, độ rung vi mô).
- [ ] **Pha 3 — Không Gian Khoang Tàu 2.5D & Mobile Hướng A:** Dựng `TrainLedBar`, `TrainWindow` (4 lớp parallax + rèm kéo + bóng cột điện + mưa đêm), `CabinDesk` (đèn, tai nghe, sổ dự án, cà phê sữa đá sóng sánh, vé SE2), `RouteScrubber` và layout **Mobile Hướng A**.
- [ ] **Pha 4 — Hệ Thống Loa Nhà Ga Xưa & Cổng Soát Vé:** Dựng `vintageStationAudio.ts` (Web Audio API band-pass/reverb/analog filter, chuông _Đinh-Đong-Đeng_, tiếng bấm vé, tiếng ray nền, debounce `500ms`, fade-out `300ms`) và `TicketGate` (vé nghiêng 3D CSS + đục lỗ + đóng dấu đỏ + `sessionStorage`).
- [ ] **Pha 5 — Tiện Ích Bổ Trợ:** `LandmarkPostcard` (bấm tọa độ mở bưu thiếp + Google Maps, nổi bật `18.683500°B, 105.485750°Đ`), `ProjectModal`, `QuickCvDrawer` (đọc CV nhanh 5 giây), `VI / EN` switcher.
- [ ] **Pha 6 — Tối Ưu, Chèn Asset Thật & Nghiệm Thu:** Thay ảnh thật vào `public/stations/` và file giọng vùng miền vào `public/audio/`, chạy `npm run check` (`format:check && lint && build`) đạt 0 lỗi, kiểm thử Desktop & Mobile + Lighthouse.

---

## 7. Hướng Dẫn Thay Ảnh Thật & Giọng Vùng Miền

Khi đã có ảnh chụp thật và file giọng đọc mộc (3–5 giây mỗi ga), chỉ cần thả đè đúng tên file vào 2 thư mục sau (không cần sửa code):

- **Ảnh địa danh (`public/stations/`, khuyên dùng `.webp` `1600×900`, `~80–130 KB`):**
  `ga-01-saigon.webp`, `ga-02-phuyen.webp`, `ga-03-haivan.webp`, `ga-04-hue.webp`, `ga-05-nghean.webp`, `ga-06-hanoi.webp`
- **Giọng phát thanh vùng miền (`public/audio/`, khuyên dùng `.mp3` mono `64 kbps`, `3–5 giây`):**
  `departure.mp3`, `ga-01-saigon.mp3`, `ga-02-phuyen.mp3`, `ga-03-haivan.mp3`, `ga-04-hue.mp3`, `ga-05-nghean.mp3`, `ga-06-hanoi.mp3`
