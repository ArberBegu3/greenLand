// Function to render items in the cart
function renderCartItems() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartQuantity = document.querySelector(".cart-quantity");
    const orderContainer = document.querySelector(".order-container");

    // Clear existing items in the container
    orderContainer.innerHTML = '';

    let subtotal = 0;

    cart.forEach(item => {
        // Price with tax (including the 0.4 increase, similar to single.js logic)
        const priceWithTax = item.price + 0.40;
        const discountPercentage = item.discountPercentage / 100;
        const finalPrice = priceWithTax * (1 - discountPercentage);  // Discounted price

        // Calculate total price for the item considering quantity
        const itemTotalPrice = finalPrice * item.quantity;
        subtotal += itemTotalPrice;

        // Shorten title and description for display
        const truncatedName = item.title.length > 10
            ? item.title.substring(0, 10) + "..."
            : item.title;

        const truncatedDescription = item.description.length > 40
            ? item.description.substring(0, 50) + "..."
            : item.description;

        // Link to single product page
        const productLink = `single.html?productId=${item.id}`;

        // Create order element
        const orderElement = document.createElement('div');
        orderElement.classList.add('order');
        orderElement.innerHTML = `
            <div class="order-details">
                <div class="order-image">
                    <a href="${productLink}">
                        <img src="${item.thumbnail}" alt="${item.title}">
                    </a>
                </div>
                <div class="order-name">
                    <h1 class="order-name">${truncatedName}</h1>
                    <p class="order-detail">${truncatedDescription}</p>
                </div>
            </div>
            <div class="quantity-selector">
                <span class="quantity">${item.quantity}</span>
                <div class="quantity-selectors">
                    <button class="quantity-btn-increase" onclick="updateQuantity(${item.id}, 'increase')">
                        <i class="fa-solid fa-caret-up"></i>
                    </button>
                    <button class="quantity-btn-decrease" onclick="updateQuantity(${item.id}, 'decrease')">
                        <i class="fa-solid fa-caret-down"></i>
                    </button>
                </div>
            </div>
            <div class="order-price">$${itemTotalPrice.toFixed(2)}</div>
            <div class="delete" onclick="removeItemFromCart(${item.id})">
                <i class="fa-solid fa-trash-can"></i>
            </div>
        `;
        orderContainer.appendChild(orderElement);
    });

    // Update cart quantity text
    cartQuantity.textContent = `You have ${cart.length} item${cart.length > 1 ? 's' : ''} in your cart`;

    // Calculate tax and total
    const tax = subtotal * 0.04; // 4% tax
    const total = subtotal + tax;

    // ===== Update Desktop Invoice =====
    const desktopInvoice = document.querySelector(".invoice .payment-summary");
    if (desktopInvoice) {
        const subtotalEl = desktopInvoice.querySelector(".subtotal-value");
        const taxEl = desktopInvoice.querySelector(".tax-value");
        const totalEl = desktopInvoice.querySelector(".total-value");

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    }

    // Update checkout button total (desktop)
    const checkoutTotalEl = document.querySelector(".checkout-total");
    if (checkoutTotalEl) {
        checkoutTotalEl.textContent = `$${total.toFixed(2)}`;
    }

    // ===== Update Mobile Checkout Bar =====
    const mobileTotalEl = document.querySelector(".mobile-total-price");
    if (mobileTotalEl) {
        mobileTotalEl.textContent = `Total: $${total.toFixed(2)}`;
    }

    // ===== Update Mobile Invoice Modal =====
    const mobileInvoice = document.querySelector(".mobile-invoice-modal .payment-summary");
    if (mobileInvoice) {
        const summaryDetails = mobileInvoice.querySelectorAll(".summary-detail p:last-child");
        const summaryTotal = mobileInvoice.querySelector(".summary-total p:last-child");

        if (summaryDetails.length >= 2) {
            summaryDetails[0].textContent = `$${subtotal.toFixed(2)}`; // Subtotal
            summaryDetails[1].textContent = `$${tax.toFixed(2)}`;      // Tax
        }
        if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`; // Total Payment
    }
}

// Function to update the quantity of an item in the cart
function updateQuantity(itemId, action) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(item => item.id === itemId);

    if (item) {
        if (action === 'increase') {
            item.quantity++;
        } else if (action === 'decrease') {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                removeItemFromCart(itemId);
                return;
            }
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        renderCartItems();
    }
}

// Function to remove an item from the cart
function removeItemFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== itemId);

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCartItems();
}

// Function to clear the cart after payment
function clearCartAfterPayment() {
    localStorage.removeItem('cart');
    renderCartItems();
}

// Pay button handler
document.querySelectorAll(".pay-button").forEach(button => {
    button.addEventListener("click", function(event){
        event.preventDefault();
        if (validateForm()) {
            clearCartAfterPayment();
            document.querySelector("#success-modal").style.display = "flex";
        }
    });
});
    
// Initialize cart on page load
document.addEventListener("DOMContentLoaded", renderCartItems);
