# 🏢 Chung Cư BlueMoon – Hệ Thống Quản Lý Cư Dân

> **IT4082 – Kỹ thuật phần mềm | Nhóm 19 | Học kỳ 2025.1**

Hệ thống quản lý chung cư toàn diện, hỗ trợ hai vai trò **Tổ trưởng** và **Kế toán viên**, cho phép quản lý hộ khẩu, nhân khẩu, thu phí chung cư, thống kê và báo cáo – tất cả trong một giao diện web hiện đại.

---

## 📋 Mục Lục

- [Phân quyền hệ thống](#-phân-quyền-hệ-thống)
- [Tính năng chính](#-tính-năng-chính)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Hướng dẫn cài đặt](#-hướng-dẫn-cài-đặt)
- [Cách chạy dự án](#-cách-chạy-dự-án)
- [Minh hoạ giao diện](#-minh-hoạ-giao-diện)
- [Thành viên nhóm](#-thành-viên-nhóm)

---

## 🔐 Phân Quyền Hệ Thống

Hệ thống có **2 vai trò chính** với giao diện menu và chức năng hoàn toàn riêng biệt:

| | 👨‍💼 Tổ trưởng | 💰 Kế toán viên |
|---|---|---|
| **Nhiệm vụ chính** | Quản lý cư dân, hộ khẩu, cơ sở vật chất | Quản lý thu phí, khoản thu, báo cáo tài chính |
| **Menu hiển thị** | Hộ khẩu, Nhân khẩu, Phòng, Xe, Tạm trú/vắng, Lịch sử, Thống kê NK | Khoản thu, Đợt thu phí, Thống kê thu phí |
| **Truy cập dữ liệu tài chính** | ❌ Không | ✅ Có |
| **Truy cập dữ liệu cư dân** | ✅ Có | ❌ Không |
| **Dashboard trang chủ** | Tổng quan dân số, biến động cư dân | Tỷ lệ nộp phí, doanh thu các đợt thu |
| **Tài khoản mặc định** | `totruong` / `password123` | `ketoan` / `password123` |

---

## ✨ Tính Năng Chính

### 👨‍💼 Vai trò Tổ trưởng

| Tính năng | Mô tả |
|---|---|
| **Quản lý Hộ khẩu** | Thêm, sửa, xoá, tìm kiếm hộ khẩu; gán chủ hộ; xem danh sách thành viên |
| **Quản lý Nhân khẩu** | Thêm/sửa nhân khẩu; đánh dấu chủ hộ; tách hộ; xoá khỏi hộ khẩu |
| **Quản lý Căn hộ (Phòng)** | Xem tổng quan căn hộ: tổng số, đang ở, trống, tỷ lệ lấp đầy; lọc theo tầng/trạng thái |
| **Quản lý Xe** | Đăng ký xe (ô tô, xe máy, xe đạp điện); quản lý phí gửi xe; theo dõi trạng thái |
| **Quản lý Tạm trú / Tạm vắng** | Theo dõi tình trạng cư trú tạm thời của cư dân |
| **Lịch sử thay đổi nhân khẩu** | Xem toàn bộ lịch sử biến động nhân khẩu theo thời gian |
| **Thống kê nhân khẩu** | Biểu đồ thống kê theo giới tính, độ tuổi, biến động dân số |

### 💰 Vai trò Kế toán viên

| Tính năng | Mô tả |
|---|---|
| **Trang chủ Dashboard** | Biểu đồ tỷ lệ nộp/chưa nộp phí; bảng doanh thu các đợt gần nhất |
| **Quản lý Khoản thu** | Tạo, sửa, xoá các loại phí (quản lý, điện, nước, internet, bảo vệ, v.v.) |
| **Quản lý Đợt thu phí** | Tạo đợt thu, liên kết khoản thu, theo dõi & đóng/mở trạng thái đợt |
| **Nộp phí nhanh (1 hộ)** | Thu phí nhanh cho một hộ gia đình cụ thể |
| **Thanh toán nhiều hộ** | Xử lý thanh toán hàng loạt cho nhiều hộ cùng lúc |
| **Thống kê thu phí** | Biểu đồ cột doanh thu; danh sách hộ và trạng thái; xuất báo cáo Excel |

---

## 🛠️ Công Nghệ Sử Dụng

### Frontend
| Công nghệ | Phiên bản | Vai trò |
|---|---|---|
| **React** | 19.x | Thư viện UI chính |
| **TypeScript** | 5.8 | Kiểm tra kiểu tĩnh |
| **Vite** | 6.x | Build tool & Dev server |
| **Tailwind CSS** | 4.x | Styling & responsive design |
| **React Router DOM** | 7.x | Client-side routing & phân quyền trang |
| **Chart.js + react-chartjs-2** | 4.x | Biểu đồ thống kê |
| **Lucide React** | - | Bộ icon |
| **xlsx** | - | Xuất báo cáo Excel |
| **Axios** | 1.x | HTTP client |

### Backend
| Công nghệ | Phiên bản | Vai trò |
|---|---|---|
| **Node.js** | ≥ 18.x | Runtime môi trường |
| **Express.js** | - | Web framework |
| **Sequelize** | - | ORM (Object-Relational Mapping) |
| **PostgreSQL** | 17.x | Cơ sở dữ liệu chính |
| **JWT (jsonwebtoken)** | - | Xác thực & phân quyền theo role |
| **bcrypt** | - | Mã hoá mật khẩu |
| **cors** | - | Cross-Origin Resource Sharing |

---

## 📁 Cấu Trúc Thư Mục

```
IT4082_project/
├── 01_Concept/                  # Tài liệu ý tưởng ban đầu
├── 02_Definition/               # Đặc tả yêu cầu & thiết kế hệ thống
│   ├── 01_Architecture/         # Tài liệu kiến trúc
│   ├── 02_Requirement/          # Đặc tả yêu cầu
│   └── 03_Design/               # Tài liệu thiết kế UI/UX
├── 03_Developement/             # Mã nguồn chính
│   ├── fe/                      # Frontend (React + TypeScript)
│   │   ├── src/
│   │   │   ├── pages/           # Các trang theo vai trò
│   │   │   │   ├── HomepageToTruong.tsx    # Dashboard Tổ trưởng
│   │   │   │   ├── HomepageKeToan.tsx      # Dashboard Kế toán
│   │   │   │   ├── QuanLyHoKhau.tsx        # Quản lý hộ khẩu
│   │   │   │   ├── QuanLyNhanKhau.tsx      # Quản lý nhân khẩu
│   │   │   │   ├── QuanLyPhong.tsx         # Quản lý căn hộ
│   │   │   │   ├── QuanLyXe.tsx            # Quản lý xe
│   │   │   │   ├── QuanLyTamTru.tsx        # Quản lý tạm trú/vắng
│   │   │   │   ├── QuanLyDotThuPhi.tsx     # Quản lý đợt thu phí
│   │   │   │   ├── QuanLyKhoanThu.tsx      # Quản lý khoản thu
│   │   │   │   ├── ThongKeNhanKhau.tsx     # Thống kê nhân khẩu
│   │   │   │   └── ThongKeKhoanThu.tsx     # Thống kê thu phí
│   │   │   ├── components/      # Components dùng chung (Layout, Popup...)
│   │   │   ├── services/        # API service layer (api.ts, authService.ts)
│   │   │   └── assets/          # Hình ảnh, logo
│   │   ├── vite.config.ts
│   │   └── package.json
│   ├── server/                  # Backend (Node.js + Express)
│   │   ├── controllers/         # Logic xử lý request
│   │   ├── routes/              # API endpoints (auth, hoKhau, nhanKhau, dotThu...)
│   │   ├── db/
│   │   │   ├── models/          # Sequelize models
│   │   │   └── migrations/      # Database migration scripts
│   │   ├── middlewares/         # Auth & role-based middleware
│   │   ├── seeders/             # Dữ liệu mẫu ban đầu
│   │   └── server.js            # Entry point
│   ├── package.json             # Workspace root
│   └── docker-compose.yml       # Docker configuration
├── 04_Testing/                  # Tài liệu & script kiểm thử
├── 5_Release/                   # Tài liệu phát hành
└── README.md                    # File này
```

---

## 🚀 Hướng Dẫn Cài Đặt

### Yêu cầu hệ thống
- **Node.js** ≥ 18.0.0 (khuyến nghị LTS v20 hoặc v22)
- **npm** ≥ 8.0.0
- **PostgreSQL** 14+ (đã cài đặt và đang chạy)

### Bước 1: Clone/Tải dự án
```bash
git clone <repository-url>
cd IT4082_project/03_Developement
```

### Bước 2: Cài đặt dependencies
```bash
# Cài đặt tất cả dependencies (cả frontend và backend)
npm install
cd fe && npm install && cd ..
cd server && npm install && cd ..
```

### Bước 3: Cấu hình Database
Tạo database PostgreSQL:
```sql
CREATE DATABASE department_management;
```

Tạo file `.env` trong thư mục `server/`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=department_management
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
PORT=8000
```

### Bước 4: Chạy Migration & Seed dữ liệu mẫu
```bash
cd server
# Chạy migration để tạo các bảng
npx sequelize-cli db:migrate

# Seed dữ liệu mẫu
npx sequelize-cli db:seed:all
```

> **Lưu ý:** Nếu gặp lỗi sequence, chạy lệnh sau trong psql:
> ```sql
> ALTER SEQUENCE "HoKhau_soHoKhau_seq" RESTART WITH 1;
> ALTER SEQUENCE "NhanKhau_id_seq" RESTART WITH 1;
> ```

---

## ▶️ Cách Chạy Dự Án

### 1. Chạy Backend
```bash
cd IT4082_project/03_Developement/server
node server.js
# Backend chạy tại: http://localhost:8000
```

### 2. Chạy Frontend (Production Preview – khuyến nghị)
```bash
cd IT4082_project/03_Developement/fe
npm run build    # Build project
npm run preview  # Serve bản build
# Truy cập: http://localhost:5173/KTPM_FE
```

### 3. Chạy Frontend (Development mode)
```bash
cd IT4082_project/03_Developement/fe
npm run dev
# Truy cập: http://localhost:5173/KTPM_FE
```

> ⚠️ **Lưu ý:** Nếu project nằm trong thư mục OneDrive, nên dùng `npm run build && npm run preview` thay vì `npm run dev` để tránh lỗi timeout do OneDrive sync.

### Tài khoản đăng nhập mặc định

| Vai trò | Tên đăng nhập | Mật khẩu | Giao diện sau đăng nhập |
|---|---|---|---|
| 👨‍💼 Tổ trưởng | `totruong` | `password123` | Dashboard quản lý cư dân |
| 💰 Kế toán viên | `ketoan` | `password123` | Dashboard thu phí |
| 🔧 Admin | `admin` | `admin123` | Toàn quyền |

---

## 🖼️ Minh Hoạ Giao Diện

---

### 👨‍💼 Giao Diện Tổ Trưởng

#### 🏠 Quản Lý Hộ Khẩu
Danh sách toàn bộ hộ khẩu trong chung cư. Tổ trưởng có thể tìm kiếm theo số hộ khẩu hoặc tên chủ hộ, thêm hộ khẩu mới, chỉnh sửa thông tin và gán chủ hộ.

**Tính năng:**
- Tìm kiếm theo số HK / tên chủ hộ
- Thêm hộ khẩu mới với đầy đủ thông tin địa chỉ
- Gán/thay đổi chủ hộ trực tiếp từ danh sách
- Xem danh sách thành viên từng hộ
- Xoá hộ khẩu (khi không còn nhân khẩu)

---

#### 👤 Quản Lý Nhân Khẩu
Danh sách toàn bộ nhân khẩu, hiển thị đầy đủ thông tin cá nhân, nghề nghiệp, quan hệ với chủ hộ và hộ khẩu đang thuộc về.

**Tính năng:**
- Tìm kiếm theo họ tên / CCCD
- Thêm nhân khẩu mới và liên kết vào hộ khẩu
- Đánh dấu vai trò **Chủ hộ** ngay trên danh sách
- **Tách hộ**: chuyển nhân khẩu sang hộ khẩu khác hoặc tạo hộ mới
- Xoá nhân khẩu khỏi hệ thống

---

#### 🏢 Quản Lý Căn Hộ (Phòng)
Tổng quan tình trạng toàn bộ căn hộ trong toà nhà với 4 thẻ thống kê nhanh: tổng số căn hộ, căn có người ở, căn trống và tỷ lệ lấp đầy.

**Tính năng:**
- Thống kê nhanh: Tổng căn hộ / Có người ở / Trống / Tỷ lệ lấp đầy
- Lọc danh sách theo **tầng** và **trạng thái** (đang ở / trống)
- Tìm kiếm theo số căn hộ, tên chủ hộ hoặc mã hộ khẩu
- Thêm căn hộ mới với thông tin diện tích, tầng
- Xem số thành viên và thông tin chủ hộ gắn với từng căn

---

#### 🚗 Quản Lý Xe
Danh sách toàn bộ phương tiện đã đăng ký gửi xe trong chung cư, bao gồm ô tô, xe máy, xe đạp điện.

**Tính năng:**
- Tìm kiếm theo biển số hoặc tên chủ xe
- Lọc theo **loại xe** (ô tô, xe máy, xe đạp điện) và **trạng thái**
- Thêm xe mới với thông tin biển số, loại xe, chủ xe (liên kết với hộ khẩu)
- Hiển thị **phí thuê/tháng** tự động theo loại xe
- Theo dõi trạng thái: Đang sử dụng / Ngừng sử dụng

---

#### 🔄 Quản Lý Tạm Trú / Tạm Vắng
Theo dõi và quản lý tình trạng tạm trú (người ở tạm trong hộ) và tạm vắng (cư dân đăng ký đi khỏi tạm thời).

**Tính năng:**
- Thêm đăng ký tạm trú / tạm vắng mới
- Theo dõi thời gian bắt đầu, kết thúc và lý do
- Cập nhật và xoá đăng ký

---

#### 📋 Lịch Sử Thay Đổi Nhân Khẩu
Ghi lại toàn bộ lịch sử biến động nhân khẩu trong chung cư theo dòng thời gian.

**Tính năng:**
- Xem lịch sử chuyển hộ, tách hộ, thêm/xoá nhân khẩu
- Lọc theo khoảng thời gian và loại thay đổi

---

#### 📊 Thống Kê Nhân Khẩu
Biểu đồ trực quan về tình trạng dân số trong chung cư.

**Tính năng:**
- Biểu đồ tỷ lệ **giới tính**
- Biểu đồ phân bố **độ tuổi** theo nhóm
- Biểu đồ **biến động** nhân khẩu theo tháng

---

### 💰 Giao Diện Kế Toán Viên

#### 🏠 Trang Chủ – Dashboard Kế Toán
Biểu đồ tròn tỷ lệ hộ đã nộp / chưa nộp phí trong đợt thu hiện tại và bảng doanh thu tổng hợp các đợt thu gần nhất.

**Tính năng:**
- Biểu đồ tròn tỷ lệ nộp phí theo đợt đang mở
- Bảng doanh thu: Tên khoản thu – Thời gian – Đã thu – Tỷ lệ – Trạng thái

---

#### 📋 Quản Lý Đợt Thu Phí
Tạo và quản lý các đợt thu phí theo tháng/quý. Mỗi đợt có thể liên kết nhiều khoản thu khác nhau.

**Tính năng:**
- Tạo đợt thu mới với tên, ngày tạo, hạn cuối
- Liên kết các khoản thu vào đợt
- Xem trạng thái: **Đang mở** / **Đã đóng** / **Hoàn thành**
- Đóng / Mở lại đợt thu
- Xoá đợt thu (khi chưa có thanh toán)

---

#### 💵 Quản Lý Khoản Thu
Theo dõi tình hình thu phí từng khoản trong một đợt thu, với các thao tác nộp phí nhanh hoặc hàng loạt.

**Tính năng:**
- Chọn đợt thu từ dropdown
- Xem danh sách khoản phí và tỷ lệ thu
- **Nộp nhanh (1 hộ)**: nhập thông tin và thu phí ngay
- **Thanh toán nhiều hộ**: xử lý hàng loạt

---

#### 📊 Thống Kê Thu Phí
Biểu đồ cột doanh thu theo từng loại khoản phí và danh sách tình trạng từng hộ.

**Tính năng:**
- Biểu đồ cột so sánh doanh thu các khoản phí (Phí quản lý, gửi xe, điện, nước...)
- Lọc thống kê theo khoản thu hoặc đợt thu
- Danh sách hộ gia đình: tên chủ hộ, tổng phí, đã đóng, trạng thái
- **Xuất báo cáo Excel** (`.xlsx`)

---

## 👥 Thành Viên Nhóm 19

| STT | Họ và Tên | MSSV | Vai trò |
|:---:|---|---|---|
| 1 | **Nguyễn Danh Khải** | 20235750 | Developer |
| 2 | **Đoàn Đình Khôi** | 20235758 | Developer |
| 3 | **Tạ Hoàng Việt** | 20235872 | Developer |

> 📝 **Ghi chú:** Dự án được phát triển theo phương pháp cộng tác – toàn bộ các thành viên cùng họp định kỳ, lập trình chung (team view), review code và đóng góp ý kiến tại mỗi buổi làm việc.

---

## 📎 Tài Nguyên Bổ Sung

- 📁 **Google Drive** (Video demo, báo cáo, tài liệu): [Truy cập tại đây](https://drive.google.com/drive/folders/1Kqf-oDTLLnMg28TOCnQvzmNAujL0yvUM)
- 📖 **Hướng dẫn cài đặt chi tiết**: [INSTALLATION_GUIDE.md](03_Developement/INSTALLATION_GUIDE.md)
- 🚀 **Hướng dẫn chạy nhanh**: [QUICK_START.md](03_Developement/QUICK_START.md)

---

<div align="center">
  <p>© 2025 Nhóm 19 – IT4082 | Trường Đại học Bách khoa Hà Nội</p>
</div>
