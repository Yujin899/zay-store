/* ================= PANEL CONTROLLER ================= */
const overlay = document.getElementById('globalOverlay');
const cartPanel = document.querySelector('.cart-panel');
const searchPanel = document.querySelector('.search-panel');
const accountPanel = document.querySelector('.account-panel');

const btns = {
    search: document.querySelector('.searchBtn'),
    user: document.querySelector('.userBtn'),
    cart: document.querySelector('.cartBtn'),
    close: document.querySelectorAll('.close-all')
};

function closeAll() {
    overlay.classList.add('opacity-0', 'pointer-events-none');
    cartPanel.classList.remove('active');
    searchPanel.classList.remove('active');
    accountPanel.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openCart() {
    closeAll();
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    cartPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openSearch() {
    closeAll();
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    searchPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openAccount() {
    closeAll();
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    accountPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Event Listeners
btns.cart.onclick = (e) => { e.stopPropagation(); openCart(); };
btns.search.onclick = (e) => { e.stopPropagation(); openSearch(); };
btns.user.onclick = (e) => { e.stopPropagation(); openAccount(); };
btns.close.forEach(btn => btn.onclick = closeAll);
overlay.onclick = closeAll;

/* ================= FORM LOGIC ================= */
const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

if (contactForm) {
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        contactForm.classList.add('hidden');
        successMsg.classList.remove('hidden');
    };
}