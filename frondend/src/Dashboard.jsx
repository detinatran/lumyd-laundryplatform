import React from "react";
import BrandImage from "./BrandImage.jsx";

const menuItems = [
  { label: "Bảng Điều Khiển", icon: "dashboard", page: "dashboard" },
  { label: "Đặt đơn ngay", icon: "add", page: "newOrder" },
  { label: "Quản lí đơn hàng", icon: "orders", page: "orders" },
  { label: "Ví và thanh toán", icon: "wallet", page: "wallet" },
  { label: "Tài Khoản", icon: "user", page: "account" },
  { label: "Trung tâm hỗ trợ", icon: "help", page: "support" },
];

const statCards = [
  { label: "Đang xử lý", value: "12", tone: "blue" },
  { label: "Cần xác nhận", value: "3", tone: "amber" },
  { label: "Sắp giao", value: "5", tone: "green" },
];

const alerts = [
  {
    title: "Xưởng giặt báo cáo đồ hư hỏng",
    text: "Phát hiện 2 khăn tắm bị rách và 1 vỏ gối bị ố vàng không thể tẩy tại đơn hàng #10293. Vui lòng xác nhận.",
    time: "10 phút trước",
    tone: "danger",
    action: "Xem chi tiết & Xác nhận",
  },
  {
    title: "Shipper đã lấy đồ",
    text: "Tài xế Nguyễn Văn A đã nhận thành công 5 bao đồ giặt từ sảnh chính. Đơn hàng #10295 đang trên đường đến xưởng.",
    time: "1 giờ trước",
    tone: "info",
  },
  {
    title: "Đơn hàng hoàn thành",
    text: "Đơn hàng #10280 đã được giao trả thành công. Hóa đơn đã được cập nhật vào mục thanh toán.",
    time: "2 giờ trước",
    tone: "success",
  },
];

function BrandMark() {
  return (
    <div className="dashboard-brand">
      <BrandImage className="dashboard-brand__logo-image" />
    </div>
  );
}

function DashboardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 2h6a2 2 0 0 1 2 2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2-2Zm0 4H5v14h14V6h-4v1H9V6Zm2-2v1h2V4h-2Zm-2 7h6v2H9v-2Zm0 4h6v2H9v-2Z" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6a3 3 0 0 1 3-3h10v2H7a1 1 0 0 0 0 2h12a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6Zm13 6a2 2 0 1 0 0 4h3v-4h-3Z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 17a1.3 1.3 0 1 1 1.3-1.3A1.3 1.3 0 0 1 12 19Zm1.4-5.2-.6.3V15h-1.8v-1.8c0-.8.4-1.5 1.1-1.9l.9-.5a1.8 1.8 0 1 0-2.6-1.7H8.6a3.6 3.6 0 1 1 5.4 3.1Z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22Zm7-5V11a7 7 0 1 0-14 0v6l-2 2v1h18v-1l-2-2Z" />
    </svg>
  );
}

function AlertIcon({ tone }) {
  const paths = {
    danger: "M12 3 2 21h20L12 3Zm1 13h-2v2h2v-2Zm0-6h-2v4h2V10Z",
    info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z",
    success: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 13.4-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6Z",
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[tone]} />
    </svg>
  );
}

function SidebarIcon({ name }) {
  const icons = {
    dashboard: <DashboardIcon />,
    add: <PlusIcon />,
    orders: <ClipboardIcon />,
    wallet: <WalletIcon />,
    user: <UserIcon />,
    help: <HelpIcon />,
  };

  return icons[name] || <DashboardIcon />;
}

function CustomerSidebar({ currentPage, onNavigate }) {
  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar__brand">
        <BrandMark />
      </div>

      <nav className="dashboard-menu">
        {menuItems.map((item) => (
          <button
            className={`dashboard-menu__item ${currentPage === item.page ? "is-active" : ""}`}
            key={item.label}
            type="button"
            onClick={() => item.page && onNavigate(item.page)}
          >
            <span className="dashboard-menu__icon" aria-hidden="true">
              <SidebarIcon name={item.icon} />
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="dashboard-account">
        <strong>Khách sạn Sunrise</strong>
        <span>Quản lý kho</span>
        <button type="button" onClick={() => onNavigate("home")}>
          Về trang chính
        </button>
      </div>
    </aside>
  );
}

export function CustomerFrame({ currentPage, title, children, onNavigate }) {
  return (
    <main className="dashboard">
      <CustomerSidebar currentPage={currentPage} onNavigate={onNavigate} />

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <h1>{title}</h1>
          <button className="dashboard-bell" type="button">
            <BellIcon />
            <span>3</span>
          </button>
        </header>

        <div className="dashboard-content">{children}</div>
      </section>
    </main>
  );
}

export default function Dashboard({ onNavigate }) {
  return (
    <CustomerFrame currentPage="dashboard" title="Bảng Điều Khiển" onNavigate={onNavigate}>
      <section className="dashboard-hero">
        <div>
          <h2>Cần giặt đồ hôm nay?</h2>
          <p>
            Đặt lịch thu gom nhanh chóng, đội ngũ shipper của chúng tôi sẽ có mặt trong vòng 30 phút
            để nhận đồ từ khách sạn của bạn.
          </p>
        </div>
        <button className="dashboard-hero__cta" type="button" onClick={() => onNavigate("newOrder")}>
          <PlusIcon />
          <span>Đặt đơn ngay</span>
        </button>
      </section>

      <section className="dashboard-section">
        <h3>Tổng quan đơn hàng</h3>
        <div className="dashboard-stats">
          {statCards.map((card) => (
            <article className={`dashboard-stat dashboard-stat--${card.tone}`} key={card.label}>
              <p>{card.label}</p>
              <strong>{card.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h3>Thông báo quan trọng</h3>
        <div className="dashboard-alerts">
          {alerts.map((alert) => (
            <article className={`dashboard-alert dashboard-alert--${alert.tone}`} key={alert.title}>
              <div className="dashboard-alert__icon">
                <AlertIcon tone={alert.tone} />
              </div>
              <div className="dashboard-alert__body">
                <div className="dashboard-alert__head">
                  <strong>{alert.title}</strong>
                  <span>{alert.time}</span>
                </div>
                <p>{alert.text}</p>
                {alert.action ? (
                  <button className="dashboard-alert__action" type="button">
                    {alert.action}
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </CustomerFrame>
  );
}
