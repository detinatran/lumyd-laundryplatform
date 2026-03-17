import React, { useState } from "react";
import Home from "./Home.jsx";
import Aboutus from "./Aboutus.jsx";
import Service from "./Service.jsx";
import LienHe from "./LienHe.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Dashboard from "./Dashboard.jsx";
import NewOrder from "./NewOrder.jsx";
import OrderManagement from "./OrderManagement.jsx";
import WalletPage from "./WalletPage.jsx";
import AccountPage from "./AccountPage.jsx";
import SupportCenterPage from "./SupportCenterPage.jsx";
import BrandImage from "./BrandImage.jsx";

const footerGroups = [
  {
    title: "Dịch vụ",
    items: ["Giặt sấy tiêu chuẩn", "Giặt khô cao cấp", "Xử lý vết bẩn đặc biệt", "Cho thuê đồ vải"],
  },
  {
    title: "Công ty",
    items: ["Về chúng tôi", "Bảng giá", "Đối tác xưởng giặt", "Tin tức & Blog"],
  },
  {
    title: "Liên hệ",
    items: ["0947418425", "trlinhnumber1@gmail.com", "Tầng 5, Tòa nhà Tech,", "Nam Từ Liêm, Hà Nội"],
  },
];

function BrandMark() {
  return (
    <button className="brand" type="button">
      <BrandImage className="brand__logo-image" />
    </button>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const isAuthPage = page === "login" || page === "register";
  const isDashboardPage =
    page === "dashboard" ||
    page === "newOrder" ||
    page === "orders" ||
    page === "wallet" ||
    page === "account" ||
    page === "support";
  const [orders, setOrders] = useState([
    {
      id: "ord-2023-089",
      code: "#ORD-2023-089",
      date: "14 Thg 10, 2023 · 08:30",
      status: "Cần xác nhận",
      statusKey: "pending",
      totalItems: 45,
      mainService: "Giặt & Sấy tiêu chuẩn",
      timeline: [
        {
          time: "14 Thg 10, 08:30",
          title: "Tạo đơn hàng",
          text: "Đơn hàng được tạo thành công trên hệ thống.",
          done: true,
        },
        {
          time: "14 Thg 10, 09:15",
          title: "Shipper đã lấy hàng",
          text: "Nhân viên giao nhận Nguyễn Văn A đã lấy 1 túi hàng.",
          done: true,
        },
        {
          time: "14 Thg 10, 10:30",
          title: "Đã tới xưởng & Kiểm đếm",
          text: "Xưởng đã đếm xong. Chờ xác nhận từ khách hàng.",
          done: true,
        },
        {
          time: "Đang chờ",
          title: "Đang xử lý giặt ủi",
          text: "Đơn hàng sẽ được giặt theo tiêu chuẩn đã chọn.",
          done: false,
        },
      ],
      items: [
        { name: "Khăn tắm lớn (Trắng)", service: "Giặt & Sấy", declared: 25, actual: 25 },
        { name: "Khăn mặt (Trắng)", service: "Giặt & Sấy", declared: 10, actual: 10 },
        { name: "Ga giường đôi (Cotton)", service: "Giặt, Sấy & Ủi", declared: 12, actual: 10 },
      ],
    },
    {
      id: "ord-2023-088",
      code: "#ORD-2023-088",
      date: "12 Thg 10, 2023 · 14:15",
      status: "Đang giặt",
      statusKey: "washing",
      totalItems: 120,
      mainService: "Giặt khô cao cấp",
      timeline: [
        {
          time: "12 Thg 10, 14:15",
          title: "Tạo đơn hàng",
          text: "Đơn hàng được tạo thành công trên hệ thống.",
          done: true,
        },
        {
          time: "12 Thg 10, 16:00",
          title: "Đang xử lý giặt",
          text: "Xưởng đang tiến hành làm sạch đồ vải theo yêu cầu.",
          done: true,
        },
      ],
      items: [{ name: "Rèm cửa cao cấp", service: "Giặt khô", declared: 20, actual: 20 }],
    },
    {
      id: "ord-2023-087",
      code: "#ORD-2023-087",
      date: "10 Thg 10, 2023 · 09:00",
      status: "Đã hoàn thành",
      statusKey: "done",
      totalItems: 65,
      mainService: "Giặt & Sấy tiêu chuẩn",
      timeline: [
        {
          time: "10 Thg 10, 09:00",
          title: "Hoàn tất đơn hàng",
          text: "Đơn hàng đã được giao trả thành công.",
          done: true,
        },
      ],
      items: [{ name: "Ga giường đơn", service: "Giặt & Sấy", declared: 30, actual: 30 }],
    },
  ]);

  const handleCreateOrder = (payload) => {
    const nextNumber = 90 + orders.length;
    const code = `#ORD-2023-${String(nextNumber).padStart(3, "0")}`;
    const newOrder = {
      id: code.toLowerCase().replace("#", ""),
      code,
      date: "Hôm nay · 14:00",
      status: "Cần xác nhận",
      statusKey: "pending",
      totalItems: payload.totalItems,
      totalWeight: payload.totalWeight ?? payload.totalItems,
      mainService: payload.mainService,
      scheduleType: payload.scheduleType || "one-time",
      recurrence: payload.recurrence || null,
      trackingStage: payload.trackingStage || "confirmed",
      note: payload.note,
      timeline: [
        {
          time: "Hôm nay, 14:00",
          title: "Tạo đơn hàng",
          text: `Đơn hàng đã được tạo với ${payload.totalItems} món và đang chờ xưởng xác nhận.`,
          done: true,
        },
        {
          time: payload.pickupTime,
          title: "Shipper sẽ lấy hàng",
          text: `Tiệm ${payload.laundry.name} sẽ đến lấy hàng theo lịch đã đặt.`,
          done: false,
        },
      ],
      items: payload.items,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setPage("orders");
  };

  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        :root {
          --navy-900: #0d1f35;
          --navy-700: #1a3a5c;
          --navy-500: #2e5f8a;
          --navy-300: #6b9ec4;
          --navy-100: #d6e4f0;
          --sky-500: #0ea5e9;
          --sky-300: #7dd3fc;
          --teal-600: #0d9488;
          --teal-100: #ccfbf1;
          --white: #ffffff;
          --green: var(--navy-700);
          --green-deep: var(--navy-900);
          --green-soft: #edf5fb;
          --green-pale: #f7fbfe;
          --text: var(--navy-900);
          --muted: #5e7791;
          --line: var(--navy-100);
          --footer: var(--navy-900);
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: "Manrope", sans-serif;
          color: var(--text);
          background:
            radial-gradient(circle at top left, rgba(14, 165, 233, 0.1), transparent 24%),
            linear-gradient(180deg, #ffffff 0%, #f7fbfe 100%);
        }

        button,
        a {
          color: inherit;
          font: inherit;
        }

        a {
          text-decoration: none;
        }

        button {
          border: 0;
          background: none;
          cursor: pointer;
        }

        .app-shell {
          min-height: 100vh;
        }

        .app-shell--login {
          background: #fff;
        }

        .container {
          width: min(1160px, calc(100% - 48px));
          margin: 0 auto;
        }

        .site-header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(214, 228, 240, 0.9);
        }

        .site-header__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 72px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          padding: 0;
          line-height: 0;
        }

        .brand__logo-image {
          display: block;
          width: auto;
          height: 48px;
          border-radius: 14px;
          box-shadow: 0 16px 34px rgba(13, 31, 53, 0.18);
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .nav__link {
          padding: 6px 0;
          color: #5e7791;
          font-weight: 600;
          transition: color 180ms ease;
        }

        .nav__link.is-active,
        .nav__link:hover {
          color: var(--green);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 160px;
          padding: 14px 24px;
          border-radius: 10px;
          border: 1px solid transparent;
          font-weight: 700;
          transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
        }

        .btn:hover {
          transform: translateY(-1px);
        }

        .btn--primary {
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
          box-shadow: 0 16px 30px rgba(26, 58, 92, 0.28);
        }

        .btn--outline {
          background: #fff;
          color: var(--green);
          border-color: var(--green);
        }

        .btn--ghost {
          background: transparent;
          color: var(--green);
          border-color: rgba(46, 95, 138, 0.22);
        }

        .btn--light {
          background: #fff;
          color: var(--green);
          box-shadow: 0 18px 30px rgba(13, 31, 53, 0.12);
        }

        .page {
          min-height: calc(100vh - 72px);
        }

        .hero,
        .service-hero,
        .contact-hero {
          padding: 72px 0 88px;
        }

        .about-hero {
          padding: 74px 0 58px;
          background: linear-gradient(180deg, #f8fcf8 0%, #fdfefd 100%);
        }

        .service-hero {
          background: linear-gradient(180deg, #f6fbf7 0%, #f1f8f2 100%);
        }

        .contact-hero {
          background: linear-gradient(180deg, #f6fbf7 0%, #eef7f0 100%);
        }

        .hero__grid,
        .story-grid,
        .service-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 48px;
          align-items: center;
        }

        .section {
          padding: 92px 0;
        }

        .section--tint {
          background: linear-gradient(180deg, #f8fcf8 0%, #f4fbf5 100%);
        }

        .section-kicker {
          margin: 0 0 18px;
          color: var(--green);
          font-size: 15px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }

        h1,
        h2,
        h3 {
          margin: 0;
          color: var(--green-deep);
          letter-spacing: -0.04em;
        }

        h1 {
          font-size: clamp(42px, 5vw, 70px);
          line-height: 0.98;
        }

        h2 {
          font-size: clamp(34px, 4.4vw, 58px);
          line-height: 1.05;
        }

        h3 {
          font-size: 22px;
          line-height: 1.3;
        }

        p {
          margin: 0;
          color: var(--muted);
          line-height: 1.75;
        }

        .hero__content,
        .story-copy,
        .service-row__content {
          display: grid;
          gap: 24px;
        }

        .hero__text,
        .section-heading p,
        .cta-block p,
        .service-cta p {
          font-size: 18px;
        }

        .hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .hero-card,
        .about-photo {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          background: linear-gradient(180deg, #fbfdfb 0%, #e8f0e9 100%);
          box-shadow: 0 32px 70px rgba(23, 55, 47, 0.11);
        }

        .about-photo__image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .hero-card--home {
          min-height: 440px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(237, 245, 251, 0.94)),
            linear-gradient(135deg, #edf5fb, #d6e4f0);
        }

        .hero-card__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-card__glow {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(21, 46, 33, 0.18)),
            radial-gradient(circle at top right, rgba(255, 255, 255, 0.42), transparent 34%);
        }

        .section-heading {
          max-width: 760px;
          margin: 0 auto 56px;
          text-align: center;
          display: grid;
          gap: 18px;
        }

        .section-heading--wide {
          max-width: 860px;
          margin-bottom: 42px;
        }

        .feature-grid,
        .value-grid,
        .stats-grid,
        .process-grid {
          display: grid;
          gap: 28px;
        }

        .feature-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .feature-card,
        .value-card {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 22px;
          padding: 30px;
          box-shadow: 0 16px 32px rgba(23, 55, 47, 0.05);
        }

        .feature-card {
          display: grid;
          gap: 14px;
        }

        .about-photo--factory {
          min-height: 520px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.28), rgba(217, 229, 218, 0.32)),
            linear-gradient(135deg, #bcc8bf 0%, #eef2ef 34%, #cad7cb 100%);
        }

        .photo-ceiling {
          position: absolute;
          inset: 0 auto auto 0;
          width: 100%;
          height: 140px;
          background:
            repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.85) 0 120px, rgba(176, 188, 180, 0.35) 120px 128px),
            linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(232, 239, 233, 0.45));
        }

        .photo-row {
          position: absolute;
          left: 36px;
          right: 36px;
          height: 86px;
          border-radius: 18px;
          background:
            repeating-linear-gradient(90deg, #78847d 0 52px, #b8c1bb 52px 108px),
            linear-gradient(180deg, #a7b2ac, #8c9992);
          box-shadow: 0 14px 30px rgba(42, 63, 48, 0.14);
        }

        .photo-row--back {
          top: 188px;
        }

        .photo-row--front {
          top: 284px;
          left: 76px;
          right: 120px;
        }

        .photo-table {
          position: absolute;
          bottom: 44px;
          width: 220px;
          height: 94px;
          border-radius: 18px;
          background: linear-gradient(180deg, #2f8c51, #266d3f);
        }

        .photo-table--left {
          right: 140px;
        }

        .photo-table--right {
          right: 360px;
          width: 180px;
          bottom: 96px;
        }

        .about-photo--people {
          min-height: 382px;
          background:
            linear-gradient(180deg, rgba(60, 36, 18, 0.22), rgba(255, 223, 174, 0.28)),
            linear-gradient(135deg, #7b5b45, #e9cfb1 42%, #6d4d3d 100%);
        }

        .people-shelf {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 116px;
          background:
            repeating-linear-gradient(180deg, rgba(116, 77, 48, 0.92) 0 62px, rgba(237, 219, 196, 0.75) 62px 88px);
        }

        .people-shelf--left {
          left: 0;
        }

        .people-shelf--right {
          right: 0;
        }

        .people-window {
          position: absolute;
          top: 36px;
          left: 180px;
          right: 180px;
          height: 182px;
          background: linear-gradient(180deg, rgba(255, 241, 220, 0.95), rgba(244, 190, 121, 0.55));
          border: 8px solid rgba(123, 86, 60, 0.55);
        }

        .person {
          position: absolute;
          bottom: 22px;
          width: 96px;
          height: 186px;
          border-radius: 40px 40px 24px 24px;
          background: linear-gradient(180deg, #1d2932 0 34%, #f0f1f2 34% 100%);
        }

        .person::before {
          content: "";
          position: absolute;
          top: -34px;
          left: 50%;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          background: #e7c4ac;
          transform: translateX(-50%);
        }

        .person--left {
          left: 210px;
        }

        .person--right {
          right: 210px;
          background: linear-gradient(180deg, #30353b 0 34%, #ffffff 34% 100%);
        }

        .linen-cloth {
          position: absolute;
          left: 50%;
          bottom: 78px;
          width: 190px;
          height: 122px;
          border-radius: 0 0 34px 34px;
          background: linear-gradient(180deg, #fffefc, #ebe7e1);
          transform: translateX(-50%);
          box-shadow: 0 18px 24px rgba(67, 44, 29, 0.12);
        }

        .value-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .value-card {
          text-align: center;
          padding: 28px 22px 24px;
        }

        .value-card__icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 22px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #f1f6f1;
          color: var(--green);
          font-size: 26px;
          font-weight: 700;
        }

        .value-card h3 {
          margin-bottom: 14px;
          font-size: 20px;
        }

        .stats-band {
          padding: 54px 0;
          background: var(--green);
        }

        .stats-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }

        .stat-card {
          text-align: center;
          color: #fff;
        }

        .stat-card strong {
          display: block;
          margin-bottom: 14px;
          font-size: clamp(38px, 4vw, 54px);
          line-height: 1;
          letter-spacing: -0.05em;
        }

        .stat-card span {
          font-size: 16px;
          opacity: 0.92;
        }

        .service-stack {
          display: grid;
          gap: 86px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 40px;
          align-items: start;
        }

        .contact-panel {
          min-height: 624px;
          padding: 42px;
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 24px 50px rgba(23, 55, 47, 0.08);
        }

        .contact-panel--form {
          display: grid;
          gap: 28px;
        }

        .contact-card {
          display: grid;
          grid-template-columns: 52px 1fr;
          gap: 18px;
          align-items: start;
        }

        .contact-card + .contact-card {
          margin-top: 44px;
        }

        .contact-card__icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #f2f5f1;
        }

        .contact-card__icon svg {
          width: 22px;
          fill: var(--green);
        }

        .contact-card__content {
          display: grid;
          gap: 10px;
        }

        .contact-card__content h3 {
          font-size: 20px;
        }

        .contact-form {
          display: grid;
          gap: 22px;
        }

        .field {
          display: grid;
          gap: 10px;
        }

        .field span {
          font-size: 16px;
          font-weight: 700;
          color: var(--text);
        }

        .field input,
        .field textarea {
          width: 100%;
          border: 1px solid #dbe5dc;
          border-radius: 8px;
          padding: 14px 16px;
          font: inherit;
          color: var(--text);
          background: #f9fbf9;
          outline: none;
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }

        .field textarea {
          resize: vertical;
          min-height: 112px;
        }

        .field input:focus,
        .field textarea:focus {
          border-color: var(--green);
          box-shadow: 0 0 0 3px rgba(79, 170, 87, 0.12);
        }

        .contact-form__submit {
          width: 100%;
        }

        .login-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1.22fr;
          background: #fff;
        }

        .login-showcase {
          position: relative;
          padding: 44px 40px;
          display: grid;
          align-content: space-between;
          min-height: 100vh;
          background:
            linear-gradient(180deg, rgba(13, 31, 53, 0.76), rgba(26, 58, 92, 0.84)),
            linear-gradient(135deg, #0d1f35, #2e5f8a);
          overflow: hidden;
        }

        .brand--light {
          position: relative;
          z-index: 2;
          color: #fff;
        }

        .login-showcase__art {
          position: absolute;
          inset: 0;
        }

        .login-showcase__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(3px);
          transform: scale(1.04);
        }

        .login-showcase__image-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(13, 31, 53, 0.46)),
            radial-gradient(circle at top left, rgba(125, 211, 252, 0.2), transparent 34%);
          backdrop-filter: blur(1px);
        }

        .login-showcase__copy {
          position: relative;
          z-index: 2;
          max-width: 400px;
          color: #fff;
        }

        .login-showcase__copy h2 {
          margin-bottom: 18px;
          color: #fff;
          font-size: clamp(42px, 4vw, 58px);
        }

        .login-showcase__copy p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 18px;
        }

        .login-panel {
          min-height: 100vh;
          padding: 32px 56px 48px;
          display: grid;
          align-content: start;
          background: #fff;
        }

        .login-panel__topnav {
          display: flex;
          justify-content: flex-end;
          gap: 34px;
          margin-bottom: 72px;
        }

        .login-panel__topnav button {
          color: #5e7791;
          font-weight: 600;
        }

        .login-panel__topnav button:first-child {
          color: var(--green);
        }

        .login-card {
          width: min(100%, 420px);
          margin: 0 auto;
          display: grid;
          gap: 30px;
          padding-top: 26px;
        }

        .login-card--register {
          width: min(100%, 460px);
        }

        .login-card__heading {
          display: grid;
          gap: 8px;
        }

        .login-card__heading h1 {
          font-size: 56px;
        }

        .login-form {
          display: grid;
          gap: 20px;
        }

        .login-password {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: #fff;
        }

        .login-password input {
          border: 0;
          background: transparent;
          box-shadow: none;
        }

        .login-password button {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          color: #6b9ec4;
        }

        .login-password svg {
          width: 20px;
          fill: currentColor;
        }

        .login-form__meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .remember {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--muted);
        }

        .login-link,
        .login-register button {
          color: var(--green);
          font-weight: 700;
        }

        .login-submit {
          width: 100%;
        }

        .login-register {
          padding-top: 72px;
          text-align: center;
        }

        .login-register--compact {
          padding-top: 0;
        }

        .register-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .remember--terms {
          align-items: start;
          line-height: 1.6;
        }

        .remember--terms button {
          color: var(--green);
          font-weight: 700;
        }

        .dashboard {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 228px 1fr;
          background: #f3f8fc;
        }

        .dashboard-sidebar {
          display: grid;
          grid-template-rows: auto 1fr auto;
          background: linear-gradient(180deg, #edf5fb, #e4eef8);
          border-right: 1px solid #d6e4f0;
        }

        .dashboard-sidebar__brand {
          padding: 24px 16px;
          border-bottom: 1px solid #d6e4f0;
        }

        .dashboard-brand {
          display: inline-flex;
          align-items: center;
          line-height: 0;
        }

        .dashboard-brand__logo-image {
          display: block;
          width: auto;
          height: 38px;
          border-radius: 12px;
          box-shadow: 0 12px 24px rgba(13, 31, 53, 0.12);
        }

        .dashboard-menu {
          padding: 18px 8px;
          display: grid;
          align-content: start;
          gap: 6px;
        }

        .dashboard-menu__item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 8px;
          color: var(--text);
          text-align: left;
        }

        .dashboard-menu__item.is-active {
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
        }

        .dashboard-menu__icon {
          width: 18px;
          height: 18px;
          display: grid;
          place-items: center;
        }

        .dashboard-menu__icon svg {
          width: 18px;
          fill: currentColor;
        }

        .dashboard-account {
          padding: 22px 16px;
          border-top: 1px solid #d6e4f0;
          display: grid;
          gap: 4px;
          color: var(--text);
        }

        .dashboard-account span {
          color: var(--muted);
          font-size: 14px;
        }

        .dashboard-account button {
          margin-top: 10px;
          color: var(--green);
          font-weight: 700;
          text-align: left;
        }

        .dashboard-main {
          display: grid;
          grid-template-rows: auto 1fr;
        }

        .dashboard-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px 32px;
          background: #fff;
          border-bottom: 1px solid #e3ece5;
        }

        .dashboard-topbar h1 {
          font-size: 20px;
          letter-spacing: -0.03em;
        }

        .dashboard-bell {
          position: relative;
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #fff;
          border: 1px solid #e3ece5;
          color: var(--text);
        }

        .dashboard-bell svg {
          width: 20px;
          fill: currentColor;
        }

        .dashboard-bell span {
          position: absolute;
          top: -4px;
          right: -2px;
          width: 18px;
          height: 18px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #dc4c45;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
        }

        .dashboard-content {
          padding: 36px 34px 48px;
          display: grid;
          gap: 28px;
        }

        .dashboard-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 28px 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
          box-shadow: 0 18px 36px rgba(79, 170, 87, 0.18);
        }

        .dashboard-hero h2,
        .dashboard-hero p {
          color: #fff;
        }

        .dashboard-hero h2 {
          margin-bottom: 10px;
          font-size: 28px;
        }

        .dashboard-hero p {
          max-width: 640px;
          opacity: 0.95;
        }

        .dashboard-hero__cta {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 16px 28px;
          border-radius: 8px;
          background: #fff;
          color: var(--green);
          font-weight: 700;
          border: 1px solid rgba(46, 95, 138, 0.14);
          box-shadow: 0 12px 24px rgba(13, 31, 53, 0.08);
        }

        .dashboard-hero__cta svg {
          width: 18px;
          fill: currentColor;
        }

        .dashboard-section {
          display: grid;
          gap: 16px;
        }

        .dashboard-section h3 {
          font-size: 18px;
          letter-spacing: -0.02em;
        }

        .dashboard-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .dashboard-stat {
          min-height: 138px;
          padding: 28px 22px;
          border-radius: 10px;
          background: #fff;
          border: 1px solid #d9e7f2;
          display: grid;
          align-content: space-between;
        }

        .dashboard-stat p {
          font-size: 15px;
        }

        .dashboard-stat strong {
          font-size: 30px;
          color: var(--green-deep);
        }

        .dashboard-stat--amber {
          border-color: #7dd3fc;
        }

        .dashboard-alerts {
          display: grid;
          gap: 14px;
          padding: 20px 22px;
          border-radius: 10px;
          background: #fff;
          border: 1px solid #d9e7f2;
        }

        .dashboard-alert {
          display: grid;
          grid-template-columns: 28px 1fr;
          gap: 16px;
          padding: 18px 16px;
          border-radius: 10px;
        }

        .dashboard-alert--danger {
          background: #eef6ff;
          border: 1px solid #cfe4fb;
        }

        .dashboard-alert__icon {
          width: 28px;
          height: 28px;
          display: grid;
          place-items: center;
          border-radius: 50%;
        }

        .dashboard-alert--danger .dashboard-alert__icon {
          background: #dcecff;
          color: #2e5f8a;
        }

        .dashboard-alert--info .dashboard-alert__icon {
          background: #dff5ff;
          color: #0ea5e9;
        }

        .dashboard-alert--success .dashboard-alert__icon {
          background: #dff8f4;
          color: #0d9488;
        }

        .dashboard-alert__icon svg {
          width: 16px;
          fill: currentColor;
        }

        .dashboard-alert__body {
          display: grid;
          gap: 8px;
        }

        .dashboard-alert__head {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          color: var(--green-deep);
        }

        .dashboard-alert__head span {
          color: var(--muted);
          font-size: 14px;
        }

        .dashboard-alert__action {
          width: fit-content;
          margin-top: 4px;
          padding: 10px 14px;
          border: 1px solid #e3ece5;
          border-radius: 6px;
          background: #fff;
          color: var(--text);
          font-weight: 600;
        }

        .order-layout {
          display: grid;
          grid-template-columns: minmax(0, 2fr) 330px;
          gap: 28px;
          align-items: start;
        }

        .order-main {
          display: grid;
          gap: 24px;
        }

        .order-card,
        .order-summary {
          background: #fff;
          border: 1px solid #dfe9e1;
          border-radius: 12px;
          padding: 22px 24px;
        }

        .order-card__header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 16px;
          margin-bottom: 18px;
          border-bottom: 1px solid #e7eee8;
        }

        .order-card__badge {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          border-radius: 8px;
          background: #edf8ff;
        }

        .order-search,
        .order-items,
        .addon-list {
          display: grid;
          gap: 18px;
        }

        .order-filters {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .field select {
          width: 100%;
          border: 1px solid #dbe5dc;
          border-radius: 8px;
          padding: 14px 16px;
          font: inherit;
          color: var(--text);
          background: #fff;
          outline: none;
        }

        .laundry-list {
          display: grid;
          gap: 12px;
        }

        .laundry-option {
          width: 100%;
          padding: 16px;
          border: 1px solid #dde7de;
          border-radius: 10px;
          text-align: left;
          background: #fff;
        }

        .laundry-option.is-selected {
          border-color: var(--green);
          background: #f2faf3;
        }

        .laundry-option__head {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 10px;
        }

        .laundry-option__head strong,
        .laundry-option__price strong,
        .order-item strong,
        .service-choice strong,
        .addon-item strong {
          color: var(--green-deep);
        }

        .laundry-option__head span,
        .laundry-option__price span,
        .order-item p,
        .service-choice p,
        .addon-item p {
          display: block;
          color: var(--muted);
          font-size: 14px;
          margin-top: 4px;
        }

        .laundry-option__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .laundry-option__tags span {
          padding: 8px 12px;
          border-radius: 999px;
          background: #f3f6f4;
          color: #5f7369;
          font-size: 13px;
        }

        .order-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 18px;
          border: 1px solid #e4ebe5;
          border-radius: 10px;
        }

        .qty-control {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 6px;
          border: 1px solid #e1e8e2;
          border-radius: 10px;
        }

        .qty-control button {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #fff;
          border: 1px solid #e1e8e2;
          font-size: 20px;
          line-height: 1;
        }

        .qty-control span {
          min-width: 28px;
          text-align: center;
          font-weight: 700;
          color: var(--green-deep);
        }

        .service-choice-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 16px;
        }

        .service-choice,
        .addon-item {
          padding: 16px;
          border: 1px solid #dde7de;
          border-radius: 10px;
          text-align: left;
          background: #fff;
        }

        .service-choice.is-selected,
        .addon-item.is-selected {
          border-color: var(--green);
          background: #f1faf3;
        }

        .addon-item {
          display: grid;
          grid-template-columns: 28px 1fr;
          gap: 14px;
          align-items: start;
        }

        .addon-item__check {
          width: 20px;
          height: 20px;
          display: grid;
          place-items: center;
          border-radius: 6px;
          background: #edf2ee;
          color: transparent;
          font-size: 12px;
          font-weight: 700;
        }

        .addon-item.is-selected .addon-item__check {
          background: var(--green);
          color: #fff;
        }

        .order-note {
          width: 100%;
          min-height: 120px;
          padding: 16px;
          border: 1px solid #dbe5dc;
          border-radius: 8px;
          font: inherit;
          color: var(--text);
          resize: vertical;
        }

        .order-summary {
          position: sticky;
          top: 96px;
          display: grid;
          gap: 18px;
        }

        .order-summary__rows {
          display: grid;
          gap: 0;
        }

        .order-summary__rows div {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 0;
          border-top: 1px solid #e7eee8;
        }

        .order-summary__rows div:first-child {
          border-top: 0;
          padding-top: 4px;
        }

        .order-summary__rows span {
          color: var(--muted);
        }

        .order-summary__rows strong {
          max-width: 150px;
          text-align: right;
          color: var(--green-deep);
        }

        .order-summary__submit {
          width: 100%;
          padding: 16px 20px;
          border-radius: 8px;
          background: var(--green);
          color: #fff;
          font-weight: 700;
        }

        .orders-page {
          display: grid;
          gap: 24px;
        }

        .orders-page__header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
        }

        .orders-page__header h2 {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .orders-create-btn {
          padding: 14px 20px;
          border-radius: 8px;
          background: var(--green);
          color: #fff;
          font-weight: 700;
        }

        .orders-filters {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 320px));
          gap: 18px;
          padding: 18px 20px;
          border: 1px solid #dfe9e1;
          border-radius: 12px;
          background: #fff;
        }

        .orders-layout {
          display: grid;
          grid-template-columns: 380px minmax(0, 1fr);
          gap: 24px;
          align-items: start;
        }

        .orders-list {
          display: grid;
          gap: 16px;
        }

        .order-list-card {
          padding: 18px 20px;
          border-radius: 12px;
          border: 1px solid #dfe9e1;
          background: #fff;
          text-align: left;
        }

        .order-list-card.is-selected {
          border-color: var(--green);
          background: #f2fbf4;
        }

        .order-list-card__head {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }

        .order-list-card strong,
        .order-detail h3,
        .order-progress h4,
        .order-items-table h4 {
          color: var(--green-deep);
        }

        .order-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
        }

        .order-status--pending {
          background: #fff2d9;
          color: #be7b14;
        }

        .order-status--washing {
          background: #dfecff;
          color: #3577d1;
        }

        .order-status--transit {
          background: #e8f1ff;
          color: #2e5f8a;
        }

        .order-status--delivery {
          background: #edf8ff;
          color: #1a3a5c;
        }

        .order-status--done {
          background: #dff8f4;
          color: #0d9488;
        }

        .order-detail {
          padding: 22px 24px;
          border: 1px solid #dfe9e1;
          border-radius: 12px;
          background: #fff;
          display: grid;
          gap: 26px;
        }

        .order-detail__head {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: start;
          padding-bottom: 16px;
          border-bottom: 1px solid #e7eee8;
        }

        .order-detail__actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .order-download,
        .order-outline-btn {
          padding: 12px 16px;
          border-radius: 8px;
          border: 1px solid #dfe9e1;
          background: #fff;
          color: var(--text);
          font-weight: 600;
        }

        .order-warning {
          padding: 22px;
          border-radius: 12px;
          border: 1px solid #f0d17b;
          background: #fff9ea;
          display: grid;
          gap: 12px;
        }

        .order-warning strong {
          color: #ad6513;
          font-size: 18px;
        }

        .order-warning__actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 8px;
        }

        .order-progress,
        .order-items-table {
          display: grid;
          gap: 16px;
        }

        .order-timeline {
          display: grid;
          gap: 18px;
        }

        .timeline-item {
          display: grid;
          grid-template-columns: 14px 1fr;
          gap: 12px;
        }

        .timeline-item__dot {
          width: 14px;
          height: 14px;
          margin-top: 6px;
          border-radius: 50%;
          border: 2px solid #d9e3db;
          background: #fff;
        }

        .timeline-item.is-done .timeline-item__dot {
          border-color: var(--green);
          background: #d9f1dd;
        }

        .timeline-item span {
          display: block;
          color: var(--muted);
          font-size: 14px;
          margin-bottom: 4px;
        }

        .timeline-item strong {
          display: block;
          margin-bottom: 4px;
          color: var(--green-deep);
        }

        .order-table {
          border: 1px solid #e3ece5;
          border-radius: 10px;
          overflow: hidden;
        }

        .order-table__head,
        .order-table__row {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr 0.8fr;
          gap: 14px;
          padding: 14px 16px;
          align-items: center;
        }

        .order-table__head {
          background: #eaf5ea;
          font-weight: 700;
          color: #607267;
        }

        .order-table__row {
          border-top: 1px solid #edf2ee;
          color: var(--text);
        }

        .order-table__row strong {
          color: var(--green-deep);
        }

        .order-empty {
          padding: 30px;
          border: 1px dashed #dfe9e1;
          border-radius: 12px;
          text-align: center;
          color: var(--muted);
        }

        .wallet-page {
          display: grid;
          gap: 24px;
        }

        .wallet-page__header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
        }

        .wallet-page__header h2 {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .wallet-report-btn {
          padding: 14px 20px;
          border-radius: 8px;
          border: 1px solid #dce7dd;
          background: #fff;
          font-weight: 600;
        }

        .wallet-top {
          display: grid;
          grid-template-columns: 354px 1fr;
          gap: 24px;
        }

        .wallet-balance-card,
        .wallet-chart-card,
        .wallet-transactions {
          padding: 24px;
          border-radius: 12px;
          border: 1px solid #dfe9e1;
          background: #fff;
        }

        .wallet-balance-card {
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
          display: grid;
          gap: 18px;
        }

        .wallet-balance-card span,
        .wallet-balance-card p,
        .wallet-balance-card strong,
        .wallet-balance-card b {
          color: #fff;
        }

        .wallet-balance-card strong {
          font-size: 38px;
          line-height: 1.05;
        }

        .wallet-balance-card__actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin-top: 18px;
        }

        .wallet-balance-card__actions button {
          padding: 14px 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          font-weight: 600;
        }

        .wallet-chart-card {
          display: grid;
          gap: 18px;
        }

        .wallet-chart-card__head,
        .wallet-chart-card__foot {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
        }

        .wallet-chart-card__head button {
          padding: 10px 16px;
          border-radius: 8px;
          border: 1px solid #dce7dd;
          background: #f7faf7;
        }

        .wallet-chart {
          min-height: 220px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: end;
          gap: 34px;
          padding: 0 24px;
        }

        .wallet-chart__item {
          display: grid;
          justify-items: center;
          gap: 10px;
        }

        .wallet-chart__bar {
          width: 40px;
          border-radius: 6px 6px 0 0;
          background: #e3f1e5;
        }

        .wallet-chart__bar.is-active {
          background: var(--green);
        }

        .wallet-transactions {
          display: grid;
          gap: 18px;
        }

        .wallet-table {
          border: 1px solid #e3ece5;
          border-radius: 10px;
          overflow: hidden;
        }

        .wallet-table__head,
        .wallet-table__row {
          display: grid;
          grid-template-columns: 1.6fr 1fr 0.9fr 0.9fr 0.8fr;
          gap: 16px;
          align-items: center;
          padding: 16px 18px;
        }

        .wallet-table__head {
          background: #f7faf7;
          color: #677a70;
          font-weight: 700;
        }

        .wallet-table__row {
          border-top: 1px solid #eef3ef;
        }

        .wallet-table__row p {
          margin-top: 4px;
          font-size: 14px;
        }

        .wallet-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
        }

        .wallet-pill--done {
          background: #dff8f4;
          color: #0d9488;
        }

        .wallet-pill--processing {
          background: #edf0f2;
          color: #66757f;
        }

        .wallet-pill--pending {
          background: #fff2d9;
          color: #be7b14;
        }

        .account-page {
          display: grid;
          gap: 24px;
        }

        .account-page__header,
        .account-locations__header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
        }

        .account-page__header h2 {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .account-save-btn,
        .account-add-btn,
        .account-cancel-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border-radius: 10px;
          font-weight: 700;
        }

        .account-save-btn {
          background: var(--green);
          color: #fff;
          box-shadow: 0 16px 30px rgba(79, 170, 87, 0.18);
        }

        .account-save-btn svg,
        .account-add-btn svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .account-add-btn {
          background: #edf8ff;
          color: #1a3a5c;
        }

        .account-cancel-btn {
          width: fit-content;
          padding: 0;
          color: #718178;
        }

        .account-card {
          padding: 32px;
          border-radius: 16px;
          border: 1px solid #dfe9e1;
          background: #fff;
          box-shadow: 0 18px 42px rgba(23, 55, 47, 0.05);
          display: grid;
          gap: 28px;
        }

        .account-overview {
          grid-template-columns: 120px 1fr;
          align-items: center;
        }

        .account-overview__logo {
          position: relative;
          width: 120px;
          height: 120px;
          border-radius: 24px;
          border: 2px solid #d6e4f0;
          background: linear-gradient(180deg, #ffffff, #edf5fb);
          display: grid;
          place-items: center;
          overflow: hidden;
        }

        .account-overview__logo-image {
          width: calc(100% - 20px);
          height: auto;
          border-radius: 16px;
        }

        .account-overview__logo button {
          position: absolute;
          right: -4px;
          bottom: -4px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          display: grid;
          place-items: center;
          box-shadow: 0 12px 22px rgba(26, 58, 92, 0.28);
        }

        .account-overview__logo button svg {
          width: 16px;
          height: 16px;
          fill: #fff;
        }

        .account-overview__text {
          display: grid;
          gap: 8px;
        }

        .account-overview__text h3 {
          font-size: 28px;
        }

        .account-overview__text p {
          font-size: 18px;
        }

        .account-overview__text span {
          color: #63746b;
          font-weight: 600;
        }

        .account-section__title {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .account-section__icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #edf8ff;
          display: grid;
          place-items: center;
          color: #1a3a5c;
        }

        .account-section__icon svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .account-section__title h3 {
          font-size: 20px;
          margin-bottom: 6px;
        }

        .account-grid,
        .account-branch-form,
        .account-branch-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 26px;
        }

        .account-field {
          display: grid;
          gap: 10px;
          color: var(--green-deep);
          font-weight: 700;
        }

        .account-field span {
          font-size: 15px;
        }

        .account-field input,
        .account-field textarea {
          width: 100%;
          padding: 15px 18px;
          border-radius: 10px;
          border: 1px solid #dbe5dd;
          background: #fff;
          font: inherit;
          color: var(--text);
        }

        .account-field textarea {
          resize: vertical;
          min-height: 96px;
        }

        .account-field--full {
          grid-column: 1 / -1;
        }

        .account-branch-card {
          padding: 24px;
          border-radius: 14px;
          border: 1px solid #e2ebe4;
          background: linear-gradient(180deg, #fff 0%, #fbfdfb 100%);
          display: grid;
          gap: 18px;
        }

        .account-branch-card__head,
        .account-branch-card__actions,
        .account-branch-card__title {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: flex-start;
        }

        .account-branch-card__badge {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #eaf4fb;
          color: var(--green);
          display: grid;
          place-items: center;
          flex: 0 0 48px;
        }

        .account-branch-card__badge svg {
          width: 22px;
          height: 22px;
          fill: currentColor;
        }

        .account-branch-card__title h4 {
          margin: 0 0 8px;
          font-size: 18px;
          color: var(--green-deep);
        }

        .account-default-pill {
          display: inline-flex;
          align-items: center;
          padding: 6px 12px;
          border-radius: 999px;
          background: #dcf3de;
          color: #3e9851;
          font-size: 13px;
          font-weight: 700;
        }

        .account-branch-card__actions button {
          min-width: 42px;
          min-height: 42px;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid #e2ebe4;
          background: #fff;
          color: #697b72;
          font-weight: 700;
        }

        .account-branch-card__actions button svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .account-branch-card__body {
          display: grid;
          gap: 14px;
        }

        .account-branch-card__body p {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          color: #30483f;
        }

        .account-branch-card__body svg {
          width: 18px;
          height: 18px;
          fill: #6c7e75;
          flex: 0 0 18px;
          margin-top: 5px;
        }

        .account-branch-card__note {
          padding-top: 18px;
          border-top: 1px solid #edf2ee;
          color: #667871;
        }

        .account-status {
          padding: 14px 18px;
          border-radius: 10px;
          background: #edf8ff;
          color: #1a3a5c;
          font-weight: 700;
        }

        .support-page {
          display: grid;
          gap: 24px;
        }

        .support-page__header h2 {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .support-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          align-items: start;
        }

        .support-card {
          padding: 32px;
          border-radius: 16px;
          border: 1px solid #dfe9e1;
          background: #fff;
          box-shadow: 0 18px 42px rgba(23, 55, 47, 0.05);
          display: grid;
          gap: 24px;
        }

        .support-section__title {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .support-section__title h3 {
          font-size: 20px;
          margin-bottom: 6px;
        }

        .support-section__icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          flex: 0 0 36px;
        }

        .support-section__icon svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .support-section__icon--warning {
          background: #fff3e3;
          color: #d3912b;
        }

        .support-section__icon--search {
          background: #edf8ff;
          color: var(--green);
        }

        .support-field {
          display: grid;
          gap: 10px;
          color: var(--green-deep);
          font-weight: 700;
        }

        .support-field span {
          font-size: 15px;
        }

        .support-field select,
        .support-field textarea,
        .support-search input {
          width: 100%;
          padding: 15px 18px;
          border-radius: 10px;
          border: 1px solid #dbe5dd;
          background: #fff;
          font: inherit;
          color: var(--text);
        }

        .support-field textarea {
          resize: vertical;
          min-height: 120px;
        }

        .support-upload {
          display: grid;
          gap: 12px;
        }

        .support-upload__label span {
          font-size: 15px;
          font-weight: 700;
          color: var(--green-deep);
        }

        .support-upload__box {
          min-height: 208px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
          display: grid;
          place-items: center;
          text-align: center;
          gap: 10px;
          padding: 24px;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
        }

        .support-upload__box svg {
          width: 28px;
          height: 28px;
          fill: currentColor;
        }

        .support-upload__box strong,
        .support-upload__box span {
          color: #fff;
        }

        .support-upload__box span {
          opacity: 0.88;
          font-size: 14px;
        }

        .support-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 24px;
          border-radius: 10px;
          background: var(--green);
          color: #fff;
          font-weight: 700;
          box-shadow: 0 16px 30px rgba(79, 170, 87, 0.18);
        }

        .support-submit-btn svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .support-search {
          display: block;
        }

        .support-partner-list {
          display: grid;
          gap: 16px;
        }

        .support-partner-card {
          padding: 18px 18px 18px 20px;
          border-radius: 14px;
          border: 1px solid #e2ebe4;
          background: linear-gradient(180deg, #fff 0%, #fbfdfb 100%);
          display: flex;
          justify-content: space-between;
          gap: 18px;
          align-items: center;
        }

        .support-partner-card__left {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .support-partner-card__badge {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          background: #eaf4fb;
          color: var(--green);
          display: grid;
          place-items: center;
          flex: 0 0 56px;
        }

        .support-partner-card__badge svg {
          width: 24px;
          height: 24px;
          fill: currentColor;
        }

        .support-partner-card__left h4 {
          margin: 0 0 8px;
          font-size: 18px;
          color: var(--green-deep);
        }

        .support-partner-card__left p {
          margin-top: 10px;
          font-size: 14px;
        }

        .support-partner-card__meta {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6d7f76;
        }

        .support-partner-card__meta span:first-child {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .support-partner-card__meta svg {
          width: 14px;
          height: 14px;
          fill: #f1bc4b;
        }

        .support-partner-card__right {
          display: grid;
          justify-items: end;
          gap: 8px;
          text-align: right;
        }

        .support-partner-card__right span {
          color: #6f8078;
        }

        .support-partner-card__right strong {
          font-size: 20px;
          color: var(--green);
        }

        .support-partner-card__right button {
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid #dce7dd;
          background: #fff;
          font-weight: 600;
        }

        .support-notice {
          padding: 14px 18px;
          border-radius: 10px;
          background: #edf8ff;
          color: #1a3a5c;
          font-weight: 700;
        }

        .order-minimum-note,
        .inline-note {
          padding: 12px 14px;
          border-radius: 10px;
          background: #edf8ff;
          color: #1a3a5c;
          font-size: 14px;
          line-height: 1.5;
        }

        .inline-note--error {
          background: #fff4ea;
          color: #b66c13;
        }

        .segmented-control,
        .pill-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .segmented-control button,
        .pill {
          padding: 10px 16px;
          border-radius: 999px;
          border: 1px solid #d6e4f0;
          background: #fff;
          font-weight: 700;
          color: var(--green-deep);
        }

        .segmented-control .is-active,
        .pill.is-active {
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          border-color: transparent;
          color: #fff;
        }

        .schedule-builder,
        .category-grid,
        .invoice-grid,
        .reporting-grid,
        .contract-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .category-card,
        .invoice-card,
        .report-card,
        .contract-card {
          border: 1px solid #d9e7f2;
          border-radius: 12px;
          background: #fff;
          padding: 18px;
        }

        .category-card__head {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
        }

        .provider-cert-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 12px;
        }

        .provider-cert-list span {
          padding: 7px 10px;
          border-radius: 999px;
          background: #eef5fb;
          color: #2e5f8a;
          font-size: 12px;
          font-weight: 700;
        }

        .summary-highlight {
          padding: 18px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
          display: grid;
          gap: 6px;
        }

        .summary-highlight strong {
          font-size: 34px;
          line-height: 1;
          color: #fff;
        }

        .tracking-flow {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .tracking-step {
          padding: 16px;
          border-radius: 12px;
          border: 1px solid #d9e7f2;
          background: #f8fbfe;
          display: grid;
          gap: 8px;
        }

        .tracking-step.is-done {
          background: #edf8ff;
          border-color: #b9d8f3;
        }

        .tracking-step.is-active {
          background: linear-gradient(135deg, #edf8ff, #dff2ff);
          border-color: var(--sky-500);
          box-shadow: 0 12px 26px rgba(14, 165, 233, 0.12);
        }

        .live-feed {
          display: grid;
          gap: 12px;
        }

        .live-feed__head,
        .invoice-card__header,
        .contract-card__head {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
        }

        .live-feed__item {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 10px;
          border: 1px solid #d9e7f2;
          background: #fff;
        }

        .live-feed__item.is-done {
          background: #f2fbf8;
          border-color: #ccefe7;
        }

        .wallet-table__row--button {
          width: 100%;
          border: 0;
          text-align: left;
        }

        .wallet-table__row--button.is-selected {
          background: #f3f8fc;
        }

        .invoice-card--summary {
          background: linear-gradient(135deg, var(--navy-700), var(--sky-500));
          color: #fff;
        }

        .invoice-card--summary strong,
        .invoice-card--summary p,
        .invoice-card--summary span {
          color: #fff;
        }

        .invoice-rule-list,
        .invoice-meta,
        .invoice-lines {
          display: grid;
          gap: 14px;
        }

        .invoice-rule-list div,
        .invoice-meta div,
        .invoice-line {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0;
          border-top: 1px solid #e7eef6;
        }

        .invoice-rule-list div:first-child,
        .invoice-meta div:first-child,
        .invoice-line:first-child {
          border-top: 0;
          padding-top: 0;
        }

        .chat-thread {
          display: grid;
          gap: 12px;
          max-height: 360px;
          overflow: auto;
        }

        .chat-bubble {
          max-width: min(100%, 540px);
          padding: 14px 16px;
          border-radius: 14px;
          display: grid;
          gap: 6px;
        }

        .chat-bubble--client {
          margin-left: auto;
          background: #edf8ff;
          border: 1px solid #d0e6fb;
        }

        .chat-bubble--provider {
          background: #f7fbfe;
          border: 1px solid #d9e7f2;
        }

        .chat-attachment {
          font-size: 13px;
          color: var(--green);
          font-weight: 700;
        }

        .support-chat-form {
          display: grid;
          gap: 14px;
        }

        .report-card {
          display: grid;
          gap: 8px;
          text-align: center;
          place-items: center;
        }

        .report-card strong {
          font-size: 28px;
          color: var(--green-deep);
        }

        .contract-card {
          display: grid;
          gap: 16px;
        }

        .contract-card__meta {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .service-row--reverse .service-row__content {
          order: 2;
        }

        .service-chip {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          padding: 10px 16px;
          border-radius: 999px;
          background: #f2f7f1;
          color: var(--green);
          font-size: 15px;
          font-weight: 700;
          line-height: 1;
        }

        .service-list {
          margin: 6px 0 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 18px;
        }

        .service-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text);
          font-size: 18px;
          line-height: 1.6;
        }

        .service-list svg {
          width: 18px;
          flex: 0 0 18px;
          fill: var(--green);
        }

        .service-visual {
          position: relative;
          min-height: 352px;
          overflow: hidden;
          border-radius: 18px;
          background: linear-gradient(135deg, #dde7de, #f8fbf8);
          box-shadow: 0 28px 48px rgba(23, 55, 47, 0.1);
        }

        .service-visual__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .service-visual__glow {
          position: absolute;
          inset: auto 0 0;
          height: 40%;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.6));
        }

        .service-visual__scene {
          position: absolute;
          inset: 0;
        }

        .service-visual--standard {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.25), rgba(210, 218, 211, 0.32)),
            linear-gradient(135deg, #aab3ad, #f7f8f7 40%, #949f98);
        }

        .service-visual--standard .service-visual__scene {
          background:
            radial-gradient(circle at 50% 58%, rgba(255, 255, 255, 0.95) 0 14%, transparent 15%),
            radial-gradient(circle at 50% 58%, rgba(255, 255, 255, 0.95) 0 24%, transparent 25%),
            linear-gradient(180deg, transparent 0 56%, rgba(40, 49, 44, 0.12) 56% 100%),
            repeating-linear-gradient(90deg, rgba(88, 95, 92, 0.8) 0 46px, rgba(232, 235, 233, 0.95) 46px 96px),
            linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0 24%, rgba(229, 235, 230, 0.9) 24% 100%);
          background-size: 220px 120px, 360px 180px, auto, auto, auto;
          background-position: center 60%, center 65%, center, center 76%, center;
          background-repeat: no-repeat;
        }

        .service-visual--dry {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(54, 61, 64, 0.08)),
            linear-gradient(135deg, #c8cecf, #f3f5f6 36%, #7e8487);
        }

        .service-visual--dry .service-visual__scene {
          background:
            radial-gradient(circle at 18% 56%, rgba(22, 27, 29, 0.92) 0 14%, rgba(157, 166, 170, 0.85) 16%, transparent 20%),
            repeating-linear-gradient(90deg, rgba(55, 60, 62, 0.9) 0 18px, rgba(218, 223, 225, 0.92) 18px 36px, transparent 36px 46px),
            linear-gradient(180deg, transparent 0 18%, rgba(38, 42, 44, 0.06) 18% 100%),
            linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0 18%, transparent 18% 100%);
          background-size: 320px 320px, 62% 28%, auto, auto;
          background-position: left bottom, 70% 20%, center, center;
          background-repeat: no-repeat;
        }

        .service-visual--stain {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(238, 234, 228, 0.1)),
            linear-gradient(135deg, #b9b4ac, #fcfaf8 44%, #9f9a92);
        }

        .service-visual--stain .service-visual__scene {
          background:
            radial-gradient(circle at 66% 54%, rgba(186, 74, 74, 0.52) 0 6%, transparent 7%),
            linear-gradient(90deg, transparent 0 74%, rgba(255, 255, 255, 0.88) 74% 100%),
            linear-gradient(180deg, transparent 0 28%, rgba(224, 228, 226, 0.92) 28% 100%),
            repeating-linear-gradient(90deg, rgba(233, 236, 233, 0.95) 0 18px, rgba(199, 205, 199, 0.75) 18px 54px);
          background-size: 36% 20%, auto, auto, 72% 22%;
          background-position: 62% 58%, center, center, 18% 18%;
          background-repeat: no-repeat;
        }

        .process-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 30px;
        }

        .process-card {
          text-align: center;
          display: grid;
          justify-items: center;
          gap: 16px;
        }

        .process-card__number {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--green);
          color: #fff;
          font-size: 24px;
          font-weight: 800;
        }

        .cta-block {
          padding-top: 96px;
          padding-bottom: 96px;
        }

        .cta-block__inner,
        .service-cta__inner {
          max-width: 820px;
          margin: 0 auto;
          text-align: center;
          display: grid;
          gap: 22px;
        }

        .cta-block__inner .btn {
          margin: 10px auto 0;
          min-width: 394px;
        }

        .service-cta {
          padding: 84px 0;
          background: var(--green);
          color: #fff;
        }

        .service-cta__inner h2,
        .service-cta__inner p {
          color: #fff;
        }

        .service-cta__inner .btn {
          margin: 12px auto 0;
          min-width: 220px;
        }

        .footer {
          background: var(--footer);
          color: rgba(255, 255, 255, 0.84);
          padding: 72px 0 30px;
        }

        .footer__grid {
          display: grid;
          grid-template-columns: 1.2fr repeat(3, minmax(0, 1fr));
          gap: 40px;
        }

        .footer .brand {
          color: #fff;
          cursor: default;
        }

        .footer__about {
          display: grid;
          gap: 22px;
        }

        .footer__about p,
        .footer__group a,
        .footer__group p {
          color: rgba(255, 255, 255, 0.62);
        }

        .footer__group {
          display: grid;
          align-content: start;
          gap: 14px;
        }

        .footer__group h4 {
          margin: 0 0 10px;
          color: #fff;
          font-size: 18px;
        }

        .footer__bottom {
          margin-top: 42px;
          padding-top: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          color: rgba(255, 255, 255, 0.48);
        }

        @media (max-width: 1080px) {
          .hero__grid,
          .story-grid,
          .service-row,
          .contact-grid,
          .feature-grid,
          .value-grid,
          .stats-grid,
          .process-grid,
          .footer__grid,
          .dashboard-stats,
          .order-layout,
          .service-choice-grid,
          .orders-layout,
          .orders-filters,
          .support-layout,
          .account-overview,
          .account-grid,
          .account-branch-form,
          .account-branch-list,
          .wallet-top,
          .wallet-chart,
          .invoice-grid,
          .reporting-grid,
          .contract-grid,
          .schedule-builder,
          .category-grid,
          .tracking-flow,
          .contract-card__meta,
          .wallet-table__head,
          .wallet-table__row {
            grid-template-columns: 1fr;
          }

          .nav {
            gap: 22px;
          }

          .service-row--reverse .service-row__content {
            order: 0;
          }

          .cta-block__inner .btn {
            min-width: min(100%, 394px);
          }

          .login-page {
            grid-template-columns: 1fr;
          }

          .login-showcase {
            min-height: 520px;
          }

          .register-grid {
            grid-template-columns: 1fr;
          }

          .dashboard {
            grid-template-columns: 1fr;
          }

          .order-filters {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 760px) {
          .container {
            width: min(100% - 32px, 1160px);
          }

          .site-header__inner {
            flex-wrap: wrap;
            justify-content: center;
            padding: 16px 0;
          }

          .nav {
            order: 3;
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
            gap: 14px 20px;
          }

          .header-actions {
            width: 100%;
            justify-content: center;
          }

          .btn {
            min-width: 0;
            padding-inline: 18px;
          }

          .hero,
          .about-hero,
          .service-hero,
          .contact-hero,
          .section,
          .cta-block,
          .service-cta {
            padding-top: 58px;
            padding-bottom: 58px;
          }

          .hero-card--home {
            min-height: 320px;
          }

          .about-photo--factory {
            min-height: 320px;
          }

          .photo-row {
            left: 18px;
            right: 18px;
            height: 52px;
          }

          .photo-row--back {
            top: 136px;
          }

          .photo-row--front {
            top: 200px;
            left: 40px;
            right: 58px;
          }

          .photo-table {
            width: 130px;
            height: 56px;
            right: 34px;
          }

          .photo-table--right {
            right: 156px;
          }

          .about-photo--people {
            min-height: 300px;
          }

          .people-shelf {
            width: 74px;
          }

          .people-window {
            left: 86px;
            right: 86px;
            height: 120px;
          }

          .person {
            width: 60px;
            height: 122px;
          }

          .person--left {
            left: 92px;
          }

          .person--right {
            right: 92px;
          }

          .linen-cloth {
            width: 118px;
            height: 78px;
            bottom: 58px;
          }

          .service-visual {
            min-height: 280px;
          }

          .contact-panel {
            min-height: auto;
            padding: 28px;
          }

          .login-panel {
            padding: 24px 20px 40px;
          }

          .login-panel__topnav {
            justify-content: center;
            flex-wrap: wrap;
            gap: 16px 22px;
            margin-bottom: 32px;
          }

          .login-card {
            width: 100%;
          }

          .login-card__heading h1 {
            font-size: 42px;
          }

          .login-showcase {
            padding: 28px 20px;
            min-height: 420px;
          }

          .login-register {
            padding-top: 28px;
          }

          .dashboard-content {
            padding: 20px;
          }

          .dashboard-topbar {
            padding: 18px 20px;
          }

          .dashboard-hero {
            flex-direction: column;
            align-items: flex-start;
            padding: 22px;
          }

          .order-card,
          .order-summary {
            padding: 18px;
          }

          .orders-page__header,
          .order-detail__head,
          .account-page__header,
          .account-locations__header,
          .account-branch-card__head,
          .support-partner-card,
          .invoice-card__header,
          .contract-card__head,
          .live-feed__item,
          .invoice-line {
            grid-template-columns: 1fr;
            display: grid;
          }

          .order-table__head,
          .order-table__row,
          .wallet-table__head,
          .wallet-table__row {
            grid-template-columns: 1fr;
          }

          .account-card {
            padding: 20px;
          }

          .account-overview__logo {
            width: 100px;
            height: 100px;
          }

          .support-card {
            padding: 20px;
          }

          .support-partner-card__right {
            justify-items: start;
            text-align: left;
          }
        }
      `}</style>

      <div className={`app-shell ${isAuthPage ? "app-shell--login" : ""}`}>
        {!isAuthPage && !isDashboardPage && (
          <header className="site-header">
            <div className="container site-header__inner">
              <div onClick={() => setPage("home")} role="presentation">
                <BrandMark />
              </div>

              <nav className="nav">
                <button
                  className={`nav__link ${page === "home" ? "is-active" : ""}`}
                  type="button"
                  onClick={() => setPage("home")}
                >
                  Trang chủ
                </button>
                <button
                  className={`nav__link ${page === "about" ? "is-active" : ""}`}
                  type="button"
                  onClick={() => setPage("about")}
                >
                  Về chúng tôi
                </button>
                <button
                  className={`nav__link ${page === "service" ? "is-active" : ""}`}
                  type="button"
                  onClick={() => setPage("service")}
                >
                  Dịch vụ
                </button>
                <button
                  className={`nav__link ${page === "contact" ? "is-active" : ""}`}
                  type="button"
                  onClick={() => setPage("contact")}
                >
                  Liên hệ
                </button>
              </nav>

              <div className="header-actions">
                <button className="btn btn--outline" type="button" onClick={() => setPage("login")}>
                  Đăng nhập
                </button>
                <button className="btn btn--primary" type="button" onClick={() => setPage("register")}>
                  Đăng ký ngay
                </button>
              </div>
            </div>
          </header>
        )}

        {page === "about" ? (
          <Aboutus />
        ) : page === "service" ? (
          <Service />
        ) : page === "contact" ? (
          <LienHe />
        ) : page === "login" ? (
          <Login onNavigate={setPage} />
        ) : page === "register" ? (
          <Register onNavigate={setPage} />
        ) : page === "dashboard" ? (
          <Dashboard onNavigate={setPage} />
        ) : page === "newOrder" ? (
          <NewOrder onNavigate={setPage} onCreateOrder={handleCreateOrder} />
        ) : page === "orders" ? (
          <OrderManagement onNavigate={setPage} orders={orders} />
        ) : page === "wallet" ? (
          <WalletPage onNavigate={setPage} orders={orders} />
        ) : page === "account" ? (
          <AccountPage onNavigate={setPage} />
        ) : page === "support" ? (
          <SupportCenterPage onNavigate={setPage} orders={orders} />
        ) : (
          <Home onNavigate={setPage} />
        )}

        {!isAuthPage && !isDashboardPage && (
          <footer className="footer" id="contact">
            <div className="container">
              <div className="footer__grid">
                <div className="footer__about">
                  <BrandMark />
                  <p>
                    Nền tảng quản lý và cung cấp dịch vụ giặt ủi công nghiệp hàng đầu dành cho doanh
                    nghiệp B2B tại Việt Nam.
                  </p>
                </div>

                {footerGroups.map((group) => (
                  <div className="footer__group" key={group.title}>
                    <h4>{group.title}</h4>
                    {group.items.map((item) =>
                      group.title === "Liên hệ" ? (
                        <p key={item}>{item}</p>
                      ) : (
                        <a href="#footer-link" key={item}>
                          {item}
                        </a>
                      ),
                    )}
                  </div>
                ))}
              </div>

              <div className="footer__bottom">© 2026 Lumyd. All rights reserved.</div>
            </div>
          </footer>
        )}
      </div>
    </>
  );
}
