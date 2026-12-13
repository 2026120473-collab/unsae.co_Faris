
/* =====================================================
   UNSAE.CO — APPLICATION JAVASCRIPT
   Main application logic
===================================================== */


/* =====================================================
   01. STORAGE CONFIGURATION
===================================================== */

const STORAGE_KEYS = {
    auth: "unsaeLoggedIn",
    user: "unsaeUser",
    products: "unsaeProducts",
    orders: "unsaeOrders",
    customers: "unsaeCustomers",
    settings: "unsaeSettings",
    remember: "unsaeRemember"
};


/* =====================================================
   02. SAMPLE BUSINESS DATA
===================================================== */

const sampleProducts = [
    {
        id: 1,
        name: "Blush Rose Bouquet",
        category: "Florals",
        price: 89.00,
        stock: 18,
        status: "Available",
        description: "A soft pink rose bouquet."
    },
    {
        id: 2,
        name: "Lily Dream Bouquet",
        category: "Florals",
        price: 120.00,
        stock: 12,
        status: "Available",
        description: "Elegant white lily arrangement."
    },
    {
        id: 3,
        name: "Crochet Daisy Bag",
        category: "Crochet",
        price: 75.00,
        stock: 8,
        status: "Available",
        description: "Handmade crochet daisy bag."
    },
    {
        id: 4,
        name: "Mini Flower Gift Box",
        category: "Gifts",
        price: 55.00,
        stock: 3,
        status: "Low Stock",
        description: "A thoughtful mini gift box."
    },
    {
        id: 5,
        name: "Sunflower Bouquet",
        category: "Florals",
        price: 95.00,
        stock: 15,
        status: "Available",
        description: "Bright sunflower arrangement."
    },
    {
        id: 6,
        name: "Crochet Tulip",
        category: "Crochet",
        price: 35.00,
        stock: 2,
        status: "Low Stock",
        description: "Handmade crochet tulip."
    }
];


const sampleCustomers = [
    {
        id: 1,
        name: "Alya Sofea",
        email: "alya@email.com",
        phone: "012-3456789",
        address: "Shah Alam",
        joined: "2026-10-12"
    },
    {
        id: 2,
        name: "Nur Amirah",
        email: "amirah@email.com",
        phone: "013-4567890",
        address: "Kuala Lumpur",
        joined: "2026-10-15"
    },
    {
        id: 3,
        name: "Sarah Imani",
        email: "sarah@email.com",
        phone: "014-5678901",
        address: "Petaling Jaya",
        joined: "2026-10-20"
    },
    {
        id: 4,
        name: "Hana Aisyah",
        email: "hana@email.com",
        phone: "016-6789012",
        address: "Subang Jaya",
        joined: "2026-11-02"
    },
    {
        id: 5,
        name: "Nadia Farhana",
        email: "nadia@email.com",
        phone: "017-7890123",
        address: "Klang",
        joined: "2026-11-08"
    }
];


const sampleOrders = [
    {
        id: 1001,
        customer: "Alya Sofea",
        product: "Blush Rose Bouquet",
        quantity: 1,
        total: 89.00,
        date: "2026-12-02",
        status: "Completed"
    },
    {
        id: 1002,
        customer: "Nur Amirah",
        product: "Crochet Daisy Bag",
        quantity: 1,
        total: 75.00,
        date: "2026-12-04",
        status: "Processing"
    },
    {
        id: 1003,
        customer: "Sarah Imani",
        product: "Lily Dream Bouquet",
        quantity: 1,
        total: 120.00,
        date: "2026-12-06",
        status: "Pending"
    },
    {
        id: 1004,
        customer: "Hana Aisyah",
        product: "Mini Flower Gift Box",
        quantity: 2,
        total: 110.00,
        date: "2026-12-08",
        status: "Completed"
    },
    {
        id: 1005,
        customer: "Nadia Farhana",
        product: "Sunflower Bouquet",
        quantity: 1,
        total: 95.00,
        date: "2026-12-10",
        status: "Processing"
    }
];


const defaultSettings = {
    storeName: "unsae.co",
    tagline: "for the things left unsaid.",
    email: "hello@unsae.co",
    phone: "012-3456789",
    currency: "RM",
    address: "Malaysia"
};


/* =====================================================
   03. LOCAL STORAGE HELPERS
===================================================== */

function getStorage(key, fallback = []) {
    try {
        const value = localStorage.getItem(key);

        return value ? JSON.parse(value) : fallback;

    } catch (error) {
        console.error("Storage error:", error);
        return fallback;
    }
}


function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


