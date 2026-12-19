function getWishlist() {
    return JSON.parse(localStorage.getItem("stylekartWishlist") || "[]");
}

function saveWishlist(items) {
    localStorage.setItem("stylekartWishlist", JSON.stringify(items));
}

function addToWishlist(id, name, price, image = "") {
    let wishlist = getWishlist();

    if (wishlist.some(item => item.id === id)) {
        alert("Already in your wishlist ❤️");
        return;
    }

    wishlist.push({ id, name, price, image });
    saveWishlist(wishlist);

    alert(name + " added to your wishlist ❤️");
}

function removeFromWishlist(id) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(item => item.id !== id);
    saveWishlist(wishlist);
    displayWishlist();
}

function displayWishlist() {
    const container = document.getElementById("wishlistProducts");

    if (!container) return;

    const wishlist = getWishlist();

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="wishlist-empty">
                <h2>Your wishlist is waiting! ❤️</h2>
                <p>Save your favourite styles here.</p>
                <a href="products.html">Explore Products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map(item => `
        <div class="wishlist-card">
            <img src="${item.image || ''}" alt="${item.name}"
                style="width:100%; height:220px; object-fit:cover; border-radius:12px;">
            <h3>${item.name}</h3>
            <p>₹${Number(item.price).toLocaleString("en-IN")}</p>
            <button onclick="removeFromWishlist('${item.id}')">
                Remove ❤️
            </button>
        </div>
    `).join("");
}

displayWishlist();