import React from "react";

const values = [
  {
    title: "Chất lượng đồng nhất",
    text: "Sử dụng hóa chất an toàn và quy trình giặt chuẩn quốc tế, bảo vệ sợi vải và kéo dài tuổi thọ đồ dùng.",
    icon: "✦",
  },
  {
    title: "Tốc độ & Đúng giờ",
    text: "Cam kết giao nhận đúng hẹn 100%. Dịch vụ giặt hóa tốc đáp ứng nhu cầu khẩn cấp của khách sạn.",
    icon: "◷",
  },
  {
    title: "Minh bạch tối đa",
    text: "Quy trình kiểm đếm kép, báo cáo chi tiết từng đơn hàng và hóa đơn tài chính rõ ràng ngay trên ứng dụng.",
    icon: "⬒",
  },
  {
    title: "Hỗ trợ 24/7",
    text: "Đội ngũ chăm sóc khách hàng chuyên biệt, sẵn sàng xử lý mọi sự cố và yêu cầu phát sinh ngay lập tức.",
    icon: "⌁",
  },
];

const stats = [
  { value: "500+", label: "Doanh nghiệp đối tác" },
  { value: "50 Tấn", label: "Công suất mỗi ngày" },
  { value: "99.8%", label: "Tỷ lệ hài lòng" },
  { value: "3 Miền", label: "Mạng lưới phủ sóng" },
];

export default function Aboutus() {
  return (
    <main className="page page--about">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <div className="section-heading section-heading--wide">
            <h1>Định hình lại tiêu chuẩn giặt ủi cho doanh nghiệp</h1>
            <p>
              Chúng tôi cung cấp giải pháp giặt ủi công nghiệp ứng dụng công nghệ, giúp khách
              sạn, spa và nhà hàng tiết kiệm chi phí, tối ưu thời gian và đảm bảo chất lượng đồ
              vải ở mức cao nhất.
            </p>
          </div>

          <div className="about-photo about-photo--factory">
            <img className="about-photo__image" src="/Aboutus-banner.jpg" alt="Không gian xưởng giặt công nghiệp" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <div className="story-copy">
            <p className="section-kicker">Câu chuyện của chúng tôi</p>
            <h2>Từ nỗi đau của quản lý vận hành đến giải pháp toàn diện</h2>
            <p>
              Khởi nguồn từ việc thấu hiểu những khó khăn trong việc quản lý đồ vải của các chuỗi
              khách sạn lớn: thất thoát, hư hỏng, chậm trễ tiến độ và khó kiểm soát chi phí.
              Lumyd ra đời với sứ mệnh số hóa và minh bạch hóa toàn bộ quy trình này.
            </p>
            <p>
              Chúng tôi không chỉ là một xưởng giặt, chúng tôi là nền tảng kết nối và quản lý. Với
              hệ thống theo dõi thời gian thực, quy trình kiểm đếm kép và đội ngũ giao nhận chuyên
              nghiệp, Lumyd tự hào là đối tác tin cậy của hơn 500+ doanh nghiệp lưu trú trên toàn
              quốc.
            </p>
          </div>

          <div className="about-photo about-photo--people">
            <img className="about-photo__image" src="/Pain.jpg" alt="Đội ngũ vận hành dịch vụ giặt là" />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Giá trị cốt lõi</p>
            <h2>Tại sao doanh nghiệp chọn Lumyd?</h2>
          </div>

          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <div className="value-card__icon" aria-hidden="true">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-block">
        <div className="container cta-block__inner">
          <h2>Sẵn sàng tối ưu hóa quy trình của bạn?</h2>
          <p>
            Tham gia cùng hàng trăm khách sạn, spa đang sử dụng nền tảng Lumyd để tiết kiệm
            thời gian và chi phí mỗi ngày.
          </p>
          <a className="btn btn--primary" href="#contact">
            Mở tài khoản doanh nghiệp miễn phí
          </a>
        </div>
      </section>
    </main>
  );
}
