const products = [
    {
        id: 1,
        name: "Smartphone",
        price: 14999,
        image: "https://placehold.co/300x200?text=Smartphone"
    },
    {
        id: 2,
        name: "Laptop",
        price: 45999,
        image: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1999,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 2999,
        image: "https://placehold.co/300x200?text=Watch"
    },
    {
        id: 5,
        name: "Shoes",
        price: 2499,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 6,
        name: "Camera",
        price: 25999,
        image: "https://placehold.co/300x200?text=Camera"
    }
];

let cart = [];

function displayProducts(items = products) {
    const container = document.getElementById("product-list");

    container.innerHTML = items.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} - ₹${item.price}</span>

            <div>
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        </div>
    `).join("");

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;
    document.getElementById("total").textContent = total;
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("search").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);
});

displayProducts();
updateCart();