function initializeData() {

    if (!localStorage.getItem(STORAGE_KEYS.products)) {
        saveStorage(STORAGE_KEYS.products, sampleProducts);
    }

    if (!localStorage.getItem(STORAGE_KEYS.customers)) {
        saveStorage(STORAGE_KEYS.customers, sampleCustomers);
    }

    if (!localStorage.getItem(STORAGE_KEYS.orders)) {
        saveStorage(STORAGE_KEYS.orders, sampleOrders);
    }

    if (!localStorage.getItem(STORAGE_KEYS.settings)) {
        saveStorage(STORAGE_KEYS.settings, defaultSettings);
    }
}


/* =====================================================
   04. GET BUSINESS DATA
===================================================== */

function getProducts() {
    return getStorage(STORAGE_KEYS.products, []);
}


function getOrders() {
    return getStorage(STORAGE_KEYS.orders, []);
}


function getCustomers() {
    return getStorage(STORAGE_KEYS.customers, []);
}


function getSettings() {
    return getStorage(STORAGE_KEYS.settings, defaultSettings);
}


/* =====================================================
   05. GENERAL UTILITIES
===================================================== */

function formatCurrency(amount) {

    const settings = getSettings();

    return `${settings.currency || "RM"} ${Number(amount || 0).toFixed(2)}`;
}


function formatDate(date) {

    if (!date) return "-";

    const dateObject = new Date(date + "T00:00:00");

    if (isNaN(dateObject.getTime())) return "-";

    return dateObject.toLocaleDateString("en-MY", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


function getToday() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


function getInitials(name) {

    if (!name) return "U";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join("");
}


function calculateTotalRevenue() {

    return getOrders()
        .filter(order => order.status === "Completed")
        .reduce((total, order) => total + Number(order.total || 0), 0);
}


/* =====================================================
   06. LOGIN AUTHENTICATION
===================================================== */

function initializeLogin() {

    const loginForm = document.getElementById("loginForm");

    if (!loginForm) return;

    // If already logged in, go to dashboard.
    if (localStorage.getItem(STORAGE_KEYS.auth) === "true") {
        window.location.href = "dashboard.html";
        return;
    }

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const rememberMe = document.getElementById("rememberMe").checked;
        const errorMessage = document.getElementById("loginError");

        const correctUsername = "admin";
        const correctPassword = "12345";

        if (username === correctUsername && password === correctPassword) {

            localStorage.setItem(STORAGE_KEYS.auth, "true");

            saveStorage(STORAGE_KEYS.user, {
                username: username,
                name: "Administrator",
                role: "Store Administrator"
            });

            if (rememberMe) {
                localStorage.setItem(STORAGE_KEYS.remember, "true");
            } else {
                localStorage.removeItem(STORAGE_KEYS.remember);
            }

            errorMessage.style.display = "none";

            loginForm.querySelector("button[type='submit']").innerHTML =
                '<span>Welcome to unsae.co...</span><i class="bi bi-check-circle"></i>';

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 700);

        } else {

            errorMessage.textContent =
                "Incorrect username or password. Please try again.";

            errorMessage.style.display = "block";
        }

    });


    // Show / hide password

    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");

    if (togglePassword && passwordInput) {

        togglePassword.addEventListener("click", function() {

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            togglePassword.innerHTML = isPassword
                ? '<i class="bi bi-eye-slash"></i>'
                : '<i class="bi bi-eye"></i>';

            togglePassword.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );

        });
    }

}


/* =====================================================
   07. AUTHENTICATION GUARD
===================================================== */

function protectPages() {

    const currentPage = window.location.pathname.split("/").pop();

    const publicPages = ["index.html", ""];

    const isLoggedIn =
        localStorage.getItem(STORAGE_KEYS.auth) === "true";

    if (!publicPages.includes(currentPage) && !isLoggedIn) {
        window.location.href = "index.html";
    }

}


/* =====================================================
   08. LOGOUT
===================================================== */

function logout() {

    localStorage.removeItem(STORAGE_KEYS.auth);
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.remember);

    window.location.href = "index.html";
}


/* =====================================================
   09. SHARED USER PROFILE
===================================================== */

function initializeProfile() {

    const user = getStorage(STORAGE_KEYS.user, {
        name: "Administrator",
        role: "Store Administrator"
    });

    const nameElements = document.querySelectorAll(".profile-name");
    const roleElements = document.querySelectorAll(".profile-role");
    const avatarElements = document.querySelectorAll(".profile-avatar");

    nameElements.forEach(element => {
        element.textContent = user.name || "Administrator";
    });

    roleElements.forEach(element => {
        element.textContent = user.role || "Store Administrator";
    });

    avatarElements.forEach(element => {
        element.textContent = getInitials(user.name);
    });

}


/* =====================================================
   10. SIDEBAR NAVIGATION
===================================================== */

