// Auth Check
if(sessionStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
}

// Mock Product Data
const products = [
    // Kopi
    { id: 101, name: 'Kopi Kapal Api', price: 12000, category: 'kopi', image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=200' },
    { id: 102, name: 'Nescafe Classic', price: 15000, category: 'kopi', image: 'https://images.unsplash.com/photo-1587049352847-4d4b126384a5?auto=format&fit=crop&q=80&w=200' },
    { id: 103, name: 'Kopi Kenangan Mantan', price: 22000, category: 'kopi', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=200' },
    // Minuman Ion
    { id: 201, name: 'Pocari Sweat 500ml', price: 8500, category: 'ion', image: 'https://images.unsplash.com/photo-1523362628745-0c13756b2eb3?auto=format&fit=crop&q=80&w=200' },
    { id: 202, name: 'Mizone Active', price: 6500, category: 'ion', image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&q=80&w=200' },
    { id: 203, name: 'Gatorade Blue Bolt', price: 12000, category: 'ion', image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&q=80&w=200' },
    // Teh
    { id: 301, name: 'Teh Pucuk Harum', price: 4500, category: 'teh', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
    { id: 302, name: 'Teh Botol Sosro', price: 5000, category: 'teh', image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=200' },
    { id: 303, name: 'Nu Green Tea Honey', price: 6500, category: 'teh', image: 'https://images.unsplash.com/photo-1627490028212-9ab2e3164980?auto=format&fit=crop&q=80&w=200' },
    // Minuman Segar
    { id: 401, name: 'Coca Cola 390ml', price: 6000, category: 'segar', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
    { id: 402, name: 'Sprite 390ml', price: 6000, category: 'segar', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
    { id: 403, name: 'Floridina Orange', price: 3500, category: 'segar', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
    { id: 404, name: 'Le Minerale 600ml', price: 3500, category: 'segar', image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&q=80&w=200' },
    // E-Wallet Top Up
    { id: 801, name: 'Top Up DANA 50k', price: 51500, category: 'ewallet', image: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=200' },
    { id: 802, name: 'Top Up ShopeePay 50k', price: 51500, category: 'ewallet', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=200' },
    { id: 803, name: 'Top Up OVO 50k', price: 51500, category: 'ewallet', image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=200' },
    { id: 804, name: 'Top Up GoPay 50k', price: 51500, category: 'ewallet', image: 'https://images.unsplash.com/photo-1620825937374-87fc7d6aaf0c?auto=format&fit=crop&q=80&w=200' },
    // Voucher Game
    { id: 901, name: 'MLBB 86 Diamonds', price: 25000, category: 'game', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=200' },
    { id: 902, name: 'Free Fire 70 Diamonds', price: 10000, category: 'game', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=200' },
    { id: 903, name: 'PUBG 60 UC', price: 15000, category: 'game', image: 'https://images.unsplash.com/photo-1598550874175-4d0ef43ee90d?auto=format&fit=crop&q=80&w=200' },
    // Snack Pedas
    { id: 501, name: 'Makaroni Ngehe Pedas', price: 15000, category: 'snack_pedas', image: 'https://images.unsplash.com/photo-1600109965152-16e53c4573b9?auto=format&fit=crop&q=80&w=200' },
    { id: 502, name: 'BonCabe Macaroni Level 15', price: 9500, category: 'snack_pedas', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&q=80&w=200' },
    { id: 503, name: 'Keripik Kaca Pedas', price: 12000, category: 'snack_pedas', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&q=80&w=200' },
    // Snack Asin
    { id: 601, name: 'Chitato Sapi Panggang', price: 11000, category: 'snack_asin', image: 'https://images.unsplash.com/photo-1566478989037-e924e5efa0f7?auto=format&fit=crop&q=80&w=200' },
    { id: 602, name: 'Lays Rumput Laut', price: 10500, category: 'snack_asin', image: 'https://images.unsplash.com/photo-1566478989037-e924e5efa0f7?auto=format&fit=crop&q=80&w=200' },
    { id: 603, name: 'Taro Net Seaweed', price: 8000, category: 'snack_asin', image: 'https://images.unsplash.com/photo-1604085116744-8422e6b90708?auto=format&fit=crop&q=80&w=200' },
    // Snack Pedas Manis
    { id: 701, name: 'Kusuka Balado', price: 14000, category: 'snack_pedas_manis', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=200' },
    { id: 702, name: 'Qtela Singkong Balado', price: 13500, category: 'snack_pedas_manis', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=200' },
    // Lainnya
    { id: 1, name: 'Apel Merah Fuji', price: 15000, category: 'buah', image: 'assets/img/apple.png' },
    { id: 3, name: 'Roti Tawar Gandum', price: 18500, category: 'roti', image: 'assets/img/bread.png' },
];

let transactionHistory = [];

let cart = [];
const TAX_RATE = 0.11; // 11% PPN

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkout-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const categoryBtns = document.querySelectorAll('.category-btn');
const dateTimeEl = document.getElementById('current-date-time');

// Modal Elements
const modal = document.getElementById('checkout-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalTotalEl = document.getElementById('modal-total');
const cashInput = document.getElementById('cash-input');
const changeDueEl = document.getElementById('change-due');
const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
const toast = document.getElementById('toast');

const historyBtn = document.getElementById('history-btn');
const historyModal = document.getElementById('history-modal');
const closeHistoryModalBtn = document.getElementById('close-history-modal');
const historyList = document.getElementById('history-list');
const logoutBtn = document.getElementById('logout-btn');

// Format Currency
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

// Update Date & Time
const updateDateTime = () => {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateTimeEl.textContent = now.toLocaleDateString('id-ID', options);
};
setInterval(updateDateTime, 1000);
updateDateTime();

// Render Products
const renderProducts = (productsToRender) => {
    productGrid.innerHTML = '';
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => addToCart(product);
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150?text=No+Image'">
            </div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">${formatRupiah(product.price)}</p>
        `;
        productGrid.appendChild(card);
    });
};

// Cart Functions
const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
};

window.updateQuantity = (id, delta) => {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
        updateCartUI();
    }
};

const updateCartUI = () => {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Keranjang kosong. Tambahkan produk!</div>';
        checkoutBtn.disabled = true;
        clearCartBtn.style.display = 'none';
        subtotalEl.textContent = 'Rp 0';
        taxEl.textContent = 'Rp 0';
        totalEl.textContent = 'Rp 0';
        return;
    }

    checkoutBtn.disabled = false;
    clearCartBtn.style.display = 'flex';

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50?text=img'">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatRupiah(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="window.updateQuantity(${item.id}, -1)">-</button>
                <span class="qty-text">${item.quantity}</span>
                <button class="qty-btn" onclick="window.updateQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemEl);
    });

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    subtotalEl.textContent = formatRupiah(subtotal);
    taxEl.textContent = formatRupiah(tax);
    totalEl.textContent = formatRupiah(total);

    // Save total for checkout modal
    modalTotalEl.dataset.total = total;
};

// Event Listeners
clearCartBtn.addEventListener('click', () => {
    if(confirm('Yakin ingin mengosongkan keranjang?')) {
        cart = [];
        updateCartUI();
    }
});

// Unified Filter and Render
const filterAndRenderProducts = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const activeCategoryBtn = document.querySelector('.category-btn.active');
    const activeCategory = activeCategoryBtn ? activeCategoryBtn.dataset.category : 'all';
    const sortValue = sortSelect ? sortSelect.value : 'default';
    
    let filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
    
    if (activeCategory !== 'all') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    if (sortValue === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => a.id - b.id);
    }
    
    renderProducts(filtered);
};

searchInput.addEventListener('input', filterAndRenderProducts);
if(sortSelect) sortSelect.addEventListener('change', filterAndRenderProducts);

categoryBtns.forEach(btn => {
    if (btn.id === 'history-btn' || btn.id === 'logout-btn') return;
    btn.addEventListener('click', (e) => {
        categoryBtns.forEach(b => {
            if (b.id !== 'history-btn' && b.id !== 'logout-btn') {
                b.classList.remove('active');
            }
        });
        e.currentTarget.classList.add('active');
        filterAndRenderProducts();
    });
});

// Checkout Modal Logic
const methodBtns = document.querySelectorAll('.method-btn');
const paymentSections = document.querySelectorAll('.payment-section');
let currentPaymentMethod = 'cash';

methodBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        methodBtns.forEach(b => b.classList.remove('active'));
        paymentSections.forEach(s => s.style.display = 'none');
        
        const clickedBtn = e.currentTarget;
        clickedBtn.classList.add('active');
        
        currentPaymentMethod = clickedBtn.dataset.method;
        document.getElementById(`payment-${currentPaymentMethod}-section`).style.display = 'block';

        if (currentPaymentMethod === 'cash') {
            const total = parseFloat(modalTotalEl.dataset.total);
            const cash = parseFloat(cashInput.value) || 0;
            confirmPaymentBtn.disabled = cash < total;
        } else {
            confirmPaymentBtn.disabled = false;
        }
    });
});

checkoutBtn.addEventListener('click', () => {
    const total = parseFloat(modalTotalEl.dataset.total);
    modalTotalEl.textContent = formatRupiah(total);
    cashInput.value = '';
    changeDueEl.textContent = 'Rp 0';
    changeDueEl.style.color = 'var(--text-primary)';
    
    // Reset to cash method
    methodBtns.forEach(b => b.classList.remove('active'));
    paymentSections.forEach(s => s.style.display = 'none');
    
    document.querySelector('.method-btn[data-method="cash"]').classList.add('active');
    document.getElementById('payment-cash-section').style.display = 'block';
    currentPaymentMethod = 'cash';
    confirmPaymentBtn.disabled = true;

    modal.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

cashInput.addEventListener('input', (e) => {
    if (currentPaymentMethod !== 'cash') return;
    const total = parseFloat(modalTotalEl.dataset.total);
    const cash = parseFloat(e.target.value) || 0;
    const change = cash - total;

    if (cash >= total) {
        changeDueEl.textContent = formatRupiah(change);
        changeDueEl.style.color = 'var(--success-color)';
        confirmPaymentBtn.disabled = false;
    } else {
        changeDueEl.textContent = 'Uang kurang!';
        changeDueEl.style.color = 'var(--danger-color)';
        confirmPaymentBtn.disabled = true;
    }
});

confirmPaymentBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    
    // Simpan ke Riwayat
    const total = parseFloat(modalTotalEl.dataset.total);
    const cash = currentPaymentMethod === 'cash' ? (parseFloat(cashInput.value) || total) : total;
    const change = cash - total;
    const date = new Date().toLocaleString('id-ID');
    
    transactionHistory.push({
        id: 'TRX-' + Date.now(),
        date: date,
        items: [...cart],
        total: total,
        method: currentPaymentMethod,
        cash: cash,
        change: change
    });
    
    cart = [];
    updateCartUI();
    
    // Show toast
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
});

// History Logic
const renderHistory = () => {
    historyList.innerHTML = '';
    if (transactionHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-cart-msg" style="padding: 20px; text-align: center; color: var(--text-secondary);">Belum ada transaksi.</div>';
        return;
    }
    
    [...transactionHistory].reverse().forEach(trx => {
        const item = document.createElement('div');
        item.style.border = '1px solid var(--border-color)';
        item.style.borderRadius = 'var(--radius-md)';
        item.style.padding = '16px';
        item.style.marginBottom = '12px';
        item.style.backgroundColor = 'var(--surface-color)';
        
        let itemsHtml = trx.items.map(i => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span>${i.name} <span style="color:var(--text-secondary)">(x${i.quantity})</span></span>
                <span>${formatRupiah(i.price * i.quantity)}</span>
            </div>
        `).join('');
        
        item.innerHTML = `
            <div style="display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 8px;">
                <span>${trx.id}</span>
                <span style="color: var(--primary-color);">${formatRupiah(trx.total)}</span>
            </div>
            <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; border-bottom: 1px dashed var(--border-color); padding-bottom: 8px;">
                Tanggal: ${trx.date} <br>
                Metode: ${trx.method.toUpperCase()}
            </div>
            <div style="font-size: 13px; margin-bottom: 12px;">
                <strong style="display:block; margin-bottom:6px;">Daftar Barang:</strong>
                <div style="color: var(--text-primary);">
                    ${itemsHtml}
                </div>
            </div>
            <div style="font-size: 13px; border-top: 1px dashed var(--border-color); padding-top: 12px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span>Total Belanja:</span>
                    <strong>${formatRupiah(trx.total)}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px; color: var(--text-primary);">
                    <span>Uang Pembeli:</span>
                    <strong>${formatRupiah(trx.cash)}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; color: var(--success-color);">
                    <span>Kembalian:</span>
                    <strong>${formatRupiah(trx.change)}</strong>
                </div>
            </div>
        `;
        historyList.appendChild(item);
    });
};

historyBtn.addEventListener('click', () => {
    renderHistory();
    historyModal.classList.add('active');
});

closeHistoryModalBtn.addEventListener('click', () => {
    historyModal.classList.remove('active');
});

logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
});

// Initialize
renderProducts(products);
updateCartUI();
