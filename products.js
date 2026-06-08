const products = [

    {
        id: 1,
        name: "Windows 11 Pro",
        price: 199,
        rating: "★★★★★",
        offer: "20% OFF",
        stock: 25,
        image: "https://picsum.photos/400?1"
    },

    {
        id: 2,
        name: "MS Office 365",
        price: 149,
        rating: "★★★★☆",
        offer: "15% OFF",
        stock: 18,
        image: "https://picsum.photos/400?2"
    },

    {
        id: 3,
        name: "Adobe Creative Cloud",
        price: 299,
        rating: "★★★★★",
        offer: "25% OFF",
        stock: 12,
        image: "https://picsum.photos/400?3"
    }

];

const container =
    document.getElementById("productContainer");

products.forEach(product => {

    container.innerHTML += `

<div class="product">

<img src="${product.image}">

<h2>${product.name}</h2>

<p class="price">$${product.price}</p>

<p class="rating">${product.rating}</p>

<p class="offer">${product.offer}</p>

<p>Available: ${product.stock}</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

`;

});

function addToCart(id) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    cart.push(id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added To Cart");

}