function initializeNavigation() {

    const currentPage = window.location.pathname.split("/").pop();

    const navigationLinks = document.querySelectorAll(".sidebar-link");

    navigationLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        link.classList.toggle("active", linkPage === currentPage);

    });


    // Logout buttons

    document.querySelectorAll(".logout-button").forEach(button => {

        button.addEventListener("click", logout);

    });

}


/* =====================================================
   11. NOTIFICATION SYSTEM
===================================================== */

function showToast(message, type = "success") {

    let toastContainer = document.getElementById("toastContainer");

    if (!toastContainer) {

        toastContainer = document.createElement("div");

        toastContainer.id = "toastContainer";

        toastContainer.style.cssText = `
            position: fixed;
            top: 25px;
            right: 25px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;

        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");

    const icon = type === "success"
        ? "bi-check-circle-fill"
        : type === "error"
        ? "bi-x-circle-fill"
        : "bi-info-circle-fill";

    const background = type === "error"
        ? "#C86C68"
        : type === "warning"
        ? "#D39B52"
        : "#344E41";

    toast.style.cssText = `
        min-width: 260px;
        max-width: 350px;
        padding: 15px 18px;
        border-radius: 12px;
        color: white;
        background: ${background};
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: 'DM Sans', sans-serif;
        font-size: 12px;
        animation: fadeUp 0.3s ease;
    `;

    const iconElement = document.createElement("i");
    iconElement.className = `bi ${icon}`;

    const messageElement = document.createElement("span");
    messageElement.textContent = message;

    toast.appendChild(iconElement);
    toast.appendChild(messageElement);

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);

}


/* =====================================================
   12. PRODUCT DATA HELPERS
===================================================== */

function addProduct(product) {

    const products = getProducts();

    const newProduct = {
        id: generateId(),
        ...product
    };

    products.push(newProduct);

    saveStorage(STORAGE_KEYS.products, products);

    return newProduct;
}


function updateProduct(id, updatedData) {

    const products = getProducts();

    const updatedProducts = products.map(product =>
        Number(product.id) === Number(id)
            ? { ...product, ...updatedData }
            : product
    );

    saveStorage(STORAGE_KEYS.products, updatedProducts);
}


function deleteProduct(id) {

    const products = getProducts();

    const updatedProducts = products.filter(product =>
        Number(product.id) !== Number(id)
    );

    saveStorage(STORAGE_KEYS.products, updatedProducts);
}


/* =====================================================
   13. ORDER DATA HELPERS
===================================================== */

function addOrder(order) {

    const orders = getOrders();

    const newOrder = {
        id: generateId(),
        date: getToday(),
        ...order
    };

    orders.push(newOrder);

    saveStorage(STORAGE_KEYS.orders, orders);

    return newOrder;
}


function updateOrder(id, updatedData) {

    const orders = getOrders();

    const updatedOrders = orders.map(order =>
        Number(order.id) === Number(id)
            ? { ...order, ...updatedData }
            : order
    );

    saveStorage(STORAGE_KEYS.orders, updatedOrders);
}


function deleteOrder(id) {

    const orders = getOrders();

    const updatedOrders = orders.filter(order =>
        Number(order.id) !== Number(id)
    );

    saveStorage(STORAGE_KEYS.orders, updatedOrders);
}


/* =====================================================
   14. CUSTOMER DATA HELPERS
===================================================== */

function addCustomer(customer) {

    const customers = getCustomers();

    const newCustomer = {
        id: generateId(),
        joined: getToday(),
        ...customer
    };

    customers.push(newCustomer);

    saveStorage(STORAGE_KEYS.customers, customers);

    return newCustomer;
}


function updateCustomer(id, updatedData) {

    const customers = getCustomers();

    const updatedCustomers = customers.map(customer =>
        Number(customer.id) === Number(id)
            ? { ...customer, ...updatedData }
            : customer
    );

    saveStorage(STORAGE_KEYS.customers, updatedCustomers);
}


function deleteCustomer(id) {

    const customers = getCustomers();

    const updatedCustomers = customers.filter(customer =>
        Number(customer.id) !== Number(id)
    );

    saveStorage(STORAGE_KEYS.customers, updatedCustomers);
}


/* =====================================================
   15. SETTINGS HELPERS
===================================================== */

function updateSettings(updatedData) {

    const currentSettings = getSettings();

    const newSettings = {
        ...currentSettings,
        ...updatedData
    };

    saveStorage(STORAGE_KEYS.settings, newSettings);

    return newSettings;
}


/* =====================================================
   16. INITIALIZE APPLICATION
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    // Set up sample data if this is the first visit.
    initializeData();

    // Handle authentication.
    protectPages();

    // Login functionality.
    initializeLogin();

    // Shared navigation and user profile.
    initializeNavigation();
    initializeProfile();

});
