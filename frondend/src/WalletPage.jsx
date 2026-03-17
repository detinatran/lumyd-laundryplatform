import React, { useMemo, useState } from "react";
import { CustomerFrame } from "./Dashboard.jsx";

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VND`;
}

export default function WalletPage({ onNavigate, orders }) {
  const invoices = useMemo(() => {
    const currentMonthAmount = orders.reduce((sum, order, index) => {
      const weight = order.totalWeight || order.totalItems || 0;
      return sum + weight * (13000 + index * 500);
    }, 0);

    return [
      {
        id: "inv-2026-03",
        period: "Tháng 03/2026",
        issueDate: "01/03/2026",
        dueDate: "03/03/2026",
        status: "Lên lịch thử lại D+3",
        statusKey: "processing",
        amount: currentMonthAmount,
        autoCharge: "Thanh toán tự động thất bại 1 lần. Sẽ thử lại ở D+3 và D+7.",
        export: "PDF + XML ISO 20022",
        lines: orders.map((order, index) => ({
          id: `${order.id}-line`,
          label: `${order.code} • ${order.mainService}`,
          quantity: `${order.totalWeight || order.totalItems || 0} ${order.totalWeight ? "kg" : "món"}`,
          rate: formatCurrency(13000 + index * 500),
          total: formatCurrency((order.totalWeight || order.totalItems || 0) * (13000 + index * 500)),
        })),
      },
      {
        id: "inv-2026-02",
        period: "Tháng 02/2026",
        issueDate: "01/02/2026",
        dueDate: "01/02/2026",
        status: "Đã tự động thanh toán",
        statusKey: "done",
        amount: 18450000,
        autoCharge: "Hệ thống đã trừ tiền thành công vào ngày 01 hàng tháng.",
        export: "PDF + XML ISO 20022",
        lines: [
          {
            id: "feb-ops",
            label: "Gói định kỳ tháng",
            quantity: "1 chu kỳ",
            rate: formatCurrency(18450000),
            total: formatCurrency(18450000),
          },
        ],
      },
    ];
  }, [orders]);

  const [selectedInvoiceId, setSelectedInvoiceId] = useState(invoices[0]?.id ?? null);
  const selectedInvoice = invoices.find((invoice) => invoice.id === selectedInvoiceId) || invoices[0];
  const totalOutstanding = invoices
    .filter((invoice) => invoice.statusKey !== "done")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <CustomerFrame currentPage="wallet" title="Ví Và Thanh Toán" onNavigate={onNavigate}>
      <div className="wallet-page">
        <div className="wallet-page__header">
          <div>
            <h2>Hóa đơn thanh toán tự động</h2>
            <p>Hệ thống tạo hóa đơn chi tiết vào ngày 01 hằng tháng và quản lý thử thanh toán lại tự động.</p>
          </div>
          <button className="wallet-report-btn" type="button">
            Xuất bộ chứng từ
          </button>
        </div>

        <div className="invoice-grid">
          <section className="invoice-card invoice-card--summary">
            <span>Công nợ đang chờ xử lý</span>
            <strong>{formatCurrency(totalOutstanding)}</strong>
            <p>Hóa đơn tháng được tạo tự động vào ngày đầu tiên của tháng.</p>
            <div className="wallet-balance-card__actions">
              <button type="button">Tải PDF</button>
              <button type="button">Tải XML</button>
            </div>
          </section>

          <section className="invoice-card">
            <div className="invoice-card__header">
              <h3>Quy tắc thanh toán</h3>
            </div>
            <div className="invoice-rule-list">
              <div>
                <strong>Ngày tạo hóa đơn</strong>
                <span>Ngày 01 hằng tháng</span>
              </div>
              <div>
                <strong>Tự động thu tiền</strong>
                <span>Thử lại ở D+3 và D+7 nếu thất bại</span>
              </div>
              <div>
                <strong>Định dạng xuất</strong>
                <span>PDF + XML chuẩn ISO 20022</span>
              </div>
            </div>
          </section>
        </div>

        <section className="wallet-transactions">
          <h3>Danh sách hóa đơn</h3>
          <div className="wallet-table">
            <div className="wallet-table__head">
              <span>Kỳ hóa đơn</span>
              <span>Ngày phát hành</span>
              <span>Số tiền</span>
              <span>Trạng thái</span>
              <span>Tệp xuất</span>
            </div>
            {invoices.map((invoice) => (
              <button
                className={`wallet-table__row wallet-table__row--button ${
                  selectedInvoice.id === invoice.id ? "is-selected" : ""
                }`}
                key={invoice.id}
                type="button"
                onClick={() => setSelectedInvoiceId(invoice.id)}
              >
                <div>
                  <strong>{invoice.period}</strong>
                  <p>{invoice.autoCharge}</p>
                </div>
                <span>{invoice.issueDate}</span>
                <strong>{formatCurrency(invoice.amount)}</strong>
                <span className={`wallet-pill wallet-pill--${invoice.statusKey}`}>{invoice.status}</span>
                <span>{invoice.export}</span>
              </button>
            ))}
          </div>
        </section>

        {selectedInvoice ? (
          <section className="invoice-card">
            <div className="invoice-card__header">
              <h3>Chi tiết {selectedInvoice.period}</h3>
              <span className={`wallet-pill wallet-pill--${selectedInvoice.statusKey}`}>{selectedInvoice.status}</span>
            </div>
            <div className="invoice-meta">
              <div>
                <strong>Ngày phát hành</strong>
                <span>{selectedInvoice.issueDate}</span>
              </div>
              <div>
                <strong>Hạn thanh toán</strong>
                <span>{selectedInvoice.dueDate}</span>
              </div>
              <div>
                <strong>Ghi chú thu tiền</strong>
                <span>{selectedInvoice.autoCharge}</span>
              </div>
            </div>
            <div className="invoice-lines">
              {selectedInvoice.lines.map((line) => (
                <div className="invoice-line" key={line.id}>
                  <div>
                    <strong>{line.label}</strong>
                    <span>{line.quantity}</span>
                  </div>
                  <span>{line.rate}</span>
                  <strong>{line.total}</strong>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </CustomerFrame>
  );
}
