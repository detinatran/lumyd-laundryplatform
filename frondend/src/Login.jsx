import React from "react";
import BrandImage from "./BrandImage.jsx";

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.3 4.7 19.3 20.7l1.4-1.4-2.5-2.5c2-1.4 3.6-3.3 4.8-5.6-2.2-4.2-6.2-6.7-11-6.7-1.9 0-3.6.4-5.2 1.1L4.7 3.3 3.3 4.7Zm8.7 3.8a3.5 3.5 0 0 1 3.5 3.5c0 .5-.1.9-.3 1.4l-4.6-4.6c.4-.2.9-.3 1.4-.3Zm-8.9 2.6a17 17 0 0 1 3.5-4.2l1.5 1.5A12.2 12.2 0 0 0 5 11c1.9 3.3 4.6 5 8 5 .9 0 1.8-.1 2.6-.4l1.8 1.8c-1.4.6-2.9.9-4.4.9-4.8 0-8.8-2.5-11-6.7Zm6.2-.2 4 4A3.4 3.4 0 0 1 9.3 11Z" />
    </svg>
  );
}

export default function Login({ onNavigate }) {
  return (
    <main className="login-page">
      <section className="login-showcase">
        <button className="brand brand--light" type="button" onClick={() => onNavigate("home")}>
          <BrandImage className="brand__logo-image" />
        </button>

        <div className="login-showcase__art">
          <img className="login-showcase__image" src="/BG.jpg" alt="Không gian giặt là công nghiệp" />
          <div className="login-showcase__image-overlay" aria-hidden="true" />
        </div>

        <div className="login-showcase__copy">
          <h2>Giải pháp giặt ủi toàn diện cho doanh nghiệp</h2>
          <p>
            Tối ưu hóa quy trình quản lý đồ vải cho khách sạn, spa và nhà hàng của bạn với nền
            tảng thông minh của chúng tôi.
          </p>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-panel__topnav">
          <button type="button" onClick={() => onNavigate("home")}>
            Trang chủ
          </button>
          <button type="button" onClick={() => onNavigate("about")}>
            Về chúng tôi
          </button>
          <button type="button" onClick={() => onNavigate("contact")}>
            Liên hệ
          </button>
        </div>

        <div className="login-card">
          <div className="login-card__heading">
            <h1>Đăng nhập</h1>
            <p>Chào mừng trở lại! Vui lòng nhập thông tin của bạn.</p>
          </div>

          <form className="login-form">
            <label className="field">
              <span>Email hoặc Số điện thoại</span>
              <input type="text" />
            </label>

            <label className="field">
              <span>Mật khẩu</span>
              <div className="login-password">
                <input type="password" />
                <button type="button" aria-label="Ẩn hoặc hiện mật khẩu">
                  <EyeOffIcon />
                </button>
              </div>
            </label>

            <div className="login-form__meta">
              <label className="remember">
                <input type="checkbox" />
                <span>Ghi nhớ đăng nhập</span>
              </label>
              <button className="login-link" type="button">
                Quên mật khẩu?
              </button>
            </div>

            <button className="btn btn--primary login-submit" type="button" onClick={() => onNavigate("dashboard")}>
              Đăng nhập vào hệ thống
            </button>
          </form>

          <p className="login-register">
            Chưa có tài khoản doanh nghiệp?{" "}
            <button type="button" onClick={() => onNavigate("register")}>
              Đăng ký ngay
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
