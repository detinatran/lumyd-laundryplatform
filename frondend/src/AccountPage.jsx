import React, { useState } from "react";
import { CustomerFrame } from "./Dashboard.jsx";

const initialContact = {
  name: "Nguyen Thi Lan",
  role: "Quản lý vận hành",
  phone: "0243 942 7777",
  email: "ops.muongthanh@example.com",
};

const initialBranches = [
  {
    id: "branch-1",
    name: "Muong Thanh Grand Ha Noi Centre",
    address: "78 Phố Thợ Nhuộm, Hoàn Kiếm, Hà Nội",
    contactPerson: "Tran Van B",
    phone: "0243 942 7777",
    notes: "Điểm nhận chính cho chăn ga và khăn.",
    isDefault: true,
  },
  {
    id: "branch-2",
    name: "Muong Thanh Grand Ha Noi",
    address: "CC2 Bắc Linh Đàm, Hoàng Mai, Hà Nội",
    contactPerson: "Le Thi C",
    phone: "0236 3456 789",
    notes: "Cơ sở phụ, có khung giờ nhận buổi tối.",
    isDefault: false,
  },
];

const initialContracts = [
  {
    id: "contract-master",
    title: "Hợp đồng dịch vụ chính",
    provider: "Lumyd Hub Central",
    version: "v3.2",
    signedWith: "DocuSign",
    renewalDate: "2026-04-12",
    expiresInDays: 26,
    status: "Cảnh báo gia hạn trong 30 ngày",
  },
  {
    id: "contract-uniforms",
    title: "Phụ lục xử lý đồng phục",
    provider: "Prime Fabric Care",
    version: "v1.4",
    signedWith: "Adobe Sign",
    renewalDate: "2026-07-01",
    expiresInDays: 106,
    status: "Đang hiệu lực",
  },
];

const emptyBranch = {
  name: "",
  address: "",
  contactPerson: "",
  phone: "",
  notes: "",
};

