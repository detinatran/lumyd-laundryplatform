import React, { useMemo, useState } from "react";
import { CustomerFrame } from "./Dashboard.jsx";

const trackingFlow = [
  { key: "confirmed", label: "Đã xác nhận" },
  { key: "dispatched", label: "Đã điều phối" },
  { key: "picked_up", label: "Đã lấy hàng" },
  { key: "in_process", label: "Đang xử lý" },
  { key: "out_for_delivery", label: "Đang giao trả" },
  { key: "delivered", label: "Đã giao xong" },
];

function getTrackingStage(order) {
  if (order.trackingStage) return order.trackingStage;
  if (order.statusKey === "done") return "delivered";
  if (order.statusKey === "washing") return "in_process";
  return "confirmed";
}

function getStatusMeta(stage) {
  if (stage === "confirmed") return { text: "Chờ điều phối", key: "pending" };
  if (stage === "dispatched" || stage === "picked_up") return { text: "Đang trung chuyển", key: "transit" };
  if (stage === "in_process") return { text: "Đang xử lý", key: "washing" };
  if (stage === "out_for_delivery") return { text: "Đang giao trả", key: "delivery" };
  return { text: "Đã giao xong", key: "done" };
}

function getNextStage(stage) {
  const index = trackingFlow.findIndex((item) => item.key === stage);
  if (index < 0 || index === trackingFlow.length - 1) return null;
  return trackingFlow[index + 1].key;
}

function buildEvents(order) {
  const currentIndex = trackingFlow.findIndex((item) => item.key === getTrackingStage(order));
  return trackingFlow.map((stage, index) => ({
    ...stage,
    done: index <= currentIndex,
    description:
      stage.key === "confirmed"
        ? "Đơn đã được tiếp nhận và khóa để vận hành."
        : stage.key === "dispatched"
          ? "Tài xế đã được điều phối và thông báo cho xưởng."
          : stage.key === "picked_up"
            ? "Đồ giặt đã được lấy từ cơ sở của khách hàng."
            : stage.key === "in_process"
              ? "Xưởng đang giặt, phân loại và kiểm đếm thực tế."
              : stage.key === "out_for_delivery"
                ? "Đơn đang trên đường giao trả về cơ sở."
                : "Khách hàng đã nhận đủ đơn hàng.",
  }));
}

function formatValue(item, field) {
  const value = item[field];
  return item.unit === "kg" ? `${value} kg` : `${value}`;
}

