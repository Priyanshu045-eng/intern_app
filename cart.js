let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const billSummary = document.getElementById("billSummary");

displayCart();

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<h2>Your Cart is Empty</h2>";
        billSummary.innerHTML = "";
        return;
    }

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;
        totalItems += item.quantity;

        cartItems.innerHTML += `
            <div class="item">

                <img src="${item.thumbnail}" alt="${item.title}">

                <div class="info">
                    <h3>${item.title}</h3>

                    <p>Price : $${item.price}</p>

                    <p>Quantity : ${item.quantity}</p>

                    <p>Subtotal : $${(item.price * item.quantity).toFixed(2)}</p>
                </div>

                <button class="removeBtn" onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    const discount = subtotal * 0.10;
    const tax = subtotal * 0.18;
    const shipping = subtotal > 500 ? 0 : 50;
    const grandTotal = subtotal - discount + tax + shipping;

    billSummary.innerHTML = `
        <h2>Bill Summary</h2>

        <p><strong>Total Items:</strong> ${totalItems}</p>

        <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>

        <p><strong>Discount:</strong> $${discount.toFixed(2)}</p>

        <p><strong>Tax:</strong> $${tax.toFixed(2)}</p>

        <p><strong>Shipping:</strong> $${shipping.toFixed(2)}</p>

        <hr>

        <h3>Grand Total: $${grandTotal.toFixed(2)}</h3>
    `;
}

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}