function IconBox({ children }) {
  return <div className="account-section__icon">{children}</div>;
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4h2a2 2 0 0 1 2 2v10h-2v-1H6v1H4Zm2-3h2v-2H6v2Zm0-4h2v-2H6v2Zm0-4h2V8H6v2Zm4 8h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V8h-2v2Zm6 8h2v-2h-2v2Zm0-4h2v-2h-2v2Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6a2.5 2.5 0 0 0 0 5.5Z" />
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

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 15.4v3a1.6 1.6 0 0 1-1.8 1.6A15.8 15.8 0 0 1 4 6.8 1.6 1.6 0 0 1 5.6 5h3A1.6 1.6 0 0 1 10.2 6.3l.4 2.2a1.6 1.6 0 0 1-.5 1.5l-1.1 1a12.4 12.4 0 0 0 4 4l1-1.1a1.6 1.6 0 0 1 1.5-.5l2.2.4a1.6 1.6 0 0 1 1.3 1.6Z" />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h11l3 3v15H5V3Zm2 2v14h10V7.5L15.5 5H7Zm2 1h5v4H9V6Zm1 8h6v2h-6v-2Z" />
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

function ContactField({ label, name, value, onChange, type = "text" }) {
  return (
    <label className="account-field">
      <span>{label}</span>
      <input type={type} name={name} value={value} onChange={onChange} />
    </label>
  );
}

export default function AccountPage({ onNavigate }) {
  const [contact, setContact] = useState(initialContact);
  const [branches, setBranches] = useState(initialBranches);
  const [contracts, setContracts] = useState(initialContracts);
  const [draftBranch, setDraftBranch] = useState(emptyBranch);
  const [saveMessage, setSaveMessage] = useState("");

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContact((prev) => ({ ...prev, [name]: value }));
    setSaveMessage("");
  };

  const handleDraftChange = (event) => {
    const { name, value } = event.target;
    setDraftBranch((prev) => ({ ...prev, [name]: value }));
    setSaveMessage("");
  };

  const handleAddBranch = () => {
    if (!draftBranch.name || !draftBranch.address || !draftBranch.contactPerson || !draftBranch.phone) {
      setSaveMessage("Vui lòng nhập đủ thông tin cơ sở trước khi thêm.");
      return;
    }

    setBranches((prev) => [
      ...prev,
      {
        id: `branch-${Date.now()}`,
        ...draftBranch,
        isDefault: false,
      },
    ]);
    setDraftBranch(emptyBranch);
    setSaveMessage("Đã thêm cơ sở con vào tài khoản tổng.");
  };

  const handleSaveAll = () => {
    setSaveMessage("Đã lưu thông tin tài khoản, cơ sở và cấu hình báo cáo.");
  };

  const handleRenewContract = (contractId) => {
    setContracts((prev) =>
      prev.map((contract) =>
        contract.id === contractId ? { ...contract, expiresInDays: 120, status: "Đã gửi hồ sơ gia hạn để ký điện tử" } : contract,
      ),
    );
    setSaveMessage("Đã gửi hồ sơ gia hạn hợp đồng.");
  };

  return (
    <CustomerFrame currentPage="account" title="Tài Khoản" onNavigate={onNavigate}>
      <div className="account-page">
        <div className="account-page__header">
          <div>
            <h2>Quản lý nhiều cơ sở</h2>
            <p>Quản lý tài khoản tổng, các cơ sở con, báo cáo hợp nhất và hợp đồng dịch vụ.</p>
          </div>
          <button className="account-save-btn" type="button" onClick={handleSaveAll}>
            <SaveIcon />
            <span>Lưu thay đổi</span>
          </button>
        </div>

        <section className="account-card account-overview">
          <div className="account-overview__logo">
            <img className="account-overview__logo-image" src="/logo.jpg" alt="Lumyd" />
            <button type="button" aria-label="Cập nhật logo">
              <SaveIcon />
            </button>
          </div>
          <div className="account-overview__text">
            <h3>Tài khoản tổng Lumyd Hospitality</h3>
            <p>Mô hình tài khoản cha - con, theo dõi báo cáo tập trung</p>
            <span>Đang quản lý {branches.length} cơ sở và {contracts.length} hợp đồng đang hiệu lực.</span>
          </div>
        </section>

        <section className="account-card">
          <div className="account-section__title">
            <IconBox>
              <UserIcon />
            </IconBox>
            <div>
              <h3>Người liên hệ chính</h3>
              <p>Nhận thông báo vận hành, hóa đơn và gia hạn hợp đồng.</p>
            </div>
          </div>

          <div className="account-grid">
            <ContactField label="Họ và tên" name="name" value={contact.name} onChange={handleContactChange} />
            <ContactField label="Chức vụ" name="role" value={contact.role} onChange={handleContactChange} />
            <ContactField label="Số điện thoại" name="phone" value={contact.phone} onChange={handleContactChange} />
            <ContactField label="Email" name="email" type="email" value={contact.email} onChange={handleContactChange} />
          </div>
        </section>

        <section className="account-card">
          <div className="account-section__title">
            <IconBox>
              <BuildingIcon />
            </IconBox>
            <div>
              <h3>Báo cáo hợp nhất</h3>
              <p>Tổng quan vận hành của toàn bộ cơ sở trực thuộc tài khoản tổng.</p>
            </div>
          </div>

          <div className="reporting-grid">
            <article className="report-card">
              <strong>{branches.length}</strong>
              <span>Cơ sở hoạt động</span>
            </article>
            <article className="report-card">
              <strong>1,240 kg</strong>
              <span>Khối lượng tháng</span>
            </article>
            <article className="report-card">
              <strong>98.6%</strong>
              <span>Tỷ lệ đúng SLA</span>
            </article>
            <article className="report-card">
              <strong>3 yêu cầu</strong>
              <span>Đang chờ duyệt</span>
            </article>
          </div>
        </section>

        <section className="account-card">
          <div className="account-section__title">
            <IconBox>
              <PinIcon />
            </IconBox>
            <div>
              <h3>Danh sách cơ sở con</h3>
              <p>Thêm các khách sạn/cơ sở trực thuộc để quản lý đơn hàng tập trung.</p>
            </div>
          </div>

          <div className="account-branch-form">
            <ContactField label="Tên cơ sở" name="name" value={draftBranch.name} onChange={handleDraftChange} />
            <ContactField label="Địa chỉ" name="address" value={draftBranch.address} onChange={handleDraftChange} />
            <ContactField label="Người phụ trách" name="contactPerson" value={draftBranch.contactPerson} onChange={handleDraftChange} />
            <ContactField label="Số điện thoại" name="phone" value={draftBranch.phone} onChange={handleDraftChange} />
            <label className="account-field account-field--full">
              <span>Ghi chú vận hành</span>
              <textarea name="notes" rows="3" value={draftBranch.notes} onChange={handleDraftChange} />
            </label>
          </div>

          <button className="account-add-btn" type="button" onClick={handleAddBranch}>
            <PlusIcon />
            <span>Thêm cơ sở</span>
          </button>

          <div className="account-branch-list">
            {branches.map((branch) => (
              <article className="account-branch-card" key={branch.id}>
                <div className="account-branch-card__head">
                  <div className="account-branch-card__title">
                    <div className="account-branch-card__badge">
                      <BuildingIcon />
                    </div>
                    <div>
                      <h4>{branch.name}</h4>
                      {branch.isDefault ? <span className="account-default-pill">Cơ sở mặc định</span> : null}
                    </div>
                  </div>
                </div>

                <div className="account-branch-card__body">
                  <p>
                    <PinIcon />
                    <span>{branch.address}</span>
                  </p>
                  <p>
                    <UserIcon />
                    <span>{branch.contactPerson}</span>
                  </p>
                  <p>
                    <PhoneIcon />
                    <span>{branch.phone}</span>
                  </p>
                </div>

                {branch.notes ? <div className="account-branch-card__note">{branch.notes}</div> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="account-card">
          <div className="account-section__title">
            <IconBox>
              <SaveIcon />
            </IconBox>
            <div>
              <h3>Quản lý hợp đồng</h3>
              <p>Lưu phiên bản hợp đồng, theo dõi ký điện tử và cảnh báo gia hạn trước 30 ngày.</p>
            </div>
          </div>

          <div className="contract-grid">
            {contracts.map((contract) => (
              <article className="contract-card" key={contract.id}>
                <div className="contract-card__head">
                  <div>
                    <h4>{contract.title}</h4>
                    <span>{contract.provider}</span>
                  </div>
                  <span className={`wallet-pill wallet-pill--${contract.expiresInDays <= 30 ? "processing" : "done"}`}>
                    {contract.status}
                  </span>
                </div>
                <div className="contract-card__meta">
                  <div>
                    <strong>Phiên bản</strong>
                    <span>{contract.version}</span>
                  </div>
                  <div>
                    <strong>Nền tảng ký</strong>
                    <span>{contract.signedWith}</span>
                  </div>
                  <div>
                    <strong>Ngày gia hạn</strong>
                    <span>{contract.renewalDate}</span>
                  </div>
                </div>
                <div className="inline-note">
                  {contract.expiresInDays <= 30
                    ? `Cảnh báo: còn ${contract.expiresInDays} ngày tới hạn`
                    : `Còn ${contract.expiresInDays} ngày trước khi cần gia hạn`}
                </div>
                <button className="account-add-btn" type="button" onClick={() => handleRenewContract(contract.id)}>
                  <SaveIcon />
                  <span>Gửi gia hạn / ký điện tử</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {saveMessage ? <div className="account-status">{saveMessage}</div> : null}
      </div>
    </CustomerFrame>
  );
}
