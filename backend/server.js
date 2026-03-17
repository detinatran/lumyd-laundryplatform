import http from "node:http";
import { URL } from "node:url";
import { db, nextId } from "./data.js";

const PORT = process.env.PORT || 4000;

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function sendNoContent(res) {
  res.writeHead(204, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end();
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";

    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("Payload too large"));
      }
    });

    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });

    req.on("error", reject);
  });
}

function notFound(res) {
  sendJson(res, 404, { message: "Endpoint not found" });
}

function formatCurrency(value) {
  const sign = value < 0 ? "- " : value > 0 ? "+ " : "";
  return `${sign}${Math.abs(value).toLocaleString("vi-VN")} VND`;
}

function validateBranch(payload) {
  if (!payload.name || !payload.address || !payload.contactPerson || !payload.phone) {
    return "name, address, contactPerson, phone are required";
  }
  return null;
}

function buildDashboardStats() {
  return [
    { label: "Dang xu ly", value: String(db.orders.filter((order) => order.statusKey === "washing").length), tone: "blue" },
    { label: "Can xac nhan", value: String(db.orders.filter((order) => order.statusKey === "pending").length), tone: "amber" },
    { label: "Sap giao", value: String(db.orders.filter((order) => order.statusKey !== "done").length), tone: "green" },
  ];
}

function buildDashboardAlerts() {
  return [
    {
      title: "Xuong giat bao cao do hu hong",
      text: "Phat hien 2 khan tam bi rach va 1 vo goi bi o vang khong the tay tai don hang #10293.",
      time: "10 phut truoc",
      tone: "danger",
      action: "Xem chi tiet & Xac nhan",
    },
    {
      title: "Shipper da lay do",
      text: "Tai xe Nguyen Van A da nhan thanh cong 5 bao do giat tu sanh chinh.",
      time: "1 gio truoc",
      tone: "info",
    },
    {
      title: "Don hang hoan thanh",
      text: "Don hang #10280 da duoc giao tra thanh cong. Hoa don da duoc cap nhat vao muc thanh toan.",
      time: "2 gio truoc",
      tone: "success",
    },
  ];
}

function buildWalletData() {
  const pendingOrders = db.orders.filter((order) => order.statusKey !== "done");
  const pendingTransactions = pendingOrders.map((order, index) => ({
    id: `pending-${order.id}`,
    title: `Chi phi cho thanh toan ${order.code}`,
    time: order.date,
    type: "Tam giu chi phi don hang",
    amount: -(order.totalItems * (12000 + index * 500)),
    status: order.statusKey === "pending" ? "Cho xac nhan" : "Tam tinh",
    statusKey: order.statusKey === "pending" ? "pending" : "processing",
    invoice: "Se phat hanh",
  }));

  const transactions = [...pendingTransactions, ...db.wallet.baseTransactions].map((item) => ({
    ...item,
    formattedAmount: formatCurrency(item.amount),
  }));

  const pendingTotal = pendingTransactions.reduce((sum, item) => sum + Math.abs(item.amount), 0);
  const spentTotal = transactions
    .filter((item) => item.amount < 0)
    .reduce((sum, item) => sum + Math.abs(item.amount), 0);

  return {
    balance: db.wallet.balance,
    formattedBalance: `${db.wallet.balance.toLocaleString("vi-VN")} VND`,
    pendingTotal,
    formattedPendingTotal: `${pendingTotal.toLocaleString("vi-VN")} VND`,
    spentTotal,
    formattedSpentTotal: `${spentTotal.toLocaleString("vi-VN")} VND`,
    weeklyChart: db.wallet.weeklyChart,
    transactions,
  };
}

