const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`https://dummyjson.com/products/${id}`)
    .then(response => response.json())
    .then(product => {

        document.getElementById("product").innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">

            <div class="details">

                <h2>${product.title}</h2>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Brand:</strong> ${product.brand}</p>

                <p><strong>Rating:</strong> ⭐ ${product.rating}</p>

                <p><strong>Stock:</strong> ${product.stock}</p>

                <p><strong>Discount:</strong> ${product.discountPercentage}%</p>

                <p>${product.description}</p>

                <p class="price">$${product.price}</p>

                <button onclick="addToCart()">
                    Add To Cart
                </button>

            </div>
        `;

        window.currentProduct = product;
    })
    .catch(error => {
        console.log(error);
        document.getElementById("product").innerHTML = "<h2>Product not found.</h2>";
    });

function addToCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === currentProduct.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        currentProduct.quantity = 1;
        cart.push(currentProduct);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
}