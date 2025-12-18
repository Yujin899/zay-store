/* ================= DATABASE ================= */
const storeData = {
    products: [
        { id: "p_1", name: "Classic Oversized Hoodie", price: "1,200.00 EGP", imgs: ["./src/imgs/pants_1.jpg", "./src/imgs/hoddie_1.jpg"], tag: "Sold Out" },
        { id: "p_2", name: "Minimalist Cargo Pants", price: "850.00 EGP", imgs: ["./src/imgs/pants_2.jpg", "./src/imgs/pants_1.jpg"], tag: "" },
        { id: "p_3", name: "Urban Tech Sunglasses", price: "450.00 EGP", imgs: ["./src/imgs/shopping (1).webp", "./src/imgs/shopping.webp"], tag: "" },
        { id: "p_4", name: "Premium Cotton Fleece", price: "1,400.00 EGP", imgs: ["./src/imgs/hoddie_1.jpg", "./src/imgs/hoddie_2.jpg"], tag: "" },
        { id: "p_5", name: "Signature Zay Cap", price: "350.00 EGP", imgs: ["./src/imgs/shopping.webp", "./src/imgs/pants_1.jpg"], tag: "" }
    ]
};

/* ================= PANEL MANAGER (Fixed Logic) ================= */
const panels = {
    overlay: document.getElementById('globalOverlay'),
    search: document.querySelector('.search-panel'),
    account: document.querySelector('.account-panel'),
    cart: document.querySelector('.cart-panel'),
    burger: document.querySelector('.burger-panel')
};

function closeEverything() {
    panels.overlay.classList.add('opacity-0', 'pointer-events-none');
    
    // إغلاق البحث
    panels.search.classList.add('opacity-0', 'pointer-events-none');
    panels.search.firstElementChild.classList.add('translate-y-6');

    // إغلاق الحساب (تم تصليحها هنا)
    panels.account.classList.add('opacity-0', 'pointer-events-none');
    panels.account.classList.add('translate-y-6');

    // إغلاق السلة والمنيو
    panels.cart.classList.add('translate-x-full');
    panels.burger.classList.add('-translate-x-full');

    document.body.style.overflow = 'auto';
}

function openPanel(name) {
    closeEverything();
    panels.overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';

    if(name === 'search') {
        panels.search.classList.remove('opacity-0', 'pointer-events-none');
        panels.search.firstElementChild.classList.remove('translate-y-6');
    } else if(name === 'account') {
        panels.account.classList.remove('opacity-0', 'pointer-events-none');
        panels.account.classList.remove('translate-y-6');
    } else if(name === 'cart') {
        panels.cart.classList.remove('translate-x-full');
    } else if(name === 'burger') {
        panels.burger.classList.remove('-translate-x-full');
    }
}

// Attach Listeners
document.querySelector('.searchBtn').onclick = (e) => { e.stopPropagation(); openPanel('search'); };
document.querySelector('.userBtn').onclick = (e) => { e.stopPropagation(); openPanel('account'); };
document.querySelector('.cartBtn').onclick = (e) => { e.stopPropagation(); openPanel('cart'); };
document.querySelector('.burgerBtn').onclick = (e) => { e.stopPropagation(); openPanel('burger'); };

document.querySelectorAll('.close-all').forEach(b => b.onclick = closeEverything);
panels.overlay.onclick = closeEverything;

/* ================= PRODUCT LOGIC ================= */
function initPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = storeData.products.find(p => p.id === productId) || storeData.products[0];

    renderDetail(product);
    renderRecs(productId);
    setupSlider('recSlider', '.rec-prev', '.rec-next', '.rec-current', '.rec-total');
    setupQuantity();
    setupSizeSelection();
}

function renderDetail(p) {
    document.getElementById('prodName').textContent = p.name;
    document.getElementById('prodPrice').textContent = p.price;
    document.getElementById('breadcrumb').textContent = p.name;
    
    const slider = document.getElementById('imageSlider');
    slider.innerHTML = p.imgs.map(img => `<div class="min-w-full h-full snap-center"><img src="${img}" class="w-full h-full object-cover"></div>`).join('');
    
    const dots = document.getElementById('sliderDots');
    dots.innerHTML = p.imgs.map((_, i) => `<div class="w-1.5 h-1.5 rounded-full bg-gray-200 transition-all ${i===0?'bg-black w-4':''}"></div>`).join('');
    
    slider.onscroll = () => {
        const idx = Math.round(slider.scrollLeft / slider.offsetWidth);
        Array.from(dots.children).forEach((d, i) => d.className = `w-1.5 h-1.5 rounded-full bg-gray-200 transition-all ${i===idx?'bg-black w-4':''}`);
    };
}

function setupQuantity() {
    let qty = 1;
    const val = document.getElementById('qtyVal');
    document.getElementById('qtyPlus').onclick = () => { qty++; val.textContent = qty; };
    document.getElementById('qtyMinus').onclick = () => { if(qty > 1) qty--; val.textContent = qty; };
}

function setupSizeSelection() {
    const btns = document.querySelectorAll('.size-btn');
    btns.forEach(btn => {
        btn.onclick = () => {
            btns.forEach(b => b.classList.remove('bg-black', 'text-white', 'border-black'));
            btn.classList.add('bg-black', 'text-white', 'border-black');
        };
    });
}

function renderRecs(currId) {
    const container = document.getElementById('recSlider');
    const list = storeData.products.filter(p => p.id !== currId);
    container.innerHTML = list.map(p => `
        <a href="product.html?id=${p.id}" class="min-w-[280px] group block text-left">
            <div class="aspect-[3/4] bg-white mb-4 overflow-hidden relative">
                <img src="${p.imgs[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                <div class="absolute bottom-0 left-0 w-full bg-black text-white py-4 translate-y-full group-hover:translate-y-0 transition text-[9px] uppercase font-bold text-center">View</div>
            </div>
            <h3 class="text-xs font-medium uppercase">${p.name}</h3>
            <p class="text-xs text-gray-400 mt-1">${p.price}</p>
        </a>`).join('');
}

function setupSlider(id, p, n, cur, tot) {
    const s = document.getElementById(id);
    const prev = document.querySelector(p), next = document.querySelector(n);
    const currTxt = document.querySelector(cur), totTxt = document.querySelector(tot);
    const gap = 24;
    if(!s) return;
    totTxt.textContent = s.children.length;

    next.onclick = () => s.scrollBy({ left: s.children[0].offsetWidth + gap, behavior: 'smooth' });
    prev.onclick = () => s.scrollBy({ left: -(s.children[0].offsetWidth + gap), behavior: 'smooth' });
    s.onscroll = () => {
        const index = Math.round(s.scrollLeft / (s.children[0].offsetWidth + gap)) + 1;
        currTxt.textContent = Math.min(index, s.children.length);
    };
}

window.onload = initPage;