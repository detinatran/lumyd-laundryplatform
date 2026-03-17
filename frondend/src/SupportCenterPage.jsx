import React, { useMemo, useState } from "react";
import { CustomerFrame } from "./Dashboard.jsx";

const marketplaceProviders = [
  {
    id: "lumyd-hub",
    name: "Lumyd Hub Central",
    rating: 4.9,
    reviews: 144,
    distanceKm: 4,
    capacity: "320 kg/ngày",
    certifications: ["ISO 9001", "Có ảnh đối soát", "Hỗ trợ ký điện tử"],
    priceCard: "Đang chờ duyệt bảng giá riêng",
    note: "Phù hợp cho chăn ga khách sạn, có tracking trực tiếp và quy trình hợp đồng rõ ràng.",
  },
  {
    id: "metro-wash",
    name: "Metro Wash Partner",
    rating: 4.7,
    reviews: 102,
    distanceKm: 12,
    capacity: "500 kg/ngày",
    certifications: ["Ủi đồng phục", "Có tuyến cuối tuần"],
    priceCard: "Đang dùng bảng giá mặc định",
    note: "Phù hợp cho lịch lấy đồ định kỳ và quản lý nhiều cơ sở.",
  },
  {
    id: "night-shift",
    name: "Night Shift Laundry",
    rating: 4.5,
    reviews: 81,
    distanceKm: 28,
    capacity: "180 kg/ngày",
    certifications: ["Nhận đơn 24/7", "Trả nhanh"],
    priceCard: "Có thể xin duyệt giá riêng",
    note: "Phù hợp cho đơn cần xử lý gấp hoặc giao trả nhanh.",
  },
];

function createInitialThreads(orders) {
  return Object.fromEntries(
    orders.map((order) => [
      order.id,
      [
        {
          id: `${order.id}-provider-1`,
          author: "provider",
          text: `Xưởng đã xác nhận ${order.code}. Nếu phát hiện sai lệch sẽ gửi ảnh đối soát ngay trong luồng chat này.`,
          time: "09:00",
        },
        {
          id: `${order.id}-client-1`,
          author: "client",
          text: "Vui lòng tách riêng đồng phục VIP và đánh dấu các khăn bẩn nặng.",
          time: "09:06",
        },
      ],
    ]),
  );
}

