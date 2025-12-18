/* ================= DATABASE ================= */
const storeData = {
    products: [
        { id: "p_1", name: "Classic Oversized Hoodie", price: "1,200.00 EGP", imgs: ["./src/imgs/pants_1.jpg"], category: "Hoodies", tag: "New" },
        { id: "p_2", name: "Minimalist Cargo Pants", price: "850.00 EGP", imgs: ["./src/imgs/pants_2.jpg"], category: "Pants", tag: "" },
        { id: "p_3", name: "Urban Tech Sunglasses", price: "450.00 EGP", imgs: ["./src/imgs/shopping (1).webp"], category: "Accessories", tag: "" },
        { id: "p_4", name: "Premium Cotton Fleece", price: "1,400.00 EGP", imgs: ["./src/imgs/hoddie_1.jpg"], category: "Hoodies", tag: "" },
        { id: "p_5", name: "Signature Zay Cap", price: "350.00 EGP", imgs: ["./src/imgs/shopping.webp"], category: "Accessories", tag: "Sold Out" },
        { id: "p_6", name: "Relaxed Fit Joggers", price: "950.00 EGP", imgs: ["./src/imgs/pants_1.jpg"], category: "Pants", tag: "" },
        { id: "p_7", name: "Limited Edition Tote", price: "500.00 EGP", imgs: ["./src/imgs/shopping (1).webp"], category: "Accessories", tag: "Limited" },
        { id: "p_8", name: "Heavyweight Hoodie", price: "1,600.00 EGP", imgs: ["./src/imgs/hoddie_2.jpg"], category: "Hoodies", tag: "" }
    ]
};

/* ================= PANEL MANAGER (Fixed) ================= */
const panels = {
    overlay: document.getElementById('globalOverlay'),
    search: document.querySelector('.search-panel'),
    account: document.querySelector('.account-panel'),
    cart: document.querySelector('.cart-panel')
};

function closeEverything() {
    panels.overlay.classList.add('opacity-0', 'pointer-events-none');
    panels.cart.classList.remove('active');
    panels.search.classList.remove('active');
    panels.account.classList.remove('active');
    document.body.classList.remove('stop-scroll');
}

function openPanel(name) {
    closeEverything();
    panels.overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.classList.add('stop-scroll');
    
    if (name === 'search') {
        panels.search.classList.add('active');
        panels.search.querySelector('input').focus();
    } else if (name === 'account') {
        panels.account.classList.add('active');
    } else if (name === 'cart') {
        panels.cart.classList.add('active');
    }
}

// Attach Listeners
document.querySelector('.searchBtn').onclick = (e) => { e.stopPropagation(); openPanel('search'); };
document.querySelector('.userBtn').onclick = (e) => { e.stopPropagation(); openPanel('account'); };
document.querySelector('.cartBtn').onclick = (e) => { e.stopPropagation(); openPanel('cart'); };
document.querySelectorAll('.close-all').forEach(b => b.onclick = closeEverything);
panels.overlay.onclick = closeEverything;

/* ================= CATALOG ENGINE ================= */
function renderCatalog(filter = 'all') {
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('emptyMsg');
    
    const filtered = filter === 'all' 
        ? storeData.products 
        : storeData.products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
    } else {
        empty.classList.add('hidden');
        grid.innerHTML = filtered.map(p => `
            <a href="product.html?id=${p.id}" class="group block text-left opacity-0 translate-y-4 animate-fade-in">
                <div class="aspect-[3/4] bg-gray-50 mb-4 overflow-hidden relative">
                    ${p.tag ? `<div class="absolute top-4 left-4 z-10 bg-black text-white text-[9px] px-3 py-1 font-bold uppercase tracking-widest">${p.tag}</div>` : ''}
                    <img src="${p.imgs[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                    <div class="absolute bottom-0 left-0 w-full bg-black text-white py-4 translate-y-full group-hover:translate-y-0 transition text-[9px] uppercase font-bold text-center">View Details</div>
                </div>
                <h3 class="text-xs font-medium uppercase italic tracking-tight">${p.name}</h3>
                <p class="text-xs text-gray-400 mt-1">${p.price}</p>
            </a>
        `).join('');
    }
}

function setupFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.onclick = () => {
            btns.forEach(b => b.classList.remove('bg-black', 'text-white', 'border-black'));
            btn.classList.add('bg-black', 'text-white', 'border-black');
            renderCatalog(btn.getAttribute('data-category'));
        };
    });
}

// Initialize on Load
window.onload = () => {
    renderCatalog();
    setupFilters();
};