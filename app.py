import os
from flask import Flask, render_template, request, jsonify, session

app = Flask(__name__)
app.secret_key = os.environ.get(
    "SECRET_KEY",
    "local-development-key"
)

products = [
    {
        "id": 1,
        "name": "Premium Wireless Headphones",
        "category": "Electronics",
        "price": 1499,
        "old_price": 2999,
        "rating": 4.8,
        "reviews": 2450,
        "discount": 50,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        "id": 2,
        "name": "Smart Fitness Watch",
        "category": "Electronics",
        "price": 1999,
        "old_price": 3999,
        "rating": 4.6,
        "reviews": 1800,
        "discount": 50,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        "id": 3,
        "name": "Classic Fashion Sneakers",
        "category": "Fashion",
        "price": 1299,
        "old_price": 2499,
        "rating": 4.5,
        "reviews": 980,
        "discount": 48,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        "id": 4,
        "name": "Modern Stylish Backpack",
        "category": "Accessories",
        "price": 899,
        "old_price": 1599,
        "rating": 4.7,
        "reviews": 750,
        "discount": 44,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        "id": 5,
        "name": "Premium Sunglasses",
        "category": "Fashion",
        "price": 699,
        "old_price": 1399,
        "rating": 4.4,
        "reviews": 620,
        "discount": 50,
        "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        "id": 6,
        "name": "Luxury Skincare Collection",
        "category": "Beauty",
        "price": 1099,
        "old_price": 1899,
        "rating": 4.8,
        "reviews": 1200,
        "discount": 42,
        "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        "id": 7,
        "name": "Modern Home Lamp",
        "category": "Home",
        "price": 799,
        "old_price": 1499,
        "rating": 4.5,
        "reviews": 430,
        "discount": 47,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        "id": 8,
        "name": "Stylish Ladies Handbag",
        "category": "Fashion",
        "price": 1599,
        "old_price": 2999,
        "rating": 4.9,
        "reviews": 2100,
        "discount": 47,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    }
]


@app.route("/")
def home():
    return render_template("index.html", products=products)


@app.route("/add-to-cart", methods=["POST"])
def add_to_cart():
    data = request.get_json()
    product_id = str(data.get("id"))
    cart = session.get("cart", {})

    cart[product_id] = cart.get(product_id, 0) + 1

    session["cart"] = cart
    return jsonify({
        "success": True,
        "cart_count": sum(cart.values())
    })


@app.route("/cart")
def get_cart():
    cart = session.get("cart", {})
    cart_items = []

    for product in products:
        quantity = cart.get(str(product["id"]), 0)

        if quantity > 0:
            item = product.copy()
            item["quantity"] = quantity
            cart_items.append(item)

    total = sum(
        item["price"] * item["quantity"]
        for item in cart_items
    )

    return jsonify({
        "items": cart_items,
        "total": total,
        "cart_count": sum(cart.values())
    })


@app.route("/update-cart", methods=["POST"])
def update_cart():
    data = request.get_json()
    product_id = str(data.get("id"))
    quantity = int(data.get("quantity", 0))

    cart = session.get("cart", {})

    if quantity <= 0:
        cart.pop(product_id, None)
    else:
        cart[product_id] = quantity

    session["cart"] = cart

    return jsonify({
        "success": True,
        "cart_count": sum(cart.values())
    })


if __name__ == "__main__":
    app.run(debug=True)
