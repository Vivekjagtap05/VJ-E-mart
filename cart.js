const cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

document.getElementById("cartItems")
    .innerHTML =
    `Items in Cart: ${cart.length}`;

document.getElementById("totalPrice")
    .innerHTML =
    `Total Items: ${cart.length}`;