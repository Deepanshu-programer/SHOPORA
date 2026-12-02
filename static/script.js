
// ADD PRODUCT TO CART

async function addToCart(id) {
    try {
        const response = await fetch("/add-to-cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: id })
        });

        const data = await response.json();

        document.getElementById("cartCount").textContent =
            data.cart_count;

        showToast("Product added to cart!");
    } catch (error) {
        showToast("Unable to add product.");
    }
}


// DISPLAY CART

async function showCart() {
    document.getElementById("cartOverlay").classList.add("show");

    const response = await fetch("/cart");
    const data = await response.json();

    const container = document.getElementById("cartItems");

    document.getElementById("cartCount").textContent =
        data.cart_count;

    if (data.items.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("cartTotal").textContent = "₹0";
        return;
    }

    container.innerHTML = data.items.map(item => `
        <div class="cart-item">

            <img src="${item.image}" alt="">

            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>₹${item.price}</p>

                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>

        </div>
    `).join("");

    document.getElementById("cartTotal").textContent =
        "₹" + data.total;
}


// UPDATE QUANTITY

async function updateQuantity(id, quantity) {
    await fetch("/update-cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            quantity: quantity
        })
    });

    showCart();
}


// CLOSE CART

function hideCart() {
    document.getElementById("cartOverlay").classList.remove("show");
}

function closeCart(event) {
    if (event.target.id === "cartOverlay") {
        hideCart();
    }
}


// SEARCH PRODUCTS

function searchProducts() {
    const query = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let visible = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const name = card.dataset.name;
        const category = card.dataset.category.toLowerCase();

        const match = name.includes(query) ||
                      category.includes(query);

        card.style.display = match ? "" : "none";

        if (match) visible++;
    });

    document.getElementById("noResults").style.display =
        visible === 0 ? "block" : "none";

    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
}


// SEARCH ON ENTER

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    });


// CATEGORY FILTER

function filterCategory(category, button) {
    let visible = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const match = category === "All" ||
                      card.dataset.category === category;

        card.style.display = match ? "" : "none";

        if (match) visible++;
    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    } else {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            if (btn.textContent.trim() === category) {
                btn.classList.add("active");
            }
        });
    }

    document.getElementById("searchInput").value = "";

    document.getElementById("noResults").style.display =
        visible === 0 ? "block" : "none";

    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
}


// SORT PRODUCTS

function sortProducts() {
    const grid = document.getElementById("productGrid");

    const cards = Array.from(
        grid.querySelectorAll(".product-card")
    );

    const value = document.getElementById("sortSelect").value;

    if (value === "low") {
        cards.sort((a, b) =>
            Number(a.dataset.price) - Number(b.dataset.price)
        );
    }

    if (value === "high") {
        cards.sort((a, b) =>
            Number(b.dataset.price) - Number(a.dataset.price)
        );
    }

    cards.forEach(card => grid.appendChild(card));
}


// WISHLIST

document.querySelectorAll(".wishlist-btn").forEach(button => {
    button.addEventListener("click", function() {
        this.classList.toggle("liked");

        const icon = this.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");
    });
});


// NEWSLETTER

function subscribeNewsletter(event) {
    event.preventDefault();

    showToast("Thanks for subscribing!");

    event.target.reset();
}


// CHECKOUT PLACEHOLDER

function checkout() {
    showToast("Checkout integration coming soon!");
}


// TOAST NOTIFICATION

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// PREVENT HTML INJECTION IN PRODUCT NAMES

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
