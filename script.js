// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
        navList.classList.toggle("open");
    });
}

// 2. Interactive Menu Filter & Live Search
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("dish-search");
const menuRows = document.querySelectorAll("#menu-table tbody tr");

let currentCategory = "all";

function filterMenuRows() {
    let searchText = "";
    if (searchInput) {
        searchText = searchInput.value.trim().toLowerCase();
    }

    for (const row of menuRows) {
        const rowCategory = row.getAttribute("data-category");
        const rowText = row.textContent.toLowerCase();

        const matchesCategory = currentCategory === "all" || rowCategory === currentCategory;
        const matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;

        if (matchesCategory && matchesSearch) {
            row.classList.remove("hidden");
        } else {
            row.classList.add("hidden");
        }
    }
}

for (const btn of filterButtons) {
    btn.addEventListener("click", function (e) {
        for (const item of filterButtons) {
            item.classList.remove("active");
        }
        e.currentTarget.classList.add("active");
        currentCategory = e.currentTarget.getAttribute("data-category");
        filterMenuRows();
    });
}

if (searchInput) {
    searchInput.addEventListener("keydown", function () {
        setTimeout(filterMenuRows, 50);
    });
}

// 3. Classy Order Slip Modal & Direct WhatsApp Sender (+91 81308 52383)
const whatsappNumber = "918130852383";
const orderItems = [];

const headerPlateCount = document.getElementById("header-plate-count");
const heroTrayBtn = document.getElementById("hero-tray-btn");
const stickyOrderBar = document.getElementById("sticky-order-bar");
const stickyBarSummary = document.getElementById("sticky-bar-summary");
const orderModalBackdrop = document.getElementById("order-modal-backdrop");
const modalCartItems = document.getElementById("modal-cart-items");
const modalTotalAmount = document.getElementById("modal-total-amount");
const modalStatusMsg = document.getElementById("modal-status-msg");

function calculateTotals() {
    let totalCount = 0;
    let totalRupees = 0;

    for (const item of orderItems) {
        totalCount += item.qty;
        totalRupees += item.qty * item.price;
    }

    return { totalCount: totalCount, totalRupees: totalRupees };
}

function renderOrderSlip() {
    const totals = calculateTotals();

    if (headerPlateCount) {
        headerPlateCount.textContent = totals.totalCount;
    }
    if (heroTrayBtn) {
        heroTrayBtn.textContent = `View Order Slip (₹${totals.totalRupees})`;
    }
    if (stickyBarSummary) {
        stickyBarSummary.textContent = `${totals.totalCount} plate(s) selected • ₹${totals.totalRupees}`;
    }
    if (stickyOrderBar) {
        if (totals.totalCount > 0) {
            stickyOrderBar.classList.remove("hidden");
        } else {
            stickyOrderBar.classList.add("hidden");
        }
    }
    if (modalTotalAmount) {
        modalTotalAmount.textContent = `₹${totals.totalRupees}`;
    }

    if (!modalCartItems) {
        return;
    }

    modalCartItems.textContent = "";

    if (orderItems.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Your plate is empty. Tap Half or Full on any dish to add items.";
        modalCartItems.appendChild(emptyMsg);
        return;
    }

    for (let i = 0; i < orderItems.length; i++) {
        const item = orderItems[i];

        const rowDiv = document.createElement("div");
        rowDiv.className = "cart-item-row";

        const infoDiv = document.createElement("div");
        const titleStrong = document.createElement("strong");
        titleStrong.textContent = `${item.name} (${item.size})`;
        const priceSpan = document.createElement("span");
        priceSpan.className = "sticky-subtext";
        priceSpan.textContent = `₹${item.price} each`;
        infoDiv.appendChild(titleStrong);
        infoDiv.appendChild(priceSpan);

        const controlsDiv = document.createElement("div");
        controlsDiv.className = "qty-controls";

        const decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "qty-btn";
        decBtn.textContent = "-";
        decBtn.setAttribute("data-index", i);
        decBtn.setAttribute("data-action", "dec");

        const qtySpan = document.createElement("strong");
        qtySpan.textContent = item.qty;

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "qty-btn";
        incBtn.textContent = "+";
        incBtn.setAttribute("data-index", i);
        incBtn.setAttribute("data-action", "inc");

        controlsDiv.appendChild(decBtn);
        controlsDiv.appendChild(qtySpan);
        controlsDiv.appendChild(incBtn);

        rowDiv.appendChild(infoDiv);
        rowDiv.appendChild(controlsDiv);
        modalCartItems.appendChild(rowDiv);
    }
}

