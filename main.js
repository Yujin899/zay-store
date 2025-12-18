/* ================= DATABASE (JSON Alternative) ================= */
const storeData = {
    categories: [
        { id: "cat_1", name: "New Arrivals", img: "./src/imgs/hoddie_1.jpg", link: "catalog.html?category=new" },
        { id: "cat_2", name: "Accessories", img: "./src/imgs/hoddie_2.jpg", link: "catalog.html?category=acc" },
        { id: "cat_3", name: "Essentials", img: "./src/imgs/pants_2.jpg", link: "catalog.html?category=ess" },
        { id: "cat_4", name: "Limited Edition", img: "./src/imgs/shopping.webp", link: "catalog.html?category=limited" }
    ],
    products: [
        { id: "p_1", name: "Classic Oversized Hoodie", price: "1,200.00 EGP", img: "./src/imgs/pants_1.jpg", tag: "Sold Out" },
        { id: "p_2", name: "Minimalist Cargo Pants", price: "850.00 EGP", img: "./src/imgs/pants_2.jpg", tag: "" },
        { id: "p_3", name: "Urban Tech Sunglasses", price: "450.00 EGP", img: "./src/imgs/shopping (1).webp", tag: "" },
        { id: "p_4", name: "Premium Cotton Fleece", price: "1,400.00 EGP", img: "./src/imgs/hoddie_1.jpg", tag: "" }
    ]
};

/* ================= FETCH & RENDER ================= */
function renderStore() {
    const catContainer = document.getElementById('catSlider');
    const prodContainer = document.getElementById('prodSlider');
    const searchSuggestions = document.getElementById('searchSuggestions');

    if (catContainer) {
        catContainer.innerHTML = storeData.categories.map(cat => `
            <a href="${cat.link}" id="${cat.id}" class="min-w-[80%] md:min-w-[300px] h-96 bg-gray-100 relative group cursor-pointer overflow-hidden block">
                <img src="${cat.img}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div class="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition border-none"></div>
                <span class="absolute bottom-6 left-6 text-white text-lg font-light tracking-widest uppercase">${cat.name}</span>
            </a>
        `).join('');
    }

    if (prodContainer) {
        prodContainer.innerHTML = storeData.products.map(prod => `
            <a href="product.html?id=${prod.id}" id="${prod.id}" class="min-w-[280px] group cursor-pointer block text-left">
                <div class="aspect-[3/4] bg-white mb-4 overflow-hidden relative">
                    ${prod.tag ? `<div class="absolute top-4 left-4 z-10 bg-black text-white text-[10px] px-3 py-1 font-bold uppercase tracking-widest">${prod.tag}</div>` : ''}
                    <img src="${prod.img}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                    <div class="absolute bottom-0 left-0 w-full bg-black/90 text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform text-[10px] uppercase tracking-widest font-bold text-center">View Product</div>
                </div>
                <h3 class="text-xs font-medium tracking-tight uppercase">${prod.name}</h3>
                <p class="text-sm text-gray-500 mt-2">${prod.price}</p>
            </a>
        `).join('');
    }

    if (searchSuggestions) {
        searchSuggestions.innerHTML = storeData.products.slice(0, 2).map(prod => `
            <a href="product.html?id=${prod.id}" class="flex items-center gap-3 cursor-pointer group">
                <div class="size-12 bg-gray-100 rounded overflow-hidden">
                    <img src="${prod.img}" class="w-full h-full object-cover">
                </div>
                <span class="text-sm group-hover:underline">${prod.name}</span>
            </a>
        `).join('');
    }
}

/* ================= PANEL MANAGER ================= */
const panels = {
    overlay: document.getElementById('globalOverlay'),
    search: document.querySelector('.search-panel'),
    account: document.querySelector('.account-panel'),
    cart: document.querySelector('.cart-panel'),
    burger: document.querySelector('.burger-panel')
};

function closeEverything() {
    panels.overlay.classList.add('opacity-0', 'pointer-events-none');
    
    if (panels.search) {
        panels.search.classList.add('opacity-0', 'pointer-events-none');
        panels.search.firstElementChild.classList.add('translate-y-6');
    }
    
    if (panels.account) {
        panels.account.classList.add('opacity-0', 'pointer-events-none', 'translate-y-6');
    }

    if (panels.cart) panels.cart.classList.add('translate-x-full');
    if (panels.burger) panels.burger.classList.add('-translate-x-full');
    
    document.body.style.overflow = 'auto';
}

function openPanel(name) {
    closeEverything();
    panels.overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';

    if(name === 'search') {
        panels.search.classList.remove('opacity-0', 'pointer-events-none');
        panels.search.firstElementChild.classList.remove('translate-y-6');
        setTimeout(() => panels.search.querySelector('input').focus(), 300);
    } else if(name === 'account') {
        panels.account.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-6');
    } else if(name === 'cart') {
        panels.cart.classList.remove('translate-x-full');
    } else if(name === 'burger') {
        panels.burger.classList.remove('-translate-x-full');
    }
}

// Event Listeners
document.querySelector('.searchBtn').onclick = () => openPanel('search');
document.querySelector('.userBtn').onclick = (e) => { 
    e.stopPropagation(); 
    openPanel('account'); 
};
document.querySelector('.cartBtn').onclick = () => openPanel('cart');
document.querySelector('.burgerBtn').onclick = () => openPanel('burger');
document.querySelectorAll('.close-all').forEach(btn => btn.onclick = closeEverything);
panels.overlay.onclick = closeEverything;

/* ================= DRAGGABLE SLIDER ENGINE ================= */
function setupSlider(sliderId, prevBtn, nextBtn, currentTxt, totalTxt) {
    const slider = document.getElementById(sliderId);
    const prev = document.querySelector(prevBtn);
    const next = document.querySelector(nextBtn);
    const current = document.querySelector(currentTxt);
    const total = document.querySelector(totalTxt);

    if(!slider || !prev || !next) return;
    const gap = 24; 
    total.textContent = slider.children.length;

    // Navigation buttons
    next.onclick = () => {
        const itemWidth = slider.children[0].offsetWidth + gap;
        slider.scrollBy({ left: itemWidth, behavior: 'smooth' });
    };
    prev.onclick = () => {
        const itemWidth = slider.children[0].offsetWidth + gap;
        slider.scrollBy({ left: -itemWidth, behavior: 'smooth' });
    };

    // Update index numbers on scroll
    slider.addEventListener('scroll', () => {
        const itemWidth = slider.children[0].offsetWidth + gap;
        const index = Math.round(slider.scrollLeft / itemWidth) + 1;
        current.textContent = Math.max(1, Math.min(index, slider.children.length));
    });

    // Drag Logic (Mouse)
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        slider.style.scrollBehavior = 'auto';
    });
    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.scrollBehavior = 'smooth';
    });
    slider.addEventListener('mousemove', (e) => {
        if(!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
}

// Initialize
window.onload = () => {
    renderStore();
    setupSlider('catSlider', '.cat-prev', '.cat-next', '.cat-current', '.cat-total');
    setupSlider('prodSlider', '.prod-prev', '.prod-next', '.prod-current', '.prod-total');
};