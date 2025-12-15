const cardNameRegex = /^[A-Za-z\s]+$/;  
const cardNumberRegex = /^\d{4} \d{4} \d{4} \d{4}$/;  
const expirationDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;  
const cvvRegex = /^\d{3}$/;  

// General validation function for both desktop and mobile
function validateForm(isMobile = false) {
    const cardName = document.querySelector(isMobile ? "#mobile-card-name" : "#card-name").value;
    const cardNumber = document.querySelector(isMobile ? "#mobile-card-number" : "#card-number").value;
    const expirationDate = document.querySelector(isMobile ? "#mobile-expiration-date" : "#expiration-date").value;
    const cvv = document.querySelector(isMobile ? "#mobile-cvv" : "#cvv").value;

    let isValid = true;

    // Selectors for error messages
    const cardNameSelector = isMobile ? "#mobile-card-name" : "#card-name";
    const cardNumberSelector = isMobile ? "#mobile-card-number" : "#card-number";
    const expirationDateSelector = isMobile ? "#mobile-expiration-date" : "#expiration-date";
    const cvvSelector = isMobile ? "#mobile-cvv" : "#cvv";

    const cardNameError = isMobile ? "#mobile-name-error" : "#name-error";
    const cardNumberError = isMobile ? "#mobile-card-number-error" : "#card-number-error";
    const expirationDateError = isMobile ? "#mobile-expiration-date-error" : "#expiration-date-error";
    const cvvError = isMobile ? "#mobile-cvv-error" : "#cvv-error";

    // Validate Name
    if (!cardNameRegex.test(cardName)) {
        document.querySelector(cardNameSelector).classList.add("error");
        document.querySelector(cardNameError).style.display = "block";
        isValid = false;
    } else {
        document.querySelector(cardNameSelector).classList.remove("error");
        document.querySelector(cardNameError).style.display = "none";
    }

    // Validate Card Number
    if (!cardNumberRegex.test(cardNumber)) {
        document.querySelector(cardNumberSelector).classList.add("error");
        document.querySelector(cardNumberError).style.display = "block";
        isValid = false;
    } else {
        document.querySelector(cardNumberSelector).classList.remove("error");
        document.querySelector(cardNumberError).style.display = "none";
    }

    // Validate Expiration Date
    if (!expirationDateRegex.test(expirationDate)) {
        document.querySelector(expirationDateSelector).classList.add("error");
        document.querySelector(expirationDateError).style.display = "block";
        isValid = false;
    } else {
        document.querySelector(expirationDateSelector).classList.remove("error");
        document.querySelector(expirationDateError).style.display = "none";
    }

    // Validate CVV
    if (!cvvRegex.test(cvv)) {
        document.querySelector(cvvSelector).classList.add("error");
        document.querySelector(cvvError).style.display = "block";
        isValid = false;
    } else {
        document.querySelector(cvvSelector).classList.remove("error");
        document.querySelector(cvvError).style.display = "none";
    }

    return isValid;
}

// Show success modal and clear cart
function handlePaymentSuccess() {
    localStorage.clear();
    renderCartItems();
    document.querySelector("#success-modal").style.display = "flex";
}

// Close success modal on click
document.querySelector("#success-modal").addEventListener("click", () => {
    document.querySelector("#success-modal").style.display = "none";
});

// Desktop Pay button
document.querySelector(".invoice .pay-button").addEventListener("click", (e) => {
    e.preventDefault();
    if (validateForm(false)) {
        handlePaymentSuccess();
    }
});

// Mobile Pay button
document.querySelector("#mobileInvoiceModal .pay-button").addEventListener("click", (e) => {
    e.preventDefault();
    if (validateForm(true)) {
        handlePaymentSuccess();
        document.getElementById("mobileInvoiceModal").style.display = "none"; // close mobile modal
    }
});

// Card number formatting (desktop & mobile)
function formatCardNumber(input) {
    input.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 16) val = val.slice(0, 16);
        e.target.value = val.match(/.{1,4}/g)?.join(" ") || val;
    });
}
formatCardNumber(document.getElementById("card-number"));
formatCardNumber(document.getElementById("mobile-card-number"));

// Expiration date formatting (desktop & mobile)
function formatExpirationDate(input) {
    input.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2, 4);
        e.target.value = val;

        if (val.length >= 2) {
            let month = parseInt(val.slice(0, 2));
            if (month > 12) e.target.value = '12/' + val.slice(3, 5);
        }

        if (val.length === 5) {
            const currentYear = new Date().getFullYear() % 100;
            let enteredYear = parseInt(val.slice(3, 5));
            if (enteredYear < currentYear) e.target.value = val.slice(0, 2) + '/' + currentYear.toString().padStart(2, '0');
        }
    });
}
formatExpirationDate(document.getElementById("expiration-date"));
formatExpirationDate(document.getElementById("mobile-expiration-date"));

// Mobile modal open/close
document.getElementById("openInvoice").addEventListener("click", () => {
    document.getElementById("mobileInvoiceModal").style.display = "flex";
});
document.getElementById("closeInvoice").addEventListener("click", () => {
    document.getElementById("mobileInvoiceModal").style.display = "none";
});