function addDishToOrder(name, size, price) {
    for (const item of orderItems) {
        if (item.name === name && item.size === size) {
            item.qty += 1;
            renderOrderSlip();
            return;
        }
    }

    orderItems.push({
        name: name,
        size: size,
        price: parseInt(price, 10),
        qty: 1
    });
    renderOrderSlip();
}

const addButtons = document.querySelectorAll("[data-name][data-price]");
for (const btn of addButtons) {
    btn.addEventListener("click", function (e) {
        const dishName = e.currentTarget.getAttribute("data-name");
        const dishSize = e.currentTarget.getAttribute("data-size");
        const dishPrice = e.currentTarget.getAttribute("data-price");
        addDishToOrder(dishName, dishSize, dishPrice);
    });
}

if (modalCartItems) {
    modalCartItems.addEventListener("click", function (e) {
        if (!e.target.classList.contains("qty-btn")) {
            return;
        }
        const index = parseInt(e.target.getAttribute("data-index"), 10);
        const action = e.target.getAttribute("data-action");

        if (action === "inc") {
            orderItems[index].qty += 1;
        } else if (action === "dec") {
            orderItems[index].qty -= 1;
            if (orderItems[index].qty <= 0) {
                orderItems.splice(index, 1);
            }
        }
        renderOrderSlip();
    });
}

function openOrderModal() {
    if (modalStatusMsg) {
        modalStatusMsg.textContent = "";
    }
    renderOrderSlip();
    if (orderModalBackdrop) {
        orderModalBackdrop.classList.remove("hidden");
    }
}

function closeOrderModal() {
    if (orderModalBackdrop) {
        orderModalBackdrop.classList.add("hidden");
    }
}

const openModalTriggers = ["open-plate-btn", "hero-tray-btn", "sticky-review-btn", "visit-review-btn", "banner-open-slip-btn"];
for (const id of openModalTriggers) {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener("click", openOrderModal);
    }
}

const closeModalBtn = document.getElementById("close-modal-btn");
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeOrderModal);
}

function clearAllOrderItems() {
    orderItems.length = 0;
    renderOrderSlip();
}

const clearTriggers = ["sticky-clear-btn", "clear-modal-btn"];
for (const id of clearTriggers) {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener("click", clearAllOrderItems);
    }
}

const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");
if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener("click", function () {
        if (orderItems.length === 0) {
            if (modalStatusMsg) {
                modalStatusMsg.textContent = "Please add at least one plate to your order slip first.";
            }
            return;
        }

        const totals = calculateTotals();
        const lines = ["*New Order — Tika Ram Chinese Corner (Karol Bagh)*", ""];

        for (const item of orderItems) {
            const subTotal = item.qty * item.price;
            lines.push(`• ${item.qty}x ${item.name} (${item.size}) — ₹${subTotal}`);
        }

        lines.push("", `*Total Payable: ₹${totals.totalRupees}*`);

        const custInput = document.getElementById("customer-name");
        const spiceInput = document.getElementById("spice-note");

        if (custInput && custInput.value.trim() !== "") {
            lines.push(`Customer / Pickup: ${custInput.value.trim()}`);
        }
        if (spiceInput && spiceInput.value.trim() !== "") {
            lines.push(`Spice Note: ${spiceInput.value.trim()}`);
        }

        const formattedText = lines.join("\n");
        const encodedText = formattedText.replace(/\n/g, "%0A").replace(/ /g, "%20");
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, "_blank");
    });
}
