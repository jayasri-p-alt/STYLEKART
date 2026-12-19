const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutTotal = document.getElementById("checkoutTotal");

let cart = JSON.parse(localStorage.getItem("stylekartCart") || "[]");

function displayCheckout() {
    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
        checkoutSubtotal.textContent = "₹0";
        checkoutTotal.textContent = "₹0";
        return;
    }

    checkoutItems.innerHTML = cart.map(item => `
        <p>
            ${item.name} × ${item.quantity}
            <strong>₹${(item.price * item.quantity).toLocaleString("en-IN")}</strong>
        </p>
    `).join("");

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    checkoutSubtotal.textContent = "₹" + subtotal.toLocaleString("en-IN");
    checkoutTotal.textContent = "₹" + subtotal.toLocaleString("en-IN");
}

displayCheckout();

document.getElementById("checkoutForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const payment = document.querySelector('input[name="payment"]:checked');

    if (!payment) {
        alert("Please select a payment method.");
        return;
    }

    alert("Thank you! Your order has been placed successfully. 💜");

    localStorage.removeItem("stylekartCart");
    window.location.href = "success.html";
});