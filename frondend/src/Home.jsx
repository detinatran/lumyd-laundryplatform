import React from "react";

export default function Home({ onNavigate }) {
  return (
    <main className="page page--home">
      <section className="hero hero--home">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="section-kicker">Lumyd cho doanh nghiệp</p>
            <h1>Giải pháp giặt ủi công nghiệp thông minh cho khách sạn và spa</h1>
            <p className="hero__text">
              Tối ưu quy trình vận hành, theo dõi đơn hàng minh bạch và đảm bảo chất lượng đồ vải
              ổn định mỗi ngày.
            </p>
            <div className="hero__actions">
              <button className="btn btn--primary" type="button" onClick={() => onNavigate("about")}>
                Tìm hiểu về chúng tôi
              </button>
              <a className="btn btn--ghost" href="#contact">
                Liên hệ tư vấn
              </a>
            </div>
          </div>

          <div className="hero-card hero-card--home">
            <img
              className="hero-card__image"
              src="/home-hero-banner.jpg"
              alt="Khăn trắng xếp chồng trong tiệm giặt công nghiệp"
            />
            <div className="hero-card__glow" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Dịch vụ nổi bật</p>
            <h2>Một nền tảng, toàn bộ quy trình giặt ủi B2B</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <h3>Kiểm đếm minh bạch</h3>
              <p>Theo dõi số lượng, tình trạng và lịch sử đơn hàng theo thời gian thực.</p>
            </article>
            <article className="feature-card">
              <h3>Giao nhận đúng hẹn</h3>
              <p>Tối ưu lịch nhận và trả đồ cho khách sạn, nhà hàng, spa trong ngày.</p>
            </article>
            <article className="feature-card">
              <h3>Chất lượng đồng nhất</h3>
              <p>Quy trình giặt tiêu chuẩn giúp đồ vải sạch, bền và an toàn khi sử dụng.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