export default function SupportCenterPage({ onNavigate, orders }) {
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id ?? "");
  const [threads, setThreads] = useState(() => createInitialThreads(orders));
  const [message, setMessage] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [radiusKm, setRadiusKm] = useState(20);
  const [notice, setNotice] = useState("");

  const selectedOrder = orders.find((order) => order.id === selectedOrderId) || orders[0] || null;
  const selectedThread = selectedOrder ? threads[selectedOrder.id] || [] : [];

  const filteredProviders = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    return marketplaceProviders.filter((provider) => {
      const matchesKeyword =
        !keyword ||
        provider.name.toLowerCase().includes(keyword) ||
        provider.note.toLowerCase().includes(keyword) ||
        provider.certifications.some((item) => item.toLowerCase().includes(keyword));

      return matchesKeyword && provider.distanceKm <= radiusKm;
    });
  }, [radiusKm, searchTerm]);

  const handleSendMessage = () => {
    if (!selectedOrder || !message.trim()) {
      setNotice("Vui lòng chọn đơn hàng và nhập nội dung trước khi gửi.");
      return;
    }

    const nextClientMessage = {
      id: `${selectedOrder.id}-${Date.now()}-client`,
      author: "client",
      text: message.trim(),
      time: "Vừa xong",
      attachment: attachmentName.trim() || null,
    };

    const nextProviderReply = {
      id: `${selectedOrder.id}-${Date.now()}-provider`,
      author: "provider",
      text: "Xưởng đã nhận tin nhắn. Tệp đính kèm và hội thoại sẽ được lưu trong 90 ngày.",
      time: "Vừa xong",
    };

    setThreads((prev) => ({
      ...prev,
      [selectedOrder.id]: [...(prev[selectedOrder.id] || []), nextClientMessage, nextProviderReply],
    }));
    setMessage("");
    setAttachmentName("");
    setNotice("Đã gửi tin nhắn cho xưởng.");
  };

  return (
    <CustomerFrame currentPage="support" title="Hỗ Trợ & Đối Tác" onNavigate={onNavigate}>
      <div className="support-page">
        <div className="support-page__header">
          <div>
            <h2>Nhắn tin với tiệm giặt</h2>
            <p>Trao đổi theo từng đơn hàng, gửi ảnh hư hỏng và tìm tiệm giặt phù hợp theo khu vực.</p>
          </div>
        </div>

        <div className="support-layout">
          <section className="support-card">
            <div className="support-section__title">
              <div className="support-section__icon support-section__icon--warning">1</div>
              <div>
                <h3>Chat theo đơn hàng</h3>
                <p>Luồng chat được lưu trong 90 ngày, dùng để trao đổi xử lý sự cố và yêu cầu riêng.</p>
              </div>
            </div>

            <label className="support-field">
              <span>Chọn đơn hàng</span>
              <select value={selectedOrderId} onChange={(event) => setSelectedOrderId(event.target.value)}>
                {orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    {order.code} • {order.mainService}
                  </option>
                ))}
              </select>
            </label>

            <div className="chat-thread">
              {selectedThread.map((entry) => (
                <article className={`chat-bubble chat-bubble--${entry.author}`} key={entry.id}>
                  <strong>{entry.author === "client" ? "Khách hàng" : "Tiệm giặt"}</strong>
                  <p>{entry.text}</p>
                  {entry.attachment ? <span className="chat-attachment">Tệp đính kèm: {entry.attachment}</span> : null}
                  <span>{entry.time}</span>
                </article>
              ))}
            </div>

            <div className="support-chat-form">
              <label className="support-field">
                <span>Nội dung</span>
                <textarea rows="4" value={message} onChange={(event) => setMessage(event.target.value)} />
              </label>
              <label className="support-field">
                <span>Tên tệp đính kèm</span>
                <input
                  type="text"
                  placeholder="rach-khan-01.jpg"
                  value={attachmentName}
                  onChange={(event) => setAttachmentName(event.target.value)}
                />
              </label>
              <button className="support-submit-btn" type="button" onClick={handleSendMessage}>
                <span>Gửi tin nhắn</span>
              </button>
            </div>
          </section>

          <section className="support-card">
            <div className="support-section__title">
              <div className="support-section__icon support-section__icon--search">2</div>
              <div>
                <h3>Tìm kiếm tiệm giặt & bảng giá riêng</h3>
                <p>Lọc theo khu vực, đánh giá, năng lực xử lý và trạng thái duyệt bảng giá.</p>
              </div>
            </div>

            <div className="order-filters">
              <label className="field">
                <span>Từ khóa</span>
                <input
                  type="text"
                  placeholder="Tên tiệm, chứng chỉ, năng lực"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
              <label className="field">
                <span>Bán kính</span>
                <select value={radiusKm} onChange={(event) => setRadiusKm(Number(event.target.value))}>
                  <option value={5}>5 km</option>
                  <option value={10}>10 km</option>
                  <option value={20}>20 km</option>
                  <option value={50}>50 km</option>
                </select>
              </label>
            </div>

            <div className="support-partner-list">
              {filteredProviders.map((provider) => (
                <article className="support-partner-card" key={provider.id}>
                  <div className="support-partner-card__left">
                    <div className="support-partner-card__badge">{provider.name.charAt(0)}</div>
                    <div>
                      <h4>{provider.name}</h4>
                      <div className="support-partner-card__meta">
                        <span>{provider.rating} ★</span>
                        <span>{provider.reviews} đánh giá</span>
                        <span>{provider.distanceKm} km</span>
                      </div>
                      <p>{provider.note}</p>
                      <div className="provider-cert-list">
                        {provider.certifications.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="support-partner-card__right">
                    <span>{provider.capacity}</span>
                    <strong>{provider.priceCard}</strong>
                    <button type="button">Gửi yêu cầu duyệt</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {notice ? <div className="support-notice">{notice}</div> : null}
      </div>
    </CustomerFrame>
  );
}