function formatPartnerRate(partner) {
  return {
    ...partner,
    formattedPrice: `${partner.price.toLocaleString("vi-VN")}đ / ${partner.unit}`,
  };
}

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    notFound(res);
    return;
  }

  if (req.method === "OPTIONS") {
    sendNoContent(res);
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const { method } = req;

  try {
    if (method === "GET" && path === "/api/health") {
      sendJson(res, 200, { status: "ok", timestamp: new Date().toISOString() });
      return;
    }

    if (method === "GET" && path === "/api/content") {
      sendJson(res, 200, { data: db.content });
      return;
    }

    if (method === "GET" && path === "/api/content/home") {
      sendJson(res, 200, { data: db.content.home });
      return;
    }

    if (method === "GET" && path === "/api/content/about") {
      sendJson(res, 200, { data: db.content.about });
      return;
    }

    if (method === "GET" && path === "/api/content/services") {
      sendJson(res, 200, { data: db.content.services });
      return;
    }

    if (method === "GET" && path === "/api/content/contact") {
      sendJson(res, 200, { data: db.content.contact });
      return;
    }

    if (method === "GET" && path === "/api/footer") {
      sendJson(res, 200, { data: db.content.footerGroups });
      return;
    }

    if (method === "POST" && path === "/api/contact-requests") {
      const payload = await parseBody(req);
      if (!payload.name || !payload.email || !payload.phone || !payload.message) {
        sendJson(res, 400, { message: "name, email, phone, message are required" });
        return;
      }

      const item = {
        id: nextId("contact", db.contactRequests),
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
        createdAt: new Date().toISOString(),
      };
      db.contactRequests.unshift(item);
      sendJson(res, 201, { message: "Contact request submitted", data: item });
      return;
    }

    if (method === "POST" && path === "/api/auth/register") {
      const payload = await parseBody(req);
      if (!payload.businessName || !payload.representative || !payload.phone || !payload.email || !payload.password) {
        sendJson(res, 400, {
          message: "businessName, representative, phone, email, password are required",
        });
        return;
      }

      const existingUser = db.auth.users.find((user) => user.email === payload.email);
      if (existingUser) {
        sendJson(res, 409, { message: "Email already exists" });
        return;
      }

      const user = {
        id: nextId("user", db.auth.users),
        businessName: payload.businessName,
        representative: payload.representative,
        phone: payload.phone,
        email: payload.email,
        password: payload.password,
        role: payload.role || "Quan ly kho",
      };

      db.auth.users.push(user);
      sendJson(res, 201, {
        message: "Register success",
        data: {
          id: user.id,
          businessName: user.businessName,
          representative: user.representative,
          phone: user.phone,
          email: user.email,
          role: user.role,
        },
      });
      return;
    }

    if (method === "POST" && path === "/api/auth/login") {
      const payload = await parseBody(req);
      const user = db.auth.users.find(
        (item) => item.email === payload.identifier || item.phone === payload.identifier,
      );

      if (!user || user.password !== payload.password) {
        sendJson(res, 401, { message: "Invalid credentials" });
        return;
      }

      sendJson(res, 200, {
        message: "Login success",
        data: {
          token: `mock-token-${user.id}`,
          user: {
            id: user.id,
            businessName: user.businessName,
            representative: user.representative,
            phone: user.phone,
            email: user.email,
            role: user.role,
          },
        },
      });
      return;
    }

    if (method === "GET" && path === "/api/dashboard/overview") {
      sendJson(res, 200, {
        data: {
          stats: buildDashboardStats(),
          alerts: buildDashboardAlerts(),
          account: {
            businessName: db.account.businessName,
            role: db.account.contact.role,
          },
        },
      });
      return;
    }

    if (method === "GET" && path === "/api/laundries") {
      const district = (url.searchParams.get("district") || "").trim().toLowerCase();
      const keyword = (url.searchParams.get("q") || "").trim().toLowerCase();
      const data = db.laundries.filter((item) => {
        const okDistrict = !district || item.district.toLowerCase().includes(district);
        const okKeyword =
          !keyword ||
          item.name.toLowerCase().includes(keyword) ||
          item.description.toLowerCase().includes(keyword) ||
          item.tags.some((tag) => tag.toLowerCase().includes(keyword));
        return okDistrict && okKeyword;
      });
      sendJson(res, 200, { data, total: data.length });
      return;
    }

    if (method === "GET" && path === "/api/order-catalog") {
      sendJson(res, 200, { data: db.orderCatalog });
      return;
    }

    if (method === "GET" && path === "/api/orders") {
      const status = url.searchParams.get("status");
      const data = status && status !== "all" ? db.orders.filter((item) => item.statusKey === status) : db.orders;
      sendJson(res, 200, { data, total: data.length });
      return;
    }

    if (method === "GET" && path.startsWith("/api/orders/")) {
      const orderId = path.split("/").pop();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) {
        notFound(res);
        return;
      }
      sendJson(res, 200, { data: order });
      return;
    }

    if (method === "POST" && path === "/api/orders") {
      const payload = await parseBody(req);
      if (!payload.totalItems || !payload.mainService || !Array.isArray(payload.items) || payload.items.length === 0) {
        sendJson(res, 400, { message: "totalItems, mainService and items are required" });
        return;
      }

      const nextNumber = 90 + db.orders.length;
      const code = `#ORD-2023-${String(nextNumber).padStart(3, "0")}`;
      const order = {
        id: code.toLowerCase().replace("#", ""),
        code,
        date: "Hom nay · 14:00",
        status: "Can xac nhan",
        statusKey: "pending",
        totalItems: payload.totalItems,
        mainService: payload.mainService,
        pickupTime: payload.pickupTime || "Hom nay, 14:00",
        returnTime: payload.returnTime || "Ngay mai, 10:00",
        laundry: payload.laundry || null,
        note: payload.note || "",
        timeline: [
          {
            time: "Hom nay, 14:00",
            title: "Tao don hang",
            text: `Don hang da duoc tao voi ${payload.totalItems} mon va dang cho xuong xac nhan.`,
            done: true,
          },
          {
            time: payload.pickupTime || "Hom nay, 14:00",
            title: "Shipper se lay hang",
            text: `Tiem ${payload.laundry?.name || "duoc chon"} se den lay hang theo lich da dat.`,
            done: false,
          },
        ],
        items: payload.items,
      };

      db.orders.unshift(order);
      sendJson(res, 201, { message: "Order created", data: order });
      return;
    }

    if (method === "PATCH" && path.endsWith("/status") && path.startsWith("/api/orders/")) {
      const orderId = path.split("/")[3];
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) {
        notFound(res);
        return;
      }

      const payload = await parseBody(req);
      if (!payload.status || !payload.statusKey) {
        sendJson(res, 400, { message: "status and statusKey are required" });
        return;
      }

      order.status = payload.status;
      order.statusKey = payload.statusKey;
      sendJson(res, 200, { message: "Order status updated", data: order });
      return;
    }

    if (method === "GET" && path === "/api/wallet/overview") {
      sendJson(res, 200, { data: buildWalletData() });
      return;
    }

    if (method === "GET" && path === "/api/wallet/transactions") {
      sendJson(res, 200, { data: buildWalletData().transactions });
      return;
    }

    if (method === "GET" && path === "/api/wallet/chart") {
      sendJson(res, 200, { data: db.wallet.weeklyChart });
      return;
    }

    if (method === "GET" && path === "/api/account") {
      sendJson(res, 200, { data: db.account });
      return;
    }

    if (method === "PUT" && path === "/api/account") {
      const payload = await parseBody(req);
      const contact = payload.contact || {};
      db.account = {
        ...db.account,
        businessName: payload.businessName || db.account.businessName,
        accountType: payload.accountType || db.account.accountType,
        logoText: payload.logoText || db.account.logoText,
        contact: {
          ...db.account.contact,
          ...contact,
        },
      };
      sendJson(res, 200, { message: "Account updated", data: db.account });
      return;
    }

    if (method === "GET" && path === "/api/branches") {
      sendJson(res, 200, { data: db.branches });
      return;
    }

    if (method === "POST" && path === "/api/branches") {
      const payload = await parseBody(req);
      const error = validateBranch(payload);
      if (error) {
        sendJson(res, 400, { message: error });
        return;
      }

      const branch = {
        id: nextId("branch", db.branches),
        name: payload.name,
        address: payload.address,
        contactPerson: payload.contactPerson,
        phone: payload.phone,
        notes: payload.notes || "",
        isDefault: db.branches.length === 0,
      };

      db.branches.push(branch);
      sendJson(res, 201, { message: "Branch created", data: branch });
      return;
    }

    if (method === "PUT" && path.startsWith("/api/branches/")) {
      const branchId = path.split("/").pop();
      const branch = db.branches.find((item) => item.id === branchId);
      if (!branch) {
        notFound(res);
        return;
      }

      const payload = await parseBody(req);
      const error = validateBranch({ ...branch, ...payload });
      if (error) {
        sendJson(res, 400, { message: error });
        return;
      }

      Object.assign(branch, {
        name: payload.name,
        address: payload.address,
        contactPerson: payload.contactPerson,
        phone: payload.phone,
        notes: payload.notes || "",
      });

      sendJson(res, 200, { message: "Branch updated", data: branch });
      return;
    }

    if (method === "PATCH" && path.endsWith("/default") && path.startsWith("/api/branches/")) {
      const branchId = path.split("/")[3];
      const branch = db.branches.find((item) => item.id === branchId);
      if (!branch) {
        notFound(res);
        return;
      }

      db.branches = db.branches.map((item) => ({
        ...item,
        isDefault: item.id === branchId,
      }));

      sendJson(res, 200, { message: "Default branch updated", data: db.branches });
      return;
    }

    if (method === "DELETE" && path.startsWith("/api/branches/")) {
      const branchId = path.split("/").pop();
      const index = db.branches.findIndex((item) => item.id === branchId);
      if (index === -1) {
        notFound(res);
        return;
      }

      const [removed] = db.branches.splice(index, 1);
      if (!db.branches.some((item) => item.isDefault) && db.branches[0]) {
        db.branches[0].isDefault = true;
      }

      sendJson(res, 200, { message: "Branch deleted", data: removed });
      return;
    }

    if (method === "GET" && path === "/api/partner-rates") {
      const query = (url.searchParams.get("q") || "").trim().toLowerCase();
      const data = db.partnerRates
        .filter((partner) => {
          if (!query) {
            return true;
          }
          return (
            partner.name.toLowerCase().includes(query) ||
            partner.service.toLowerCase().includes(query) ||
            partner.note.toLowerCase().includes(query)
          );
        })
        .map(formatPartnerRate);
      sendJson(res, 200, { data, total: data.length });
      return;
    }

    if (method === "GET" && path === "/api/complaints") {
      sendJson(res, 200, { data: db.complaints });
      return;
    }

    if (method === "POST" && path === "/api/complaints") {
      const payload = await parseBody(req);
      if (!payload.orderId || !payload.orderCode || !payload.description) {
        sendJson(res, 400, { message: "orderId, orderCode, description are required" });
        return;
      }

      const complaint = {
        id: nextId("cmp", db.complaints),
        orderId: payload.orderId,
        orderCode: payload.orderCode,
        issueType: payload.issueType || "khac",
        description: payload.description,
        attachmentNames: Array.isArray(payload.attachmentNames) ? payload.attachmentNames : [],
        status: "tiep_nhan",
        createdAt: new Date().toISOString(),
      };

      db.complaints.unshift(complaint);
      sendJson(res, 201, { message: "Complaint submitted", data: complaint });
      return;
    }

    notFound(res);
  } catch (error) {
    sendJson(res, 500, { message: error.message || "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
