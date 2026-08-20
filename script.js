/* =========================================================
   SWIFT STORE - MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       COMMON FUNCTIONS
       ===================================================== */

    function getCart() {
        return JSON.parse(localStorage.getItem("swiftCart")) || [];
    }

    function saveCart(cart) {
        localStorage.setItem("swiftCart", JSON.stringify(cart));
    }

    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    function showMessage(message) {
        let old = document.querySelector(".js-message");

        if (old) {
            old.remove();
        }

        const box = document.createElement("div");
        box.className = "js-message";

        box.textContent = message;

        box.style.position = "fixed";
        box.style.top = "90px";
        box.style.right = "20px";
        box.style.background = "#2563eb";
        box.style.color = "#fff";
        box.style.padding = "14px 22px";
        box.style.borderRadius = "8px";
        box.style.zIndex = "99999";
        box.style.boxShadow = "0 5px 20px rgba(0,0,0,.2)";

        document.body.appendChild(box);

        setTimeout(() => {
            box.remove();
        }, 2500);
    }


    /* =====================================================
       PRODUCT DATA
       ===================================================== */

    const products = [
        {
            name: "iPhone 15",
            price: 79999
        },
        {
            name: "Gaming Laptop",
            price: 69999
        },
        {
            name: "Smart Watch",
            price: 4999
        },
        {
            name: "Wireless Headphones",
            price: 2499
        },
        {
            name: "DSLR Camera",
            price: 45999
        },
        {
            name: "Sports Shoes",
            price: 2999
        },
        {
            name: "Travel Backpack",
            price: 1999
        },
        {
            name: "Bluetooth Speaker",
            price: 3499
        },
        {
            name: "Mechanical Keyboard",
            price: 4499
        },
        {
            name: "Gaming Mouse",
            price: 1299
        },
        {
            name: "Android Tablet",
            price: 18999
        },
        {
            name: "Men's Jacket",
            price: 2799
        }
    ];


    /* =====================================================
       ADD TO CART
       ===================================================== */

    function addToCart(name, price, image = "") {

        let cart = getCart();

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: Number(price),
                quantity: 1,
                image: image
            });
        }

        saveCart(cart);

        showMessage(name + " added to cart 🛒");

        updateCartCount();
    }


    /* =====================================================
       CART COUNT
       ===================================================== */

    function updateCartCount() {

        const cart = getCart();

        const count = cart.reduce(
            (total, item) => total + Number(item.quantity),
            0
        );

        document.querySelectorAll(
            ".fa-cart-shopping"
        ).forEach(icon => {

            let badge = icon.parentElement.querySelector(
                ".cart-count"
            );

            if (!badge) {

                badge = document.createElement("span");

                badge.className = "cart-count";

                badge.style.background = "red";
                badge.style.color = "white";
                badge.style.fontSize = "11px";
                badge.style.borderRadius = "50%";
                badge.style.padding = "2px 6px";
                badge.style.position = "absolute";
                badge.style.top = "-8px";
                badge.style.right = "-12px";

                icon.parentElement.style.position = "relative";

                icon.parentElement.appendChild(badge);
            }

            badge.textContent = count;
        });
    }


    /* =====================================================
       PRODUCT PAGE - ADD TO CART
       ===================================================== */

    document.querySelectorAll(
        ".product-card button, .products .card button"
    ).forEach(button => {

        const text = button.textContent.trim().toLowerCase();

        if (
            text.includes("add to cart") ||
            text === "add cart"
        ) {

            button.addEventListener("click", function () {

                const card = button.closest(
                    ".product-card, .card"
                );

                if (!card) return;

                const nameElement = card.querySelector("h3");

                const priceElement = card.querySelector(".price");

                if (!nameElement || !priceElement) return;

                const name = nameElement.textContent.trim();

                const priceText =
                    priceElement.textContent.replace(
                        /[^0-9.]/g,
                        ""
                    );

                const price = parseFloat(priceText);

                const image =
                    card.querySelector("img")?.src || "";

                addToCart(name, price, image);
            });
        }
    });


    /* =====================================================
       DEALS - ADD TO CART
       ===================================================== */

    document.querySelectorAll(".deal-btn").forEach(button => {

        button.addEventListener("click", function () {

            const card = button.closest(".deal-card");

            if (!card) return;

            const nameElement = card.querySelector("h3");

            const priceElement = card.querySelector(".price");

            if (!nameElement || !priceElement) return;

            const name = nameElement.textContent.trim();

            const priceText =
                priceElement.textContent
                    .replace(/,/g, "")
                    .match(/₹([\d]+)/);

            if (!priceText) return;

            const price = Number(priceText[1]);

            const image =
                card.querySelector("img")?.src || "";

            addToCart(name, price, image);
        });
    });


    /* =====================================================
       PRODUCT DETAILS PAGE
       ===================================================== */

    const detailSection =
        document.querySelector(".product-details");

    if (detailSection) {

        const quantityInput =
            document.querySelector(".qty-box input");

        const qtyButtons =
            document.querySelectorAll(".qty-box button");

        let quantity = 1;

        qtyButtons.forEach((button, index) => {

            button.addEventListener("click", function () {

                if (button.textContent.trim() === "+") {
                    quantity++;
                }

                if (
                    button.textContent.trim() === "-" &&
                    quantity > 1
                ) {
                    quantity--;
                }

                if (quantityInput) {
                    quantityInput.value = quantity;
                }
            });
        });


        /* Gallery */

        const mainImage =
            document.querySelector(".main-image img");

        document.querySelectorAll(
            ".gallery img"
        ).forEach(image => {

            image.addEventListener("click", function () {

                if (mainImage) {
                    mainImage.src = image.src;
                }

            });
        });


        /* Add product details item to cart */

        const cartButton =
            document.querySelector(".cart-btn");

        if (cartButton) {

            cartButton.addEventListener(
                "click",
                function () {

                    const name =
                        document.querySelector(
                            ".right h1"
                        )?.textContent.trim();

                    const priceText =
                        document.querySelector(
                            ".right .price"
                        )?.textContent
                            .replace(/[^0-9]/g, "");

                    const price =
                        Number(priceText);

                    if (!name || !price) return;

                    let cart = getCart();

                    const existing =
                        cart.find(item => item.name === name);

                    if (existing) {

                        existing.quantity += quantity;

                    } else {

                        cart.push({
                            name: name,
                            price: price,
                            quantity: quantity,
                            image:
                                mainImage?.src || ""
                        });
                    }

                    saveCart(cart);

                    showMessage(
                        name + " added to cart 🛒"
                    );

                    updateCartCount();
                }
            );
        }


        /* Buy Now */

        const buyButton =
            document.querySelector(".buy-btn");

        if (buyButton) {

            buyButton.addEventListener(
                "click",
                function () {

                    const cartButton =
                        document.querySelector(".cart-btn");

                    if (cartButton) {
                        cartButton.click();
                    }

                    setTimeout(() => {
                        window.location.href =
                            "cart.html";
                    }, 500);

                }
            );
        }
    }


    /* =====================================================
       CART PAGE
       ===================================================== */

    function renderCart() {

        const cartTable =
            document.querySelector(".cart-table tbody");

        if (!cartTable) return;

        let cart = getCart();

        cartTable.innerHTML = "";

        if (cart.length === 0) {

            cartTable.innerHTML = `
                <tr>
                    <td colspan="6"
                        style="text-align:center;padding:40px;">
                        <h3>Your cart is empty 🛒</h3>
                        <br>
                        <a href="products.html">
                            Continue Shopping
                        </a>
                    </td>
                </tr>
            `;

            updateSummary(0);

            return;
        }


        cart.forEach((item, index) => {

            const total =
                Number(item.price) *
                Number(item.quantity);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>
                    <img
                        src="${item.image || "https://picsum.photos/100"}"
                        alt="${item.name}"
                        style="width:80px;">
                </td>

                <td>${item.name}</td>

                <td>${formatPrice(item.price)}</td>

                <td>
                    <div class="qty-box">

                        <button class="minus">
                            -
                        </button>

                        <input
                            type="text"
                            value="${item.quantity}"
                            readonly
                        >

                        <button class="plus">
                            +
                        </button>

                    </div>
                </td>

                <td>
                    ${formatPrice(total)}
                </td>

                <td>
                    <button
                        class="remove-btn"
                        data-index="${index}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            `;

            cartTable.appendChild(row);


            const minus =
                row.querySelector(".minus");

            const plus =
                row.querySelector(".plus");

            const input =
                row.querySelector("input");


            minus.addEventListener(
                "click",
                function () {

                    if (item.quantity > 1) {

                        item.quantity--;

                        saveCart(cart);

                        renderCart();

                        updateCartCount();
                    }
                }
            );


            plus.addEventListener(
                "click",
                function () {

                    item.quantity++;

                    saveCart(cart);

                    renderCart();

                    updateCartCount();
                }
            );


            row.querySelector(
                ".remove-btn"
            ).addEventListener(
                "click",
                function () {

                    cart.splice(index, 1);

                    saveCart(cart);

                    renderCart();

                    updateCartCount();

                    showMessage(
                        "Product removed from cart"
                    );
                }
            );
        });


        const subtotal =
            cart.reduce(
                (total, item) =>
                    total +
                    item.price *
                    item.quantity,
                0
            );

        updateSummary(subtotal);
    }


    /* =====================================================
       CART SUMMARY
       ===================================================== */

    function updateSummary(subtotal) {

        const summary =
            document.querySelector(".summary");

        if (!summary) return;

        let shipping = subtotal >= 999 || subtotal === 0
            ? 0
            : 100;

        let gst = subtotal * 0.18;

        let discount =
            Number(
                localStorage.getItem(
                    "swiftDiscount"
                )
            ) || 0;

        let total =
            subtotal +
            shipping +
            gst -
            discount;


        const rows =
            summary.querySelectorAll("tr");

        rows.forEach(row => {

            const text =
                row.textContent.toLowerCase();

            const cells =
                row.querySelectorAll("td");

            if (cells.length < 2) return;

            if (text.includes("subtotal")) {
                cells[1].textContent =
                    formatPrice(subtotal);
            }

            if (text.includes("shipping")) {
                cells[1].textContent =
                    shipping === 0
                        ? "Free"
                        : formatPrice(shipping);
            }

            if (text.includes("gst")) {
                cells[1].textContent =
                    formatPrice(gst);
            }

            if (text.includes("discount")) {
                cells[1].textContent =
                    "-" + formatPrice(discount);
            }

            if (text.includes("total")) {
                cells[1].textContent =
                    formatPrice(total);
            }
        });
    }


    if (document.querySelector(".cart-table")) {
        renderCart();
    }


    /* =====================================================
       COUPON
       ===================================================== */

    document.querySelectorAll(
        ".coupon-box button"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const input =
                    button.parentElement.querySelector(
                        "input"
                    );

                if (!input) return;

                const coupon =
                    input.value.trim().toUpperCase();

                if (coupon === "SWIFT10") {

                    localStorage.setItem(
                        "swiftDiscount",
                        "500"
                    );

                    showMessage(
                        "Coupon applied! ₹500 discount 🎉"
                    );

                    renderCart();

                } else {

                    localStorage.setItem(
                        "swiftDiscount",
                        "0"
                    );

                    showMessage(
                        "Invalid coupon code ❌"
                    );
                }
            }
        );
    });


    /* =====================================================
       SEARCH PRODUCTS
       ===================================================== */

    const searchInput =
        document.querySelector(
            ".search input, .search-box input"
        );

    const searchButton =
        document.querySelector(
            ".search button, .search-box button"
        );


    function searchProducts() {

        if (!searchInput) return;

        const value =
            searchInput.value
                .trim()
                .toLowerCase();

        const cards =
            document.querySelectorAll(
                ".product-card, .products .card"
            );

        if (!cards.length) return;

        let found = false;

        cards.forEach(card => {

            const text =
                card.textContent.toLowerCase();

            if (text.includes(value)) {

                card.style.display = "";

                found = true;

            } else {

                card.style.display = "none";
            }
        });

        if (!found && value !== "") {
            showMessage(
                "No products found 🔍"
            );
        }
    }


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            searchProducts
        );
    }


    if (searchInput) {

        searchInput.addEventListener(
            "keyup",
            function (event) {

                if (event.key === "Enter") {
                    searchProducts();
                }

                if (searchInput.value === "") {

                    document.querySelectorAll(
                        ".product-card, .products .card"
                    ).forEach(card => {
                        card.style.display = "";
                    });
                }
            }
        );
    }


    /* =====================================================
       PRODUCT PRICE FILTER
       ===================================================== */

    const priceCheckboxes =
        document.querySelectorAll(
            ".sidebar input[type='checkbox']"
        );

    if (priceCheckboxes.length) {

        priceCheckboxes.forEach(
            checkbox => {

                checkbox.addEventListener(
                    "change",
                    function () {

                        filterProducts();
                    }
                );
            }
        );
    }


    function filterProducts() {

        const cards =
            document.querySelectorAll(
                ".products .card"
            );

        if (!cards.length) return;

        const checked =
            Array.from(priceCheckboxes)
                .map((checkbox, index) => ({
                    checked:
                        checkbox.checked,
                    index: index
                }))
                .filter(item => item.checked);


        if (checked.length === 0) {

            cards.forEach(
                card =>
                    card.style.display = ""
            );

            return;
        }


        cards.forEach(card => {

            const priceElement =
                card.querySelector(".price");

            if (!priceElement) return;

            const price =
                Number(
                    priceElement.textContent
                        .replace(/[^0-9]/g, "")
                );

            let show = false;


            checked.forEach(item => {

                if (item.index === 0 &&
                    price < 1000) {

                    show = true;
                }

                if (item.index === 1 &&
                    price >= 1000 &&
                    price <= 5000) {

                    show = true;
                }

                if (item.index === 2 &&
                    price > 5000 &&
                    price <= 20000) {

                    show = true;
                }

                if (item.index === 3 &&
                    price > 20000) {

                    show = true;
                }
            });


            card.style.display =
                show ? "" : "none";
        });
    }


    /* =====================================================
       CONTACT FORM
       ===================================================== */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const name =
                    document.getElementById("name")
                        ?.value.trim();

                const email =
                    document.getElementById("email")
                        ?.value.trim();

                const subject =
                    document.getElementById("subject")
                        ?.value.trim();

                const message =
                    document.getElementById("message")
                        ?.value.trim();


                if (!name ||
                    !email ||
                    !subject ||
                    !message) {

                    showMessage(
                        "Please fill all fields ❌"
                    );

                    return;
                }


                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email)) {

                    showMessage(
                        "Enter a valid email address"
                    );

                    return;
                }


                const messages =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftMessages"
                        )
                    ) || [];


                messages.push({
                    name,
                    email,
                    subject,
                    message,
                    date:
                        new Date().toLocaleString()
                });


                localStorage.setItem(
                    "swiftMessages",
                    JSON.stringify(messages)
                );


                showMessage(
                    "Message sent successfully ✅"
                );

                contactForm.reset();
            }
        );
    }


    /* =====================================================
       NEWSLETTER
       ===================================================== */

    document.querySelectorAll(
        ".newsletter form"
    ).forEach(form => {

        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const input =
                    form.querySelector(
                        "input[type='email']"
                    );

                if (!input ||
                    input.value.trim() === "") {

                    showMessage(
                        "Enter your email address"
                    );

                    return;
                }


                const email =
                    input.value.trim();

                const pattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (!pattern.test(email)) {

                    showMessage(
                        "Enter a valid email"
                    );

                    return;
                }


                let subscribers =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftSubscribers"
                        )
                    ) || [];


                if (!subscribers.includes(email)) {

                    subscribers.push(email);

                    localStorage.setItem(
                        "swiftSubscribers",
                        JSON.stringify(subscribers)
                    );
                }


                showMessage(
                    "Subscribed successfully 🎉"
                );

                form.reset();
            }
        );
    });


    /* =====================================================
       REGISTER
       ===================================================== */

    const registerForm =
        document.querySelector(
            ".register-card form"
        );

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const inputs =
                    registerForm.querySelectorAll(
                        "input"
                    );

                const name = inputs[0]?.value.trim();

                const email = inputs[1]?.value.trim();

                const phone = inputs[2]?.value.trim();

                const password = inputs[3]?.value;

                const confirmPassword =
                    inputs[4]?.value;

                const terms =
                    registerForm.querySelector(
                        ".terms input"
                    );


                if (!name ||
                    !email ||
                    !phone ||
                    !password ||
                    !confirmPassword) {

                    showMessage(
                        "Please fill all fields"
                    );

                    return;
                }


                if (password.length < 6) {

                    showMessage(
                        "Password must contain at least 6 characters"
                    );

                    return;
                }


                if (password !== confirmPassword) {

                    showMessage(
                        "Passwords do not match ❌"
                    );

                    return;
                }


                if (terms && !terms.checked) {

                    showMessage(
                        "Please accept Terms & Conditions"
                    );

                    return;
                }


                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                if (
                    users.some(
                        user =>
                            user.email === email
                    )
                ) {

                    showMessage(
                        "Email already registered"
                    );

                    return;
                }


                const gender =
                    registerForm.querySelector(
                        "input[name='gender']:checked"
                    )?.parentElement.textContent.trim()
                    || "";


                users.push({
                    name,
                    email,
                    phone,
                    password,
                    gender
                });


                localStorage.setItem(
                    "swiftUsers",
                    JSON.stringify(users)
                );


                showMessage(
                    "Registration successful 🎉"
                );


                setTimeout(() => {

                    window.location.href =
                        "login.html";

                }, 1200);
            }
        );
    }


    /* =====================================================
       LOGIN
       ===================================================== */

    const loginForm =
        document.querySelector(
            ".login-card form"
        );

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const email =
                    loginForm.querySelector(
                        "input[type='email']"
                    )?.value.trim();

                const password =
                    loginForm.querySelector(
                        "input[type='password']"
                    )?.value;


                if (!email || !password) {

                    showMessage(
                        "Enter email and password"
                    );

                    return;
                }


                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                const user =
                    users.find(
                        item =>
                            item.email === email &&
                            item.password === password
                    );


                if (!user) {

                    showMessage(
                        "Invalid email or password ❌"
                    );

                    return;
                }


                localStorage.setItem(
                    "swiftLoggedIn",
                    JSON.stringify(user)
                );


                showMessage(
                    "Login successful 🎉"
                );


                setTimeout(() => {

                    window.location.href =
                        "index.html";

                }, 1000);
            }
        );
    }


    /* =====================================================
       LOGIN BUTTON / USER STATUS
       ===================================================== */

    const loggedUser =
        JSON.parse(
            localStorage.getItem(
                "swiftLoggedIn"
            )
        );


    if (loggedUser) {

        document.querySelectorAll(
            "a.login, a.login-btn"
        ).forEach(button => {

            if (
                button.textContent
                    .trim()
                    .toLowerCase() === "login"
            ) {

                button.textContent =
                    "Logout";

                button.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                        localStorage.removeItem(
                            "swiftLoggedIn"
                        );

                        showMessage(
                            "Logged out successfully"
                        );

                        setTimeout(() => {
                            window.location.href =
                                "index.html";
                        }, 800);
                    }
                );
            }
        });
    }


    /* =====================================================
       FORGOT PASSWORD
       ===================================================== */

    const forgotPassword =
        document.querySelector(
            ".options a"
        );

    if (forgotPassword) {

        forgotPassword.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                const email =
                    prompt(
                        "Enter your registered email:"
                    );

                if (!email) return;

                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                const user =
                    users.find(
                        item =>
                            item.email === email
                    );


                if (user) {

                    alert(
                        "Password reset link would be sent to " +
                        email
                    );

                } else {

                    alert(
                        "Email is not registered."
                    );
                }
            }
        );
    }


    /* =====================================================
       SOCIAL LOGIN BUTTONS
       ===================================================== */

    document.querySelectorAll(
        ".social-login button"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const provider =
                    button.textContent.trim();

                showMessage(
                    provider +
                    " login is currently demo only."
                );
            }
        );
    });


    /* =====================================================
       WISHLIST
       ===================================================== */

    document.querySelectorAll(
        ".fa-heart"
    ).forEach(icon => {

        icon.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                const card =
                    icon.closest(
                        ".product-card, .card, .deal-card"
                    );

                let name =
                    card?.querySelector("h3")
                        ?.textContent.trim()
                    || "Product";


                let wishlist =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftWishlist"
                        )
                    ) || [];


                if (wishlist.includes(name)) {

                    wishlist =
                        wishlist.filter(
                            item =>
                                item !== name
                        );

                    icon.classList.remove(
                        "fa-solid"
                    );

                    icon.classList.add(
                        "fa-regular"
                    );

                    showMessage(
                        "Removed from wishlist"
                    );

                } else {

                    wishlist.push(name);

                    icon.classList.remove(
                        "fa-regular"
                    );

                    icon.classList.add(
                        "fa-solid"
                    );

                    showMessage(
                        "Added to wishlist ❤️"
                    );
                }


                localStorage.setItem(
                    "swiftWishlist",
                    JSON.stringify(wishlist)
                );
            }
        );
    });


    /* =====================================================
       DEALS COUNTDOWN
       ===================================================== */

    const days =
        document.getElementById("days");

    const hours =
        document.getElementById("hours");

    const minutes =
        document.getElementById("minutes");

    const seconds =
        document.getElementById("seconds");


    if (
        days &&
        hours &&
        minutes &&
        seconds
    ) {

        let endTime =
            localStorage.getItem(
                "swiftDealEnd"
            );


        if (!endTime) {

            endTime =
                Date.now() +
                (
                    2 *
                    24 *
                    60 *
                    60 *
                    1000
                );

            localStorage.setItem(
                "swiftDealEnd",
                endTime
            );
        }


        function updateCountdown() {

            const difference =
                Number(endTime) -
                Date.now();


            if (difference <= 0) {

                days.textContent = "00";
                hours.textContent = "00";
                minutes.textContent = "00";
                seconds.textContent = "00";

                return;
            }


            const d =
                Math.floor(
                    difference /
                    (1000 * 60 * 60 * 24)
                );

            const h =
                Math.floor(
                    (
                        difference /
                        (1000 * 60 * 60)
                    ) % 24
                );

            const m =
                Math.floor(
                    (
                        difference /
                        (1000 * 60)
                    ) % 60
                );

            const s =
                Math.floor(
                    (
                        difference /
                        1000
                    ) % 60
                );


            days.textContent =
                String(d).padStart(2, "0");

            hours.textContent =
                String(h).padStart(2, "0");

            minutes.textContent =
                String(m).padStart(2, "0");

            seconds.textContent =
                String(s).padStart(2, "0");
        }


        updateCountdown();

        setInterval(
            updateCountdown,
            1000
        );
    }


    /* =====================================================
       SHOP NOW BUTTON
       ===================================================== */

    document.querySelectorAll(
        ".hero .left button"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                window.location.href =
                    "products.html";

            }
        );
    });


    /* =====================================================
       BUY NOW BUTTONS ON HOME
       ===================================================== */

    document.querySelectorAll(
        ".product-card button"
    ).forEach(button => {

        if (
            button.textContent
                .trim()
                .toLowerCase() === "buy now"
        ) {

            button.addEventListener(
                "click",
                function () {

                    const card =
                        button.closest(
                            ".product-card"
                        );

                    const name =
                        card?.querySelector("h3")
                            ?.textContent.trim();

                    const priceText =
                        card?.querySelector(".price")
                            ?.textContent
                            .replace(
                                /[^0-9]/g,
                                ""
                            );

                    if (!name || !priceText)
                        return;

                    addToCart(
                        name,
                        Number(priceText)
                    );

                    setTimeout(() => {

                        window.location.href =
                            "cart.html";

                    }, 500);
                }
            );
        }
    });


    /* =====================================================
       PAGINATION DEMO
       ===================================================== */

    document.querySelectorAll(
        ".pagination a"
    ).forEach(link => {

        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                document.querySelectorAll(
                    ".pagination a"
                ).forEach(a =>
                    a.classList.remove("active")
                );

                link.classList.add("active");

                showMessage(
                    "Page " +
                    link.textContent.trim()
                );
            }
        );
    });


    /* =====================================================
       UPDATE CART COUNT ON PAGE LOAD
       ===================================================== */

    updateCartCount();

});