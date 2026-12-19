// STYLEKART SHOPPING CART

const cartContainer = document.getElementById("cartProducts");

function getCart() {
    return JSON.parse(localStorage.getItem("stylekartCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("stylekartCart", JSON.stringify(cart));
}

function renderCart() {
    const cart = getCart();

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛍️</h2>
                <p>Discover something you love!</p>
                <br>
                <a href="products.html" class="primary-btn">
                    Explore Products
                </a>
            </div>`;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQuantity('${item.id}', -1)">−</button>
                    <strong>${item.quantity}</strong>
                    <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    <button class="remove-btn"
                        onclick="removeProduct('${item.id}')">
                        Remove
                    </button>
                </div>
            </div>
        `).join("");
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartSubtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    document.getElementById("cartTotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");
}

function changeQuantity(id, amount) {
    let cart = getCart();
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity += amount;
        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    saveCart(cart);
    renderCart();
}

function removeProduct(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    renderCart();
}

renderCart();