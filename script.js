
// FOOD MENU
const foods = [
    {
        id: 1,
        name: "Chicken Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 3,
        name: "French Fries",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 129,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 5,
        name: "Pasta",
        price: 199,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        price: 119,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    }
];

// SHOPPING CART
let cart = [];

// DISPLAY FOOD ITEMS
function displayFoods(items) {
    const container = document.getElementById("food-container");

    container.innerHTML = "";

    if (items.length === 0) {
        container.textContent = "No food items found.";
        return;
    }

    items.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card";

        const img = document.createElement("img");
        img.src = food.image;
        img.alt = food.name;

        const title = document.createElement("h3");
        title.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.addEventListener("click", () => addToCart(food.id));

        card.append(img, title, price, button);
        container.appendChild(card);
    });
}

// ADD FOOD TO CART
function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// INCREASE OR DECREASE QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

// CALCULATE TOTAL
function calculateTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let totalQuantity = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = item.name + " - ₹" + item.price;

        const controls = document.createElement("div");
        controls.className = "quantity-buttons";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.addEventListener("click", () =>
            changeQuantity(item.id, -1)
        );

        const quantity = document.createElement("span");
        quantity.textContent = " " + item.quantity + " ";

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.addEventListener("click", () =>
            changeQuantity(item.id, 1)
        );

        controls.append(minus, quantity, plus);
        row.append(name, controls);

        cartItems.appendChild(row);
    });

    document.getElementById("cart-count").textContent = totalQuantity;

    document.getElementById("cart-total").textContent =
        calculateTotal();
}

// OPEN AND CLOSE CART
function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("hidden");
}

// OPEN CHECKOUT
function openCheckout() {
    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    document.getElementById("cart-panel").classList.add("hidden");

    document.getElementById("checkout-modal").classList.remove("hidden");
}

// CLOSE CHECKOUT
function closeCheckout() {
    document.getElementById("checkout-modal").classList.add("hidden");
}

// PLACE ORDER
document.getElementById("checkout-form").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const name = document.getElementById("customer-name").value;
        const phone = document.getElementById("customer-phone").value;
        const address = document.getElementById("customer-address").value;

        const orderNumber = Math.floor(10000 + Math.random() * 90000);

        const message =
            "Thank you, " + name + "!\n" +
            "Order number: #" + orderNumber + "\n" +
            "Phone: " + phone + "\n" +
            "Delivery address: " + address + "\n" +
            "Total amount: ₹" + calculateTotal();

        document.getElementById("order-message").textContent = message;

        document.getElementById("checkout-modal").classList.add("hidden");

        document.getElementById("confirmation").classList.remove("hidden");

        cart = [];

        updateCart();

        this.reset();
    }
);

// CLOSE ORDER CONFIRMATION
function closeConfirmation() {
    document.getElementById("confirmation").classList.add("hidden");
}

// SEARCH FOOD
document.getElementById("search").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(searchText)
    );

    displayFoods(filteredFoods);
});

// INITIALIZE WEBSITE
displayFoods(foods);
updateCart();
