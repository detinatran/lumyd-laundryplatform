import React from "react";

const serviceSections = [
  {
    tag: "Dịch vụ phổ biến nhất",
    title: "Giặt sấy tiêu chuẩn",
    description:
      "Giải pháp hoàn hảo cho chăn ga, gối nệm, khăn tắm và đồng phục hằng ngày. Quy trình khép kín đảm bảo diệt khuẩn 99.9% và giữ độ mềm mại cho sợi vải.",
    bullets: [
      "Phân loại chi tiết trước khi giặt",
      "Sử dụng hóa chất an toàn, thân thiện môi trường",
      "Sấy khô ở nhiệt độ tiêu chuẩn, chống co rút",
    ],
    imageClass: "service-visual--standard",
    imageSrc: "/S1.jpg",
    reverse: false,
  },
  {
    tag: "Dành cho đồ cao cấp",
    title: "Giặt khô (Dry Cleaning)",
    description:
      "Dịch vụ chuyên biệt cho các loại rèm cửa cao cấp, thảm lông, đệm ghế sofa hoặc đồng phục quản lý cần bảo quản form dáng tuyệt đối.",
    bullets: [
      "Không sử dụng nước, bảo vệ sợi vải tinh tế",
      "Giữ nguyên màu sắc và form dáng ban đầu",
      "Ủi hơi nước chuyên nghiệp",
    ],
    imageClass: "service-visual--dry",
    imageSrc: "/S2.jpg",
    reverse: true,
  },
  {
    tag: "Phục hồi đồ vải",
    title: "Xử lý vết bẩn chuyên sâu",
    description:
      "Giải cứu những đồ vải bị ố vàng, dính rượu vang, vết máu hay dầu mỡ cứng đầu. Đội ngũ kỹ thuật viên giàu kinh nghiệm của chúng tôi sẽ xử lý từng vết bẩn một cách tỉ mỉ.",
    bullets: [
      "Phân tích tình trạng và loại vết bẩn",
      "Tẩy điểm cục bộ bằng dung môi chuyên dụng",
      "Tái tạo độ trắng sáng cho đồ vải khách sạn",
    ],
    imageClass: "service-visual--stain",
    imageSrc: "/S3.jpg",
    reverse: false,
  },
];

const processSteps = [
  {
    number: "1",
    title: "Tạo đơn dễ dàng",
    text: "Khách hàng đặt lịch thu gom qua ứng dụng hoặc website Lumyd.",
  },
  {
    number: "2",
    title: "Nhận & Kiểm đếm",
    text: "Shipper đến tận nơi thu gom. Áp dụng quy trình kiểm đếm kép xác nhận số lượng.",
  },
  {
    number: "3",
    title: "Giặt & Xử lý",
    text: "Đồ vải được phân loại và giặt tại xưởng với quy trình kiểm soát chất lượng nghiêm ngặt.",
  },
  {
    number: "4",
    title: "Giao trả & Báo cáo",
    text: "Đồ sạch được đóng gói cẩn thận và giao tận nơi đúng hẹn kèm hóa đơn điện tử.",
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm-1.2-6.1 6-6-1.4-1.4-4.6 4.6-2.2-2.2-1.4 1.4 3.6 3.6Z" />
    </svg>
  );
}

export default function Service() {
  return (
    <main className="page page--service">
      <section className="service-hero">
        <div className="container">
          <div className="section-heading section-heading--wide">
            <h1>Giải pháp giặt ủi toàn diện cho doanh nghiệp của bạn</h1>
            <p>
              Từ giặt sấy tiêu chuẩn đến xử lý chuyên sâu, chúng tôi đáp ứng mọi nhu cầu làm sạch
              đồ vải cho khách sạn, nhà hàng và spa với tiêu chuẩn khắt khe nhất.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-stack">
          {serviceSections.map((item) => (
            <article
              className={`service-row ${item.reverse ? "service-row--reverse" : ""}`}
              key={item.title}
            >
              <div className="service-row__content">
                <p className="service-chip">{item.tag}</p>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <ul className="service-list">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckIcon />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`service-visual ${item.imageClass}`}>
                {item.imageSrc ? <img className="service-visual__image" src={item.imageSrc} alt={item.title} /> : null}
                <div className="service-visual__glow" />
                {!item.imageSrc ? <div className="service-visual__scene" /> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <h2>Quy trình làm việc chuẩn mực</h2>
            <p>Minh bạch, nhanh chóng và chính xác qua từng bước</p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.number}>
                <div className="process-card__number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta">
        <div className="container service-cta__inner">
          <h2>Bạn cần báo giá chi tiết?</h2>
          <p>
            Để lại thông tin, đội ngũ tư vấn của chúng tôi sẽ liên hệ để xây dựng gói dịch vụ phù
            hợp nhất với quy mô doanh nghiệp của bạn.
          </p>
          <a className="btn btn--light" href="#contact">
            Nhận báo giá ngay
          </a>
        </div>
      </section>
    </main>
  );
}
