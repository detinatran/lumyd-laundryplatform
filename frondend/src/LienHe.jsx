import React from "react";

const contactCards = [
  {
    title: "Văn phòng chính",
    lines: ["Tầng 5, Tòa nhà Tech, Nam Từ Liêm, Hà Nội"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
      </svg>
    ),
  },
  {
    title: "Hotline hỗ trợ",
    lines: ["0947418425 (24/7)", "+84 947418425 (Zalo)"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.4 15.3c-1.2 0-2.3-.2-3.3-.7-.3-.1-.7-.1-.9.1l-2 1.5a15.2 15.2 0 0 1-5.4-5.4l1.5-2c.2-.3.3-.6.1-.9A7.8 7.8 0 0 1 8.7 4c0-.6-.4-1-1-1H4.6c-.6 0-1 .4-1 1A17.8 17.8 0 0 0 21 21.4c.6 0 1-.4 1-1v-3.1c0-.6-.4-1-1-1h-1.6Z" />
      </svg>
    ),
  },
  {
    title: "Email liên hệ",
    lines: ["Hỗ trợ: support@lumyd.vn", "Kinh doanh: trlinhnumber1@gmail.com.vn"],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.5l8 5 8-5V7H4Zm16 10V9.8l-7.5 4.7a1 1 0 0 1-1 0L4 9.8V17h16Z" />
      </svg>
    ),
  },
];

export default function LienHe() {
  return (
    <main className="page page--contact">
      <section className="contact-hero">
        <div className="container">
          <div className="section-heading section-heading--wide">
            <h1>Liên hệ với chúng tôi</h1>
            <p>
              Đội ngũ hỗ trợ của Lumyd luôn sẵn sàng giải đáp thắc mắc và hỗ trợ doanh nghiệp
              của bạn. Hãy để lại thông tin, chúng tôi sẽ phản hồi sớm nhất.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container contact-grid">
          <div className="contact-panel">
            {contactCards.map((item) => (
              <article className="contact-card" key={item.title}>
                <div className="contact-card__icon">{item.icon}</div>
                <div className="contact-card__content">
                  <h3>{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="contact-panel contact-panel--form">
            <h2>Gửi tin nhắn</h2>
            <form className="contact-form">
              <label className="field">
                <span>Họ và tên</span>
                <input type="text" placeholder="Nhập họ và tên của bạn" />
              </label>
              <label className="field">
                <span>Email</span>
                <input type="email" placeholder="Nhập địa chỉ email" />
              </label>
              <label className="field">
                <span>Số điện thoại</span>
                <input type="tel" placeholder="Nhập số điện thoại" />
              </label>
              <label className="field">
                <span>Nội dung</span>
                <textarea rows="5" placeholder="Nhập nội dung bạn cần hỗ trợ..." />
              </label>
              <button className="btn btn--primary contact-form__submit" type="button">
                Gửi yêu cầu
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
