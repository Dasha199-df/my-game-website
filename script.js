document.addEventListener("DOMContentLoaded", function () {

    // ===== КАТАЛОГ =====
    const btn = document.getElementById("catalogBtn");
    const menu = document.getElementById("catalogMenu");

    if (btn && menu) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            menu.style.display = menu.style.display === "block" ? "none" : "block";
        });
    }

    // ===== КОРЗИНА =====
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    window.addToCart = function (title, author, price, img) {

        const existing = cart.find(item => item.title === title);

        if (existing) {
            existing.qty++;
        } else {
            cart.push({
                title: title,
                author: author,
                price: Number(price),
                img: img,
                qty: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Книга добавлена в корзину");
    };

    function renderCart() {

        const cartItems = document.getElementById("cartItems");
        const totalPrice = document.getElementById("totalPrice");

        if (!cartItems) return;

        cartItems.innerHTML = "";

        let total = 0;

        cart.forEach((item, index) => {

            total += item.price * item.qty;

            const div = document.createElement("div");
            div.classList.add("cart-book");

            div.innerHTML = `
                <img src="${item.img}">
                <div>
                    <p>${item.title}</p>
                    <p>${item.author}</p>
                    <p>${item.price}</p>

                    <div class="counter">
                        <button onclick="minus(${index})">−</button>
                        <span>${item.qty}</span>
                        <button onclick="plus(${index})">+</button>
                    </div>

                    <button onclick="removeItem(${index})">Удалить</button>
                </div>
            `;

            cartItems.appendChild(div);
        });

        if (totalPrice) {
            totalPrice.textContent = total;
        }
    }

    window.plus = function (index) {
        cart[index].qty++;
        saveCart();
        renderCart();
    };

    window.minus = function (index) {
        cart[index].qty--;

        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }

        saveCart();
        renderCart();
    };

    window.removeItem = function (index) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    };

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // ===== ОПЛАТА =====
    window.pay = function () {
        if (cart.length === 0) {
            alert("Корзина пустая");
            return;
        }

        document.getElementById("payModal").style.display = "flex";
    };

    window.closePay = function () {
        document.getElementById("payModal").style.display = "none";
    };

    // ===== ВАЛИДАЦИЯ =====

    // телефон — только цифры
    const phoneInput = document.querySelector('input[type="tel"]');
    if (phoneInput) {
        phoneInput.addEventListener("input", function () {
            this.value = this.value.replace(/\D/g, "");
        });
    }

    // имя/фамилия — только буквы
    const nameInputs = document.querySelectorAll('input[type="text"]');
    nameInputs.forEach(input => {
        input.addEventListener("input", function () {
            this.value = this.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, "");
        });
    });

    // старт рендера
    renderCart();

});

const orderForm = document.getElementById("orderForm");

if(orderForm){

    orderForm.addEventListener("submit", async function(e){

        e.preventDefault();

        const formData = new FormData(orderForm);

        const response = await fetch("https://formspree.io/f/xpqeepbj", {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        if(response.ok){

            alert("Заказ успешно оформлен!");

            orderForm.reset();

            localStorage.removeItem("cart");

            location.reload();

        }else{

            alert("Ошибка отправки.");

        }

    });

}