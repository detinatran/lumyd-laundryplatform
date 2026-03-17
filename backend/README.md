# Backend API

## Chay server

```powershell
cd backend
node server.js
```

Server mac dinh: `http://localhost:4000`

## Nhom API theo trang

### 1. Landing page / Noi dung cong khai

- `GET /api/content`
- `GET /api/content/home`
- `GET /api/content/about`
- `GET /api/content/services`
- `GET /api/content/contact`
- `GET /api/footer`

### 2. Lien he

- `POST /api/contact-requests`

Body:

```json
{
  "name": "Tran Linh",
  "email": "linh@example.com",
  "phone": "0947418425",
  "message": "Toi can bao gia cho khach san 120 phong"
}
```

### 3. Dang nhap / Dang ky

- `POST /api/auth/login`
- `POST /api/auth/register`

Login body:

```json
{
  "identifier": "kho.muongthanh@example.com",
  "password": "123456"
}
```

Register body:

```json
{
  "businessName": "Khach San Muong Thanh",
  "representative": "Nguyen Thi Lan",
  "phone": "02439427777",
  "email": "kho.muongthanh@example.com",
  "password": "123456",
  "role": "Quan ly kho"
}
```

### 4. Dashboard

- `GET /api/dashboard/overview`

Tra ve:
- thong ke
- thong bao
- thong tin account tom tat

### 5. Dat don moi

- `GET /api/laundries`
- `GET /api/order-catalog`
- `POST /api/orders`

Co filter:
- `GET /api/laundries?q=green`
- `GET /api/laundries?district=nam`

Tao don body:

```json
{
  "laundry": { "id": "green", "name": "Green Clean Laundry" },
  "totalItems": 40,
  "mainService": "Giat say tieu chuan",
  "pickupTime": "Hom nay, 14:00",
  "returnTime": "Ngay mai, 10:00",
  "note": "Khong dung chat tay manh",
  "items": [
    {
      "name": "Khan tam lon",
      "service": "Giat say tieu chuan",
      "declared": 20,
      "actual": 20
    }
  ]
}
```

### 6. Quan ly don hang

- `GET /api/orders`
- `GET /api/orders?status=pending`
- `GET /api/orders/:id`
- `PATCH /api/orders/:id/status`

Patch status body:

```json
{
  "status": "Da hoan thanh",
  "statusKey": "done"
}
```

### 7. Vi va thanh toan

- `GET /api/wallet/overview`
- `GET /api/wallet/transactions`
- `GET /api/wallet/chart`

### 8. Tai khoan doanh nghiep

- `GET /api/account`
- `PUT /api/account`
- `GET /api/branches`
- `POST /api/branches`
- `PUT /api/branches/:id`
- `PATCH /api/branches/:id/default`
- `DELETE /api/branches/:id`

Body cap nhat account:

```json
{
  "businessName": "Khach San Muong Thanh",
  "accountType": "Tai khoan Doanh nghiep (B2B)",
  "logoText": "MT",
  "contact": {
    "name": "Nguyen Thi Lan",
    "role": "Quan ly kho",
    "phone": "0243 942 7777",
    "email": "kho.muongthanh@example.com"
  }
}
```

Body tao/sua branch:

```json
{
  "name": "Muong Thanh Grand Ha Noi Centre",
  "address": "So 78, pho Tho Nhuom, phuong Cua Nam, quan Hoan Kiem, Ha Noi",
  "contactPerson": "Tran Van B",
  "phone": "0243 942 7777",
  "notes": "Diem nhan do chinh"
}
```

### 9. Trung tam ho tro

- `GET /api/partner-rates`
- `GET /api/partner-rates?q=giat`
- `GET /api/complaints`
- `POST /api/complaints`

Body gui khieu nai:

```json
{
  "orderId": "ord-2023-088",
  "orderCode": "#ORD-2023-088",
  "issueType": "hu_hong",
  "description": "Vo goi bi rach sau khi giao tra",
  "attachmentNames": ["rach-1.jpg"]
}
```

### 10. He thong

- `GET /api/health`

## Luu y

- Toan bo du lieu dang la `in-memory`.
- Restart server se reset du lieu.
- Chua co xac thuc JWT that.
- Chua co upload file that, hien tai chi nhan `attachmentNames`.
