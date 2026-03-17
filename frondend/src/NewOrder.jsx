import React, { useMemo, useState } from "react";
import { CustomerFrame } from "./Dashboard.jsx";

const laundries = [
  {
    id: "lumyd-hub",
    name: "Lumyd Hub Central",
    rating: 4.9,
    distanceKm: 4,
    reviews: 182,
    baseRate: 14000,
    capacity: "320 kg/ngày",
    certifications: ["ISO 9001", "Có ảnh đối soát", "Hỗ trợ hóa đơn điện tử"],
    badges: ["Chuyên đồ khách sạn", "Nhận đơn nhanh dưới 3 giờ"],
    description: "Phù hợp cho chăn ga, khăn và đồng phục với quy trình kiểm đếm rõ ràng.",
  },
  {
    id: "aqua-clean",
    name: "Aqua Clean Laundry",
    rating: 4.7,
    distanceKm: 11,
    reviews: 96,
    baseRate: 12500,
    capacity: "500 kg/ngày",
    certifications: ["ISO 14001", "Nhận hàng ban đêm"],
    badges: ["Lịch định kỳ 2 tuần/lần", "Nhận đơn trên 200kg"],
    description: "Phù hợp cho đơn số lượng lớn và lịch lấy đồ cố định hằng tuần.",
  },
  {
    id: "prime-fabric",
    name: "Prime Fabric Care",
    rating: 4.6,
    distanceKm: 22,
    reviews: 74,
    baseRate: 15500,
    capacity: "180 kg/ngày",
    certifications: ["Ủi đồng phục", "Nhận ghi chú xử lý riêng"],
    badges: ["Giao trả nhanh", "Có bảng giá riêng"],
    description: "Phù hợp cho đồng phục cao cấp, đồ cần xử lý cẩn thận và có hướng dẫn riêng.",
  },
];

const categories = [
  { id: "linen", name: "Chăn ga", description: "Ga giường, vỏ chăn, vỏ gối", defaultKg: 8 },
  { id: "towels", name: "Khăn", description: "Khăn tắm, khăn mặt, khăn hồ bơi", defaultKg: 12 },
  { id: "uniforms", name: "Đồng phục", description: "Đồng phục buồng phòng, lễ tân, bếp", defaultKg: 5 },
];

const addOnServices = [
  { id: "steam", name: "Là hơi", fee: 2500, note: "Làm phẳng, gấp gọn theo chuẩn khách sạn" },
  { id: "spot", name: "Tẩy điểm", fee: 3000, note: "Xử lý các vết bẩn khó như máu, dầu, rượu vang" },
  { id: "express", name: "Giao gấp", fee: 4000, note: "Ưu tiên xử lý và trả hàng sớm hơn SLA chuẩn" },
];

const cadenceOptions = [
  { id: "weekly", label: "Hàng tuần" },
  { id: "bi-weekly", label: "2 tuần/lần" },
];

const dayOptions = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
const slotOptions = ["08:00 - 10:00", "10:00 - 12:00", "14:00 - 16:00", "18:00 - 20:00"];