export default function OrderManagement({ onNavigate, orders }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id ?? null);
  const [overrides, setOverrides] = useState({});

  const hydratedOrders = useMemo(
    () =>
      orders.map((order) => {
        const override = overrides[order.id] || {};
        const trackingStage = override.trackingStage || getTrackingStage(order);
        const statusMeta = getStatusMeta(trackingStage);
        return {
          ...order,
          ...override,
          trackingStage,
          status: override.status || statusMeta.text,
          statusKey: override.statusKey || statusMeta.key,
          liveLatency: override.liveLatency || "1.8 giây",
          liveEvents: buildEvents({ ...order, ...override, trackingStage }),
        };
      }),
    [orders, overrides],
  );

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") return hydratedOrders;
    if (statusFilter === "recurring") return hydratedOrders.filter((order) => order.scheduleType === "recurring" || order.recurrence);
    if (statusFilter === "active") return hydratedOrders.filter((order) => order.statusKey !== "done");
    return hydratedOrders.filter((order) => order.statusKey === statusFilter);
  }, [hydratedOrders, statusFilter]);

  const selectedOrder =
    filteredOrders.find((order) => order.id === selectedOrderId) || filteredOrders[0] || hydratedOrders[0] || null;

  const handleAdvanceStage = () => {
    if (!selectedOrder) return;
    const nextStage = getNextStage(selectedOrder.trackingStage);
    if (!nextStage) return;
    const statusMeta = getStatusMeta(nextStage);
    setOverrides((prev) => ({
      ...prev,
      [selectedOrder.id]: {
        ...prev[selectedOrder.id],
        trackingStage: nextStage,
        status: statusMeta.text,
        statusKey: statusMeta.key,
        liveLatency: "1.2 giây",
      },
    }));
  };

  const nextStage = selectedOrder ? getNextStage(selectedOrder.trackingStage) : null;

  return (
    <CustomerFrame currentPage="orders" title="Quản Lý Đơn Hàng" onNavigate={onNavigate}>
      <div className="orders-page">
        <div className="orders-page__header">
          <div>
            <h2>Theo dõi đơn hàng thời gian thực</h2>
            <p>Theo dõi tiến độ đơn hàng theo từng chặng vận hành.</p>
          </div>
          <button className="orders-create-btn" type="button" onClick={() => onNavigate("newOrder")}>
            + Tạo đơn mới
          </button>
        </div>

        <section className="orders-filters">
          <label className="field">
            <span>Lọc đơn</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">Tất cả</option>
              <option value="active">Đang hoạt động</option>
              <option value="pending">Chờ điều phối</option>
              <option value="washing">Đang xử lý</option>
              <option value="done">Đã giao xong</option>
              <option value="recurring">Đơn định kỳ</option>
            </select>
          </label>
          <div className="inline-note">Luồng trạng thái: Đã xác nhận → Đã điều phối → Đã lấy hàng → Đang xử lý → Đang giao trả → Đã giao xong</div>
        </section>

        <div className="orders-layout">
          <div className="orders-list">
            {filteredOrders.map((order) => (
              <button
                className={`order-list-card ${selectedOrder?.id === order.id ? "is-selected" : ""}`}
                key={order.id}
                type="button"
                onClick={() => setSelectedOrderId(order.id)}
              >
                <div className="order-list-card__head">
                  <div>
                    <strong>{order.code}</strong>
                    <p>{order.date}</p>
                  </div>
                  <span className={`order-status order-status--${order.statusKey}`}>{order.status}</span>
                </div>
                <p>
                  {order.totalWeight ? `${order.totalWeight} kg` : `${order.totalItems} món`} • {order.mainService}
                </p>
                {order.scheduleType === "recurring" || order.recurrence ? (
                  <div className="pill-row">
                    <span className="pill is-active">Định kỳ</span>
                  </div>
                ) : null}
              </button>
            ))}
          </div>

          <div className="order-detail">
            {selectedOrder ? (
              <>
                <div className="order-detail__head">
                  <div>
                    <h3>{selectedOrder.code}</h3>
                    <div className="inline-note">
                      Luồng cập nhật trực tiếp • độ trễ hiện tại <strong>{selectedOrder.liveLatency}</strong>
                    </div>
                  </div>
                  <div className="order-detail__actions">
                    <span className={`order-status order-status--${selectedOrder.statusKey}`}>{selectedOrder.status}</span>
                    <button className="order-download" type="button">
                      Tải biên bản
                    </button>
                  </div>
                </div>

                <section className="tracking-flow">
                  {selectedOrder.liveEvents.map((event) => (
                    <article
                      className={`tracking-step ${
                        event.key === selectedOrder.trackingStage ? "is-active" : event.done ? "is-done" : ""
                      }`}
                      key={event.key}
                    >
                      <strong>{event.label}</strong>
                      <p>{event.description}</p>
                    </article>
                  ))}
                </section>

                <section className="live-feed">
                  <div className="live-feed__head">
                    <h4>Nhật ký vận hành</h4>
                    {nextStage ? (
                      <button className="btn btn--primary" type="button" onClick={handleAdvanceStage}>
                        Chuyển sang {trackingFlow.find((item) => item.key === nextStage)?.label}
                      </button>
                    ) : null}
                  </div>
                  {selectedOrder.liveEvents.map((event) => (
                    <div className={`live-feed__item ${event.done ? "is-done" : ""}`} key={event.key}>
                      <strong>{event.label}</strong>
                      <span>{event.done ? "Đã ghi nhận" : "Đang chờ cập nhật"}</span>
                    </div>
                  ))}
                </section>

                <section className="order-items-table">
                  <h4>Chi tiết khối lượng</h4>
                  <div className="order-table">
                    <div className="order-table__head">
                      <span>Nhóm đồ</span>
                      <span>Dịch vụ</span>
                      <span>Khai báo</span>
                      <span>Thực nhận</span>
                    </div>
                    {selectedOrder.items.map((item) => (
                      <div className="order-table__row" key={`${selectedOrder.id}-${item.name}`}>
                        <span>{item.name}</span>
                        <span>{item.service}</span>
                        <span>{formatValue(item, "declared")}</span>
                        <strong>{formatValue(item, "actual")}</strong>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <div className="order-empty">Không có đơn phù hợp với bộ lọc hiện tại.</div>
            )}
          </div>
        </div>
      </div>
    </CustomerFrame>
  );
}
