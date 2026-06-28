const productContainer = document.getElementById("products");

fetch("https://dummyjson.com/products?limit=194")
    .then(response => response.json())
    .then(data => {
        displayProducts(data.products);
    })
    .catch(error => {
        console.log(error);
        productContainer.innerHTML = "<h2>Failed to load products.</h2>";
    });

function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">

            <h2>${product.title}</h2>

            <p>${product.category}</p>

            <p>⭐ ${product.rating}</p>

            <p class="price">$${product.price}</p>

            <p>${product.discountPercentage}% OFF</p>

            <button class="viewBtn" onclick="viewProduct(${product.id})">
                View Details
            </button>

            <button class="cartBtn" onclick="addToCart(${product.id})">
                Add To Cart
            </button>
        `;

        productContainer.appendChild(card);
    });

}

function viewProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

function addToCart(id) {

    fetch(`https://dummyjson.com/products/${id}`)
        .then(response => response.json())
        .then(product => {

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existing = cart.find(item => item.id === product.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                product.quantity = 1;
                cart.push(product);
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            alert("Product added to cart!");
        });

}