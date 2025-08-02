document.addEventListener("DOMContentLoaded", function () {
  const products = [
    {
      name: "Madhubani Art",
      price: "₹1200",
      image: "assets/images/madhubani.jpeg",
    },
    {
      name: "Warli Painting",
      price: "₹900",
      image: "assets/images/warli_painting.jpeg",
    },
    {
      name: "Pattachitra",
      price: "₹1800",
      image: "assets/images/pattachitra.jpg",
    },
    {
      name: "Kalighat Painting",
      price: "₹2999",
      image: "assets/images/kalighat.jpg",
    },
    {
      name: "Tanjore Painting",
      price: "₹1250",
      image: "assets/images/tanjore.jpg",
    },
    {
      name: "Kerala Mural Painting",
      price: "₹3500",
      image: "assets/images/kerala_mural.jpg",
    },
  ];

  const productList = document.getElementById("product-list");

  products.forEach((product) => {
    const productCard = `
      <div class="col-md-4" data-aos="zoom-in">
        <div class="card product-card shadow-sm">
          <div class="product-img-container">
            <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
          </div>
          <div class="card-body text-center">
            <h5 class="card-title">${product.name}</h5>
            <p class="price">${product.price}</p>
            <button class="btn btn-custom ripple add-to-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    productList.innerHTML += productCard;
  });

  // ✅ Add click event for "Add to Cart" buttons
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-to-cart")) {
      window.location.href = "login.html"; // Redirect to login page
    }
  });
});
