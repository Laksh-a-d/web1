// Show product images after loading
document.querySelectorAll('.card-img-top').forEach(img => {
  img.addEventListener('load', () => {
    img.classList.add('loaded');
    img.previousElementSibling.style.display = 'none'; // hide skeleton
  });
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];
function addToCart(product, price) {
  cart.push({ product, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product} added to cart!`);
}
// ---------- Preloader ----------
document.addEventListener("DOMContentLoaded", function () {
    const preloader = document.getElementById("preloader");
    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
    }, 800); // Fast fade out after DOM loads
});



// ---------- Ripple Effect for Buttons ----------
document.querySelectorAll(".ripple").forEach((btn) => {
    btn.addEventListener("click", function (e) {
        const ripple = document.createElement("span");
        ripple.classList.add("ripple-effect");
        const rect = this.getBoundingClientRect();
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ---------- Add to Cart Animation ----------
let cartCount = 0;
document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", function () {
        cartCount++;
        document.querySelector(".cart-count").textContent = cartCount;

        // Small cart icon animation
        const cartIcon = document.querySelector(".cart-icon i");
        cartIcon.classList.add("animate-cart");
        setTimeout(() => cartIcon.classList.remove("animate-cart"), 400);
    });
});

// ---------- Smooth Scroll ----------
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
