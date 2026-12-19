function addProduct(id, name, price) {
    let cart = JSON.parse(
        localStorage.getItem("stylekartCart") || "[]"
    );

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("stylekartCart", JSON.stringify(cart));

    alert(name + " added to your cart successfully!");

}