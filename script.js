let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            name: name,
            price: price,
            qty: 1
        });
    }

    displayCart();
}

function displayCart() {

    const body = document.getElementById("cartBody");
    const grandTotal = document.getElementById("grandTotal");

    body.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        const total = item.price * item.qty;
        subtotal += total;

        body.innerHTML += `
        <tr>
            <td>${item.name}</td>

            <td>
                <input
                    type="number"
                    min="1"
                    value="${item.qty}"
                    onchange="changeQty(${index}, this.value)">
            </td>

            <td>₹${item.price}</td>

            <td>₹${total}</td>

            <td>
                <button class="remove" onclick="removeItem(${index})">
                    X
                </button>
            </td>
        </tr>
        `;
    });

    // 5% GST
    let gst = subtotal * 0.05;

    // Grand Total
    let grand = subtotal + gst;

    grandTotal.textContent = grand.toFixed(2);
}

function changeQty(index, value) {

    let qty = parseInt(value);

    if (isNaN(qty) || qty <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].qty = qty;
    }

    displayCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}