const promoCodes = {
  LUMYD10: { type: "percent", value: 10, label: "Giảm 10%" },
  HOTEL50: { type: "fixed", value: 50000, label: "Giảm 50.000đ" },
};

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VND`;
}

export default function NewOrder({ onNavigate, onCreateOrder }) {
  const [selectedLaundryId, setSelectedLaundryId] = useState(laundries[0].id);
  const [searchTerm, setSearchTerm] = useState("");
  const [radiusKm, setRadiusKm] = useState(10);
  const [minRating, setMinRating] = useState(4.5);
  const [scheduleMode, setScheduleMode] = useState("one-time");
  const [cadence, setCadence] = useState("weekly");
  const [dayOfWeek, setDayOfWeek] = useState("Thứ 2");
  const [pickupSlot, setPickupSlot] = useState(slotOptions[0]);
  const [returnSlot, setReturnSlot] = useState("Ngày hôm sau trước 18:00");
  const [specialInstructions, setSpecialInstructions] = useState(
    "Tách riêng khăn bẩn nặng, chụp ảnh nếu có hư hỏng, đồng phục gấp theo bộ phận.",
  );
  const [notice, setNotice] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [weights, setWeights] = useState(Object.fromEntries(categories.map((item) => [item.id, item.defaultKg])));
  const [selectedAddOns, setSelectedAddOns] = useState(["steam"]);

  const filteredLaundries = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    return laundries.filter((laundry) => {
      const matchesKeyword =
        !keyword ||
        laundry.name.toLowerCase().includes(keyword) ||
        laundry.badges.some((badge) => badge.toLowerCase().includes(keyword)) ||
        laundry.description.toLowerCase().includes(keyword);

      return matchesKeyword && laundry.distanceKm <= radiusKm && laundry.rating >= minRating;
    });
  }, [minRating, radiusKm, searchTerm]);

  const selectedLaundry =
    filteredLaundries.find((laundry) => laundry.id === selectedLaundryId) ||
    laundries.find((laundry) => laundry.id === selectedLaundryId) ||
    laundries[0];

  const totalWeight = Object.values(weights).reduce((sum, value) => sum + value, 0);
  const meetsMinimum = totalWeight >= 5;
  const baseAmount = totalWeight * selectedLaundry.baseRate;
  const addOnAmount = addOnServices
    .filter((item) => selectedAddOns.includes(item.id))
    .reduce((sum, item) => sum + item.fee * totalWeight, 0);
  const discountAmount = appliedPromo
    ? appliedPromo.type === "percent"
      ? Math.round(((baseAmount + addOnAmount) * appliedPromo.value) / 100)
      : appliedPromo.value
    : 0;
  const finalAmount = Math.max(0, baseAmount + addOnAmount - discountAmount);

  const updateWeight = (id, delta) => {
    setWeights((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
    setNotice("");
  };

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleApplyPromo = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromo(null);
      setNotice("Vui lòng nhập mã ưu đãi.");
      return;
    }

    if (!promoCodes[normalized]) {
      setAppliedPromo(null);
      setNotice("Mã ưu đãi không hợp lệ.");
      return;
    }

    setAppliedPromo(promoCodes[normalized]);
    setNotice(`Đã áp mã ${normalized}: ${promoCodes[normalized].label}.`);
  };

  const handleSubmit = () => {
    if (!meetsMinimum) {
      setNotice("Đơn tối thiểu là 5 kg. Vui lòng tăng số lượng trước khi đặt.");
      return;
    }

    onCreateOrder({
      laundry: selectedLaundry,
      totalItems: totalWeight,
      totalWeight,
      mainService: "Đặt đơn số lượng lớn",
      scheduleType: scheduleMode,
      recurrence:
        scheduleMode === "recurring"
          ? {
              cadence,
              dayOfWeek,
              pickupSlot,
              autoGeneration: "Tự tạo đơn trước 24 giờ theo lịch.",
            }
          : null,
      pickupTime: `${dayOfWeek} • ${pickupSlot}`,
      returnTime: returnSlot,
      note: specialInstructions,
      trackingStage: "confirmed",
      promoCode: appliedPromo ? promoCode.trim().toUpperCase() : null,
      addOns: addOnServices.filter((item) => selectedAddOns.includes(item.id)).map((item) => item.name),
      estimatedAmount: finalAmount,
      items: categories
        .map((item) => ({
          name: item.name,
          service: scheduleMode === "recurring" ? `Định kỳ ${cadence}` : "Đơn lẻ",
          declared: weights[item.id] || 0,
          actual: weights[item.id] || 0,
          unit: "kg",
        }))
        .filter((item) => item.declared > 0),
    });
  };

  return (
    <CustomerFrame currentPage="newOrder" title="Đặt Đơn Ngay" onNavigate={onNavigate}>
      <div className="order-layout">
        <div className="order-main">
          <section className="order-card">
            <div className="order-card__header">
              <div className="order-card__badge">1</div>
              <h3>Khối lượng đồ giặt</h3>
            </div>

            <div className="order-minimum-note">
              Đặt một đơn cho nhiều nhóm đồ cùng lúc. Đơn tối thiểu <strong>5 kg</strong>.
            </div>

            <div className="category-grid">
              {categories.map((item) => (
                <article className="category-card" key={item.id}>
                  <div className="category-card__head">
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.description}</p>
                    </div>
                    <div className="qty-control">
                      <button type="button" onClick={() => updateWeight(item.id, -1)}>
                        -
                      </button>
                      <span>{weights[item.id] || 0} kg</span>
                      <button type="button" onClick={() => updateWeight(item.id, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="order-card">
            <div className="order-card__header">
              <div className="order-card__badge">2</div>
              <h3>Chọn dịch vụ thêm</h3>
            </div>

            <div className="addon-list">
              {addOnServices.map((item) => (
                <button
                  className={`addon-item ${selectedAddOns.includes(item.id) ? "is-selected" : ""}`}
                  key={item.id}
                  type="button"
                  onClick={() => toggleAddOn(item.id)}
                >
                  <span className="addon-item__check">{selectedAddOns.includes(item.id) ? "✓" : ""}</span>
                  <div>
                    <strong>
                      {item.name} • {formatCurrency(item.fee)}/kg
                    </strong>
                    <p>{item.note}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="order-card">
            <div className="order-card__header">
              <div className="order-card__badge">3</div>
              <h3>Chọn lịch lấy và trả đồ</h3>
            </div>

            <div className="segmented-control">
              <button
                className={scheduleMode === "one-time" ? "is-active" : ""}
                type="button"
                onClick={() => setScheduleMode("one-time")}
              >
                Đơn lẻ
              </button>
              <button
                className={scheduleMode === "recurring" ? "is-active" : ""}
                type="button"
                onClick={() => setScheduleMode("recurring")}
              >
                Định kỳ
              </button>
            </div>

            <div className="schedule-builder">
              <label className="field">
                <span>Khung giờ lấy đồ</span>
                <select value={pickupSlot} onChange={(event) => setPickupSlot(event.target.value)}>
                  {slotOptions.map((slot) => (
                    <option key={slot}>{slot}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Thời gian trả dự kiến</span>
                <select value={returnSlot} onChange={(event) => setReturnSlot(event.target.value)}>
                  <option>Ngày hôm sau trước 18:00</option>
                  <option>Trong ngày trước 23:00</option>
                  <option>Trong 48 giờ</option>
                </select>
              </label>

              <label className="field">
                <span>Ngày lấy đồ</span>
                <select value={dayOfWeek} onChange={(event) => setDayOfWeek(event.target.value)}>
                  {dayOptions.map((day) => (
                    <option key={day}>{day}</option>
                  ))}
                </select>
              </label>
            </div>

            {scheduleMode === "recurring" ? (
              <>
                <div className="pill-row">
                  {cadenceOptions.map((item) => (
                    <button
                      className={`pill ${cadence === item.id ? "is-active" : ""}`}
                      key={item.id}
                      type="button"
                      onClick={() => setCadence(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="inline-note">Đơn sẽ được hệ thống tự tạo trước 24 giờ theo lịch đã chọn.</div>
              </>
            ) : (
              <div className="inline-note">Bạn đang tạo đơn một lần, không lặp lại theo lịch.</div>
            )}
          </section>

          <section className="order-card">
            <div className="order-card__header">
              <div className="order-card__badge">4</div>
              <h3>Chọn tiệm giặt</h3>
            </div>

            <div className="order-search">
              <label className="field">
                <span>Tìm tiệm giặt</span>
                <input
                  type="text"
                  value={searchTerm}
                  placeholder="Tìm theo tên tiệm, mô tả hoặc năng lực"
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>

              <div className="order-filters">
                <label className="field">
                  <span>Bán kính</span>
                  <select value={radiusKm} onChange={(event) => setRadiusKm(Number(event.target.value))}>
                    <option value={5}>5 km</option>
                    <option value={10}>10 km</option>
                    <option value={20}>20 km</option>
                    <option value={50}>50 km</option>
                  </select>
                </label>
                <label className="field">
                  <span>Đánh giá tối thiểu</span>
                  <select value={minRating} onChange={(event) => setMinRating(Number(event.target.value))}>
                    <option value={4.5}>4.5+</option>
                    <option value={4}>4.0+</option>
                    <option value={3.5}>3.5+</option>
                  </select>
                </label>
                <label className="field">
                  <span>Năng lực</span>
                  <select defaultValue="Tất cả">
                    <option>Tất cả</option>
                    <option>Trên 200 kg/ngày</option>
                    <option>Trên 500 kg/ngày</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="laundry-list">
              {filteredLaundries.map((laundry) => (
                <button
                  className={`laundry-option ${laundry.id === selectedLaundryId ? "is-selected" : ""}`}
                  key={laundry.id}
                  type="button"
                  onClick={() => setSelectedLaundryId(laundry.id)}
                >
                  <div className="laundry-option__head">
                    <div>
                      <strong>{laundry.name}</strong>
                      <span>
                        Đánh giá {laundry.rating} • Cách {laundry.distanceKm} km • {laundry.reviews} đánh giá
                      </span>
                    </div>
                    <div className="laundry-option__price">
                      <strong>{formatCurrency(laundry.baseRate)}/kg</strong>
                      <span>{laundry.capacity}</span>
                    </div>
                  </div>
                  <p>{laundry.description}</p>
                  <div className="laundry-option__tags">
                    {laundry.badges.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="provider-cert-list">
                    {laundry.certifications.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="order-card">
            <div className="order-card__header">
              <div className="order-card__badge">5</div>
              <h3>Ghi chú cho xưởng giặt</h3>
            </div>
            <textarea
              className="order-note"
              rows="5"
              value={specialInstructions}
              onChange={(event) => setSpecialInstructions(event.target.value)}
            />
          </section>
        </div>

        <aside className="order-summary">
          <h3>Tóm tắt đơn hàng</h3>
          <div className="summary-highlight">
            <strong>{totalWeight} kg</strong>
            <span>{meetsMinimum ? "Đủ điều kiện đặt đơn" : "Chưa đạt tối thiểu 5 kg"}</span>
          </div>
          <div className="order-summary__rows">
            <div>
              <span>Hình thức</span>
              <strong>{scheduleMode === "recurring" ? "Định kỳ" : "Đơn lẻ"}</strong>
            </div>
            <div>
              <span>Tiệm giặt</span>
              <strong>{selectedLaundry.name}</strong>
            </div>
            <div>
              <span>Lịch lấy đồ</span>
              <strong>
                {dayOfWeek} • {pickupSlot}
              </strong>
            </div>
            <div>
              <span>Dịch vụ thêm</span>
              <strong>
                {selectedAddOns.length
                  ? addOnServices
                      .filter((item) => selectedAddOns.includes(item.id))
                      .map((item) => item.name)
                      .join(", ")
                  : "Không chọn"}
              </strong>
            </div>
            <div>
              <span>Tiền giặt cơ bản</span>
              <strong>{formatCurrency(baseAmount)}</strong>
            </div>
            <div>
              <span>Phụ phí dịch vụ thêm</span>
              <strong>{formatCurrency(addOnAmount)}</strong>
            </div>
          </div>

          <div className="support-chat-form">
            <label className="field">
              <span>Mã ưu đãi</span>
              <input
                type="text"
                placeholder="VD: LUMYD10"
                value={promoCode}
                onChange={(event) => setPromoCode(event.target.value)}
              />
            </label>
            <button className="order-outline-btn" type="button" onClick={handleApplyPromo}>
              Áp mã
            </button>
          </div>

          <div className="order-summary__rows">
            <div>
              <span>Giảm giá</span>
              <strong>{formatCurrency(discountAmount)}</strong>
            </div>
            <div>
              <span>Tạm tính cuối</span>
              <strong>{formatCurrency(finalAmount)}</strong>
            </div>
          </div>

          {notice ? <div className="inline-note inline-note--error">{notice}</div> : null}
          <button className="order-summary__submit" type="button" onClick={handleSubmit}>
            Xác nhận đặt đơn
          </button>
        </aside>
      </div>
    </CustomerFrame>
  );
}
