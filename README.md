# Comic System

Giải pháp ASP.NET Core + React cho hệ thống thuê truyện tranh `comicsys.com`.

## Cấu trúc thư mục

- `ComicSystem.Api/` : RESTful API dùng ASP.NET Core 8 + Entity Framework Core.
- `ComicSystem.Web/` : Frontend React (Vite + TypeScript) tương tác với API.
- `ComicSystem.sln` : Solution file để mở bằng Visual Studio / Rider / VS Code.

## Backend

### Chạy API

```bash
cd ComicSystem.Api
# cập nhật chuỗi kết nối trong appsettings.json nếu cần
# tạo database và bảng bằng EF Core migrations (chưa tạo sẵn)
dotnet build
dotnet run --project ComicSystem.Api.csproj --launch-profile https
```

### Điểm nổi bật

- `Entities/` ánh xạ các bảng Customers, ComicBooks, Rentals, RentalDetails.
- `Data/ComicSystemContext.cs` quản lý DbContext, cấu hình quan hệ, decimal.
- `Repositories/` tách truy cập dữ liệu, kèm `RentalRepository.GetReportAsync` cho báo cáo.
- `Services/` xử lý nghiệp vụ CRUD, đăng ký khách hàng, tạo phiếu thuê, cập nhật trả sách.
- `Controllers/` expose API endpoints:
  - `api/comicbooks`
  - `api/customers/register`
  - `api/rentals`
  - `api/reports/rentals`
- Swagger bật ở môi trường Development.

## Frontend

### Chuẩn bị

```
cd ComicSystem.Web
npm install   # cần kết nối internet để tải packages
npm run dev   # http://localhost:5173 (proxy /api -> https://localhost:7147)
```

### Các màn hình chính

- `/books` : Quản lý danh sách truyện (CRUD).
- `/customers/register` : Form đăng ký khách hàng mới.
- `/rentals` : Tạo phiếu thuê, thêm nhiều sách, đánh dấu đã trả.
- `/reports` : Bộ lọc ngày tạo báo cáo thuê sách.

Mọi request frontend sử dụng `src/services/apiClient.ts` (axios) và tuân theo contract DTO từ API.

## Việc cần làm thêm

- Tạo migrations và seed dữ liệu mẫu.
- Bổ sung xác thực/ủy quyền nếu cần.
- Viết tests (xUnit cho backend, vitest/react-testing-library cho frontend).
- Hoàn thiện UI, xử lý validations nâng cao, hiển thị thông báo thân thiện hơn.

