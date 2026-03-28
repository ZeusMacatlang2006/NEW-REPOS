
function increaseQty(button) {
    let input = button.parentElement.querySelector(".qty");
    input.value = parseInt(input.value) + 1;
}

function decreaseQty(button) {
    let input = button.parentElement.querySelector(".qty");
    let current = parseInt(input.value);
    if (current > 0) {
        input.value = current - 1;
    }
}


function computeTotal() {
    let age = parseInt(document.getElementById("ageInput").value);
    let quantities = document.querySelectorAll(".qty");
    let subtotal = 0;

    quantities.forEach(function(input) {
        let quantity = parseInt(input.value) || 0;
        let price = parseFloat(input.getAttribute("data-price"));
        subtotal += quantity * price;
    });

    let discount = 0;
    let seniorMessage = "";

    if (!isNaN(age) && age >= 60) {
        discount = subtotal * 0.12;
        seniorMessage = "Eligible for Senior Citizen Discount (12%)";
    } else if (!isNaN(age)) {
        seniorMessage = "Not Eligible for Senior Discount";
    } else {
        seniorMessage = "Please enter valid age";
    }

    let total = subtotal - discount;

    document.getElementById("seniorStatus").textContent = seniorMessage;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
}