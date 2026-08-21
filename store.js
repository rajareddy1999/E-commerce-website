/* =====================================================
   SWIFTSTORE - SHARED STORE ENGINE
===================================================== */


/* =====================================================
   PRODUCT DATABASE
===================================================== */

const products = [

    {
        id: 1,
        name: "Apple iPhone 15 Pro Max",
        price: 134900,
        category: "Electronics",
        tag: "Mobiles",
        rating: 4.9,
        image:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&auto=format&fit=crop&q=85",
        description:
            "Premium smartphone with powerful performance and advanced camera."
    },

    {
        id: 2,
        name: "HP Pavilion Gaming Laptop",
        price: 54999,
        category: "Electronics",
        tag: "Laptops",
        rating: 4.7,
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&auto=format&fit=crop&q=85",
        description:
            "Powerful laptop for work, entertainment and gaming."
    },

    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 26990,
        category: "Audio",
        tag: "Headphones",
        rating: 4.8,
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=85",
        description:
            "Premium wireless headphones with active noise cancellation."
    },

    {
        id: 4,
        name: "Galaxy Watch 6 Classic",
        price: 18499,
        category: "Electronics",
        tag: "Wearables",
        rating: 4.6,
        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=85",
        description:
            "Smart watch with health, fitness and notification features."
    },

    {
        id: 5,
        name: "Nike Air Zoom Pegasus",
        price: 9695,
        category: "Fashion",
        tag: "Footwear",
        rating: 4.8,
        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85",
        description:
            "Lightweight running shoes designed for comfort."
    },

    {
        id: 6,
        name: "LG OLED 55 4K TV",
        price: 89990,
        category: "Electronics",
        tag: "Television",
        rating: 4.7,
        image:
            "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&auto=format&fit=crop&q=85",
        description:
            "Immersive OLED picture quality for your home cinema."
    },

    {
        id: 7,
        name: "Premium Blue Fragrance",
        price: 11500,
        category: "Fashion",
        tag: "Fragrance",
        rating: 4.5,
        image:
            "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&auto=format&fit=crop&q=85",
        description:
            "Fresh and sophisticated fragrance for every occasion."
    },

    {
        id: 8,
        name: "Minimalist Daypack",
        price: 2899,
        category: "Fashion",
        tag: "Bags",
        rating: 4.6,
        image:
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=85",
        description:
            "Minimal backpack for college, work and travel."
    }

];



/* =====================================================
   PRICE FORMAT
===================================================== */

function formatPrice(price) {

    return "₹" +
        Number(price).toLocaleString("en-IN");

}



/* =====================================================
   CART
===================================================== */

function getCart() {

    return JSON.parse(
        localStorage.getItem("swiftCart")
    ) || [];

}


function saveCart(cart) {

    localStorage.setItem(
        "swiftCart",
        JSON.stringify(cart)
    );

}



/* =====================================================
   WISHLIST
===================================================== */

function getWishlist() {

    return JSON.parse(
        localStorage.getItem("swiftWishlist")
    ) || [];

}


function saveWishlist(wishlist) {

    localStorage.setItem(
        "swiftWishlist",
        JSON.stringify(wishlist)
    );

}



/* =====================================================
   HEADER COUNTS
===================================================== */

function updateHeaderCounts() {

    const cart = getCart();

    const wishlist = getWishlist();


    const totalCartItems =
        cart.reduce(
            (total, item) => {

                return total +
                    Number(item.quantity || 1);

            },
            0
        );


    const cartCount =
        document.getElementById(
            "cartCount"
        );


    const wishlistCount =
        document.getElementById(
            "wishlistCount"
        );


    if (cartCount) {

        cartCount.textContent =
            totalCartItems;

    }


    if (wishlistCount) {

        wishlistCount.textContent =
            wishlist.length;

    }

}



/* =====================================================
   ADD PRODUCT TO CART
===================================================== */

function addToCart(productId) {

    const product =
        products.find(
            item =>
                item.id === productId
        );


    if (!product) {

        return;

    }


    let cart =
        getCart();


    const existing =
        cart.find(
            item =>
                item.id === productId
        );


    if (existing) {

        existing.quantity =
            Number(existing.quantity || 1) + 1;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart(cart);

    updateHeaderCounts();


    showToast(
        "🛒 Added to cart!"
    );


    updateCartButtons();

}



/* =====================================================
   ADD / REMOVE WISHLIST
===================================================== */

function toggleWishlist(productId) {

    const product =
        products.find(
            item =>
                item.id === productId
        );


    if (!product) {

        return;

    }


    let wishlist =
        getWishlist();


    const index =
        wishlist.findIndex(
            item =>
                item.id === productId
        );


    if (index === -1) {

        wishlist.push(product);

        showToast(
            "❤️ Added to wishlist!"
        );

    }

    else {

        wishlist.splice(index, 1);

        showToast(
            "💔 Removed from wishlist!"
        );

    }


    saveWishlist(wishlist);

    updateHeaderCounts();

    renderProducts();

}



/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    let toast =
        document.getElementById(
            "toast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.id = "toast";

        toast.className = "toast";


        document.body.appendChild(
            toast
        );

    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            1800
        );

}



/* =====================================================
   PRODUCT PAGE STATE
===================================================== */

let currentCategory = "All";

let currentSearch = "";

let currentSort = "default";

let currentView = "grid";



/* =====================================================
   CHECK WISHLIST
===================================================== */

function isInWishlist(productId) {

    const wishlist =
        getWishlist();


    return wishlist.some(
        item =>
            item.id === productId
    );

}



/* =====================================================
   CREATE PRODUCT CARD
===================================================== */

function createProductCard(product) {

    const wishlistActive =
        isInWishlist(product.id);


    const wishlistIcon =
        wishlistActive
            ? "fa-solid fa-heart"
            : "fa-regular fa-heart";


    const cart =
        getCart();


    const inCart =
        cart.some(
            item =>
                item.id === product.id
        );


    return `

        <article
            class="product-card">


            <div
                class="product-image">


                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy">


                <span
                    class="product-tag">

                    ${product.tag}

                </span>


                <button
                    class="wishlist-btn
                    ${wishlistActive ? "active" : ""}"
                    onclick="toggleWishlist(${product.id})"
                    aria-label="Wishlist">

                    <i class="${wishlistIcon}"></i>

                </button>

            </div>


            <div
                class="product-info">


                <span
                    class="product-category">

                    ${product.category}

                </span>


                <h3>

                    ${product.name}

                </h3>


                <p
                    class="product-description">

                    ${product.description}

                </p>


                <div
                    class="product-rating">

                    <i
                        class="fa-solid fa-star"></i>

                    <strong>
                        ${product.rating}
                    </strong>

                    <span>
                        Excellent
                    </span>

                </div>


                <div
                    class="product-bottom">


                    <span
                        class="price">

                        ${formatPrice(product.price)}

                    </span>


                    <button
                        class="add-cart-btn
                        ${inCart ? "added" : ""}"
                        onclick="addToCart(${product.id})">


                        <i class="fa-solid
                        ${inCart ? "fa-check" : "fa-cart-plus"}"></i>


                        ${inCart ? "Added" : "Add to Cart"}


                    </button>


                </div>

            </div>

        </article>

    `;

}



/* =====================================================
   FILTER PRODUCTS
===================================================== */

function getFilteredProducts() {

    let result =
        [...products];


    /* CATEGORY */

    if (
        currentCategory !==
        "All"
    ) {

        result =
            result.filter(
                product =>
                    product.category ===
                    currentCategory
            );

    }


    /* SEARCH */

    if (
        currentSearch.trim() !== ""
    ) {

        const search =
            currentSearch
                .toLowerCase()
                .trim();


        result =
            result.filter(
                product =>

                    product.name
                        .toLowerCase()
                        .includes(search)

                    ||

                    product.category
                        .toLowerCase()
                        .includes(search)

                    ||

                    product.tag
                        .toLowerCase()
                        .includes(search)

            );

    }


    /* SORT */

    if (
        currentSort ===
        "low"
    ) {

        result.sort(
            (a,b) =>
                a.price - b.price
        );

    }


    if (
        currentSort ===
        "high"
    ) {

        result.sort(
            (a,b) =>
                b.price - a.price
        );

    }


    if (
        currentSort ===
        "rating"
    ) {

        result.sort(
            (a,b) =>
                b.rating - a.rating
        );

    }


    if (
        currentSort ===
        "name"
    ) {

        result.sort(
            (a,b) =>
                a.name.localeCompare(
                    b.name
                )
        );

    }


    return result;

}



/* =====================================================
   RENDER PRODUCTS
===================================================== */

function renderProducts() {

    const grid =
        document.getElementById(
            "productsGrid"
        );


    const noResults =
        document.getElementById(
            "noResults"
        );


    const resultText =
        document.getElementById(
            "resultText"
        );


    if (!grid) {

        return;

    }


    const result =
        getFilteredProducts();


    if (result.length === 0) {

        grid.innerHTML = "";

        noResults.classList.add(
            "show"
        );

    }

    else {

        noResults.classList.remove(
            "show"
        );


        grid.innerHTML =
            result
                .map(
                    createProductCard
                )
                .join("");

    }


    if (resultText) {

        resultText.textContent =
            `Showing ${result.length} of ${products.length} products`;

    }


    if (currentView === "list") {

        grid.classList.add(
            "list-view"
        );

    }

    else {

        grid.classList.remove(
            "list-view"
        );

    }

}



/* =====================================================
   UPDATE CART BUTTONS
===================================================== */

function updateCartButtons() {

    if (
        !document.getElementById(
            "productsGrid"
        )
    ) {

        return;

    }


    renderProducts();

}



/* =====================================================
   PRODUCT PAGE SETUP
===================================================== */

function setupProductPage() {

    const grid =
        document.getElementById(
            "productsGrid"
        );


    if (!grid) {

        return;

    }


    /* SEARCH */

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const clearSearch =
        document.getElementById(
            "clearSearch"
        );


    searchInput.addEventListener(
        "input",
        function() {

            currentSearch =
                this.value;


            if (
                this.value.trim() !== ""
            ) {

                clearSearch.classList.add(
                    "show"
                );

            }

            else {

                clearSearch.classList.remove(
                    "show"
                );

            }


            renderProducts();

        }
    );



    /* CLEAR SEARCH */

    clearSearch.addEventListener(
        "click",
        function() {

            searchInput.value = "";

            currentSearch = "";

            clearSearch.classList.remove(
                "show"
            );

            renderProducts();

        }
    );



    /* CATEGORY BUTTONS */

    const categoryButtons =
        document.querySelectorAll(
            ".filter-btn"
        );


    categoryButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                function() {


                    categoryButtons
                        .forEach(
                            btn =>
                                btn.classList.remove(
                                    "active"
                                )
                        );


                    this.classList.add(
                        "active"
                    );


                    currentCategory =
                        this.dataset.category;


                    renderProducts();

                }
            );

        }
    );



    /* SORT */

    const sortSelect =
        document.getElementById(
            "sortSelect"
        );


    sortSelect.addEventListener(
        "change",
        function() {

            currentSort =
                this.value;


            renderProducts();

        }
    );



    /* GRID VIEW */

    const gridView =
        document.getElementById(
            "gridView"
        );


    const listView =
        document.getElementById(
            "listView"
        );


    gridView.addEventListener(
        "click",
        function() {

            currentView =
                "grid";


            gridView.classList.add(
                "active"
            );


            listView.classList.remove(
                "active"
            );


            renderProducts();

        }
    );



    /* LIST VIEW */

    listView.addEventListener(
        "click",
        function() {

            currentView =
                "list";


            listView.classList.add(
                "active"
            );


            gridView.classList.remove(
                "active"
            );


            renderProducts();

        }
    );



    /* RESET */

    const reset =
        document.getElementById(
            "resetFilters"
        );


    reset.addEventListener(
        "click",
        function() {

            currentCategory =
                "All";


            currentSearch =
                "";


            currentSort =
                "default";


            searchInput.value =
                "";


            sortSelect.value =
                "default";


            clearSearch.classList.remove(
                "show"
            );


            categoryButtons
                .forEach(
                    button => {

                        button.classList.remove(
                            "active"
                        );


                        if (
                            button.dataset.category ===
                            "All"
                        ) {

                            button.classList.add(
                                "active"
                            );

                        }

                    }
                );


            renderProducts();

        }
    );


    renderProducts();

}



/* =====================================================
   MOBILE MENU
===================================================== */

function setupMobileMenu() {

    const menuBtn =
        document.getElementById(
            "menuBtn"
        );


    const navLinks =
        document.getElementById(
            "navLinks"
        );


    if (
        !menuBtn ||
        !navLinks
    ) {

        return;

    }


    menuBtn.addEventListener(
        "click",
        function() {

            navLinks.classList.toggle(
                "show"
            );


            const icon =
                menuBtn.querySelector(
                    "i"
                );


            if (
                navLinks.classList.contains(
                    "show"
                )
            ) {

                icon.className =
                    "fa-solid fa-xmark";

            }

            else {

                icon.className =
                    "fa-solid fa-bars";

            }

        }
    );

}



/* =====================================================
   YEAR
===================================================== */

function setupYear() {

    const year =
        document.getElementById(
            "year"
        );


    if (year) {

        year.textContent =
            new Date()
                .getFullYear();

    }

}



/* =====================================================
   HOMEPAGE FEATURED PRODUCTS
===================================================== */

function displayFeaturedProducts() {

    const container =
        document.getElementById(
            "featuredProducts"
        );


    if (!container) {

        return;

    }


    container.innerHTML =
        products
            .slice(0,4)
            .map(
                product => `

                <div
                    class="product-card">

                    <div
                        class="product-image">

                        <img
                            src="${product.image}"
                            alt="${product.name}">

                        <span
                            class="product-tag">

                            ${product.tag}

                        </span>

                    </div>


                    <div
                        class="product-body">

                        <div
                            class="product-rating">

                            <i
                                class="fa-solid fa-star"></i>

                            ${product.rating}

                        </div>


                        <h3>
                            ${product.name}
                        </h3>


                        <p>
                            ${product.description}
                        </p>


                        <div
                            class="product-bottom">

                            <span
                                class="product-price">

                                ${formatPrice(product.price)}

                            </span>


                            <button
                                class="product-add"
                                onclick="addToCart(${product.id})">

                                <i
                                    class="fa-solid fa-cart-plus">
                                </i>

                                Add

                            </button>

                        </div>

                    </div>

                </div>

            `
            )
            .join("");

}



/* =====================================================
   COUNTDOWN
===================================================== */

function setupCountdown() {

    const days =
        document.getElementById(
            "days"
        );


    if (!days) {

        return;

    }


    const endTime =
        Date.now() +
        3 *
        24 *
        60 *
        60 *
        1000;


    function update() {

        let diff =
            endTime -
            Date.now();


        if (diff < 0) {

            diff = 0;

        }


        const d =
            Math.floor(
                diff /
                86400000
            );


        const h =
            Math.floor(
                diff /
                3600000
            ) % 24;


        const m =
            Math.floor(
                diff /
                60000
            ) % 60;


        const s =
            Math.floor(
                diff /
                1000
            ) % 60;


        document.getElementById(
            "days"
        ).textContent =
            String(d).padStart(2,"0");


        document.getElementById(
            "hours"
        ).textContent =
            String(h).padStart(2,"0");


        document.getElementById(
            "minutes"
        ).textContent =
            String(m).padStart(2,"0");


        document.getElementById(
            "seconds"
        ).textContent =
            String(s).padStart(2,"0");

    }


    update();

    setInterval(
        update,
        1000
    );

}



/* =====================================================
   NEWSLETTER
===================================================== */

function setupNewsletter() {

    const form =
        document.getElementById(
            "newsletterForm"
        );


    if (!form) {

        return;

    }


    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const input =
                form.querySelector(
                    "input"
                );


            if (
                input.value.trim()
            ) {

                showToast(
                    "🎉 Thanks for subscribing!"
                );


                input.value = "";

            }

        }
    );

}

/* =====================================================
   WISHLIST PAGE
===================================================== */

function setupWishlistPage() {

    const grid =
        document.getElementById(
            "wishlistGrid"
        );

    if (!grid) {
        return;
    }


    const emptyWishlist =
        document.getElementById(
            "emptyWishlist"
        );

    const wishlistText =
        document.getElementById(
            "wishlistText"
        );


    function renderWishlist() {

        const wishlist =
            getWishlist();


        /* EMPTY */

        if (wishlist.length === 0) {

            grid.innerHTML = "";

            emptyWishlist.classList.add(
                "show"
            );


            if (wishlistText) {

                wishlistText.textContent =
                    "0 products saved";

            }

            return;
        }


        /* HAS PRODUCTS */

        emptyWishlist.classList.remove(
            "show"
        );


        if (wishlistText) {

            wishlistText.textContent =
                `${wishlist.length} ${
                    wishlist.length === 1
                        ? "product"
                        : "products"
                } saved`;

        }


        grid.innerHTML =
            wishlist.map(
                product => `

                <article
                    class="wishlist-card">


                    <div
                        class="wishlist-image">


                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy">


                        <span
                            class="wishlist-tag">

                            ${product.tag}

                        </span>


                        <button
                            class="remove-wishlist"
                            onclick="removeFromWishlist(${product.id})"
                            aria-label="Remove">

                            <i
                                class="fa-solid fa-trash">
                            </i>

                        </button>

                    </div>


                    <div
                        class="wishlist-info">


                        <span
                            class="wishlist-category">

                            ${product.category}

                        </span>


                        <h3>

                            ${product.name}

                        </h3>


                        <div
                            class="wishlist-rating">

                            <i
                                class="fa-solid fa-star">
                            </i>

                            <strong>
                                ${product.rating}
                            </strong>

                            <span>
                                Excellent
                            </span>

                        </div>


                        <div
                            class="wishlist-bottom">


                            <span
                                class="wishlist-price">

                                ${formatPrice(product.price)}

                            </span>


                            <button
                                class="move-cart-btn"
                                onclick="moveWishlistToCart(${product.id})">

                                <i
                                    class="fa-solid fa-cart-plus">
                                </i>

                                Move to Cart

                            </button>


                        </div>

                    </div>

                </article>

            `
            ).join("");

    }


    /* Initial render */

    renderWishlist();


    /* Make available globally */

    window.renderWishlist =
        renderWishlist;

}



/* =====================================================
   REMOVE FROM WISHLIST
===================================================== */

function removeFromWishlist(productId) {

    let wishlist =
        getWishlist();


    wishlist =
        wishlist.filter(
            product =>
                product.id !== productId
        );


    saveWishlist(wishlist);


    updateHeaderCounts();


    showToast(
        "💔 Removed from wishlist!"
    );


    if (
        typeof window.renderWishlist ===
        "function"
    ) {

        window.renderWishlist();

    }

}



/* =====================================================
   MOVE WISHLIST PRODUCT TO CART
===================================================== */

function moveWishlistToCart(productId) {

    const wishlist =
        getWishlist();


    const product =
        wishlist.find(
            item =>
                item.id === productId
        );


    if (!product) {

        return;

    }


    /* GET CART */

    let cart =
        getCart();


    /* CHECK EXISTING CART */

    const existing =
        cart.find(
            item =>
                item.id === productId
        );


    if (existing) {

        existing.quantity =
            Number(existing.quantity || 1) + 1;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    /* SAVE CART */

    saveCart(cart);


    /* REMOVE FROM WISHLIST */

    const updatedWishlist =
        wishlist.filter(
            item =>
                item.id !== productId
        );


    saveWishlist(
        updatedWishlist
    );


    updateHeaderCounts();


    showToast(
        "🛒 Product moved to cart!"
    );


    if (
        typeof window.renderWishlist ===
        "function"
    ) {

        window.renderWishlist();

    }

}

/* =====================================================
   CART PAGE
===================================================== */

let appliedCoupon = false;


/* =====================================================
   RENDER CART
===================================================== */

function setupCartPage() {

    const cartItemsContainer =
        document.getElementById("cartItems");


    if (!cartItemsContainer) {

        return;

    }


    const cartLayout =
        document.getElementById("cartLayout");


    const emptyCart =
        document.getElementById("emptyCart");


    const cartItemsText =
        document.getElementById("cartItemsText");


    const clearCartBtn =
        document.getElementById("clearCartBtn");


    const checkoutBtn =
        document.getElementById("checkoutBtn");


    const couponInput =
        document.getElementById("couponInput");


    const applyCoupon =
        document.getElementById("applyCoupon");


    const couponMessage =
        document.getElementById("couponMessage");


    const discountRow =
        document.getElementById("discountRow");


    const discountElement =
        document.getElementById("discount");


    const subtotalElement =
        document.getElementById("subtotal");


    const deliveryElement =
        document.getElementById("delivery");


    const gstElement =
        document.getElementById("gst");


    const grandTotalElement =
        document.getElementById("grandTotal");



    /* =================================================
       RENDER
    ================================================== */

    function renderCart() {

        const cart =
            getCart();


        /* EMPTY */

        if (cart.length === 0) {

            cartLayout.style.display =
                "none";

            emptyCart.classList.add(
                "show"
            );


            cartItemsText.textContent =
                "0 items";


            updateTotals();


            return;

        }


        /* HAS PRODUCTS */

        cartLayout.style.display =
            "grid";

        emptyCart.classList.remove(
            "show"
        );


        const totalItems =
            cart.reduce(
                (total, item) =>
                    total +
                    Number(
                        item.quantity || 1
                    ),
                0
            );


        cartItemsText.textContent =
            `${totalItems} ${
                totalItems === 1
                    ? "item"
                    : "items"
            }`;


        cartItemsContainer.innerHTML =
            cart.map(
                (item, index) => `

                <article
                    class="cart-item">


                    <!-- IMAGE -->

                    <div
                        class="cart-item-image">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                            loading="lazy">

                    </div>


                    <!-- INFORMATION -->

                    <div
                        class="cart-item-info">


                        <span
                            class="cart-item-category">

                            ${item.category}

                        </span>


                        <h3>

                            ${item.name}

                        </h3>


                        <p>

                            ${item.description || ""}

                        </p>


                        <div
                            class="cart-unit-price">

                            ${formatPrice(item.price)}
                            each

                        </div>


                        <!-- QUANTITY -->

                        <div
                            class="quantity-box">


                            <button
                                class="quantity-btn"
                                onclick="changeQuantity(${item.id}, -1)">

                                <i
                                    class="fa-solid fa-minus">
                                </i>

                            </button>


                            <span
                                class="quantity-value">

                                ${item.quantity || 1}

                            </span>


                            <button
                                class="quantity-btn"
                                onclick="changeQuantity(${item.id}, 1)">

                                <i
                                    class="fa-solid fa-plus">
                                </i>

                            </button>


                        </div>

                    </div>


                    <!-- RIGHT -->

                    <div
                        class="cart-item-right">


                        <strong
                            class="cart-item-total">

                            ${formatPrice(
                                item.price *
                                Number(
                                    item.quantity || 1
                                )
                            )}

                        </strong>


                        <button
                            class="remove-item"
                            onclick="removeCartItem(${item.id})"
                            aria-label="Remove">

                            <i
                                class="fa-solid fa-trash">
                            </i>

                        </button>

                    </div>

                </article>

            `
            ).join("");


        updateTotals();

    }



    /* =================================================
       TOTALS
    ================================================== */

    function updateTotals() {

        const cart =
            getCart();


        let subtotal = 0;


        cart.forEach(
            item => {

                subtotal +=
                    Number(item.price) *
                    Number(item.quantity || 1);

            }
        );


        /* COUPON */

        let discount = 0;


        if (appliedCoupon) {

            discount =
                subtotal * 0.10;

        }


        const afterDiscount =
            subtotal - discount;


        /* DELIVERY */

        let delivery = 0;


        if (
            afterDiscount > 0 &&
            afterDiscount < 999
        ) {

            delivery = 99;

        }


        /* GST */

        const gst =
            afterDiscount * 0.18;


        /* GRAND TOTAL */

        const grandTotal =
            afterDiscount +
            delivery +
            gst;


        subtotalElement.textContent =
            formatPrice(
                subtotal
            );


        discountElement.textContent =
            "-" +
            formatPrice(
                discount
            );


        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : formatPrice(delivery);


        gstElement.textContent =
            formatPrice(
                gst
            );


        grandTotalElement.textContent =
            formatPrice(
                grandTotal
            );


        if (appliedCoupon) {

            discountRow.classList.add(
                "show"
            );

        }

        else {

            discountRow.classList.remove(
                "show"
            );

        }


        if (checkoutBtn) {

            checkoutBtn.disabled =
                cart.length === 0;

        }

    }



    /* =================================================
       CLEAR CART
    ================================================== */

    clearCartBtn.addEventListener(
        "click",
        function() {

            const cart =
                getCart();


            if (
                cart.length === 0
            ) {

                showToast(
                    "Cart is already empty."
                );

                return;

            }


            const confirmClear =
                confirm(
                    "Are you sure you want to clear your cart?"
                );


            if (!confirmClear) {

                return;

            }


            saveCart([]);


            appliedCoupon =
                false;


            couponInput.value =
                "";


            couponMessage.textContent =
                "";


            updateHeaderCounts();


            renderCart();


            showToast(
                "🗑️ Cart cleared!"
            );

        }
    );



    /* =================================================
       APPLY COUPON
    ================================================== */

    applyCoupon.addEventListener(
        "click",
        function() {

            const code =
                couponInput.value
                    .trim()
                    .toUpperCase();


            if (code === "") {

                couponMessage.textContent =
                    "Please enter a coupon code.";

                couponMessage.className =
                    "coupon-message error";

                return;

            }


            if (
                code === "SWIFT10"
            ) {

                appliedCoupon =
                    true;


                couponMessage.textContent =
                    "✓ Coupon applied! You saved 10%.";

                couponMessage.className =
                    "coupon-message success";


                updateTotals();


                showToast(
                    "🎉 10% discount applied!"
                );

            }

            else {

                appliedCoupon =
                    false;


                couponMessage.textContent =
                    "Invalid coupon code.";

                couponMessage.className =
                    "coupon-message error";


                updateTotals();

            }

        }
    );



    /* =================================================
       CHECKOUT
    ================================================== */

    checkoutBtn.addEventListener(
        "click",
        function() {

            const cart =
                getCart();


            if (
                cart.length === 0
            ) {

                showToast(
                    "Your cart is empty."
                );

                return;

            }


            /*
             * Checkout page will be created
             * in PART 5.
             */

            window.location.href =
                "checkout.html";

        }
    );



    /* INITIAL */

    renderCart();

}



/* =====================================================
   CHANGE QUANTITY
===================================================== */

function changeQuantity(
    productId,
    amount
) {

    let cart =
        getCart();


    const item =
        cart.find(
            product =>
                product.id === productId
        );


    if (!item) {

        return;

    }


    item.quantity =
        Number(item.quantity || 1) +
        amount;


    if (
        item.quantity <= 0
    ) {

        cart =
            cart.filter(
                product =>
                    product.id !== productId
            );


        showToast(
            "🗑️ Product removed from cart."
        );

    }


    else if (
        amount > 0
    ) {

        showToast(
            "➕ Quantity increased."
        );

    }

    else {

        showToast(
            "➖ Quantity decreased."
        );

    }


    saveCart(cart);


    updateHeaderCounts();


    setupCartPage();

}



/* =====================================================
   REMOVE CART ITEM
===================================================== */

function removeCartItem(
    productId
) {

    let cart =
        getCart();


    cart =
        cart.filter(
            item =>
                item.id !== productId
        );


    saveCart(cart);


    updateHeaderCounts();


    showToast(
        "🗑️ Product removed."
    );


    setupCartPage();

}


/* =====================================================
   CHECKOUT PAGE
===================================================== */

function setupCheckoutPage() {

    const checkoutLayout =
        document.getElementById(
            "checkoutLayout"
        );


    if (!checkoutLayout) {

        return;

    }


    const checkoutEmpty =
        document.getElementById(
            "checkoutEmpty"
        );


    const cart =
        getCart();


    /* =================================================
       CHECK EMPTY CART
    ================================================== */

    if (cart.length === 0) {

        checkoutLayout.style.display =
            "none";

        checkoutEmpty.classList.add(
            "show"
        );

        return;

    }


    /* =================================================
       ELEMENTS
    ================================================== */

    const summaryProducts =
        document.getElementById(
            "summaryProducts"
        );


    const summaryItems =
        document.getElementById(
            "summaryItems"
        );


    const subtotalElement =
        document.getElementById(
            "checkoutSubtotal"
        );


    const discountRow =
        document.getElementById(
            "checkoutDiscountRow"
        );


    const discountElement =
        document.getElementById(
            "checkoutDiscount"
        );


    const deliveryElement =
        document.getElementById(
            "checkoutDelivery"
        );


    const gstElement =
        document.getElementById(
            "checkoutGst"
        );


    const totalElement =
        document.getElementById(
            "checkoutTotal"
        );


    const placeOrderBtn =
        document.getElementById(
            "placeOrderBtn"
        );


    const successOverlay =
        document.getElementById(
            "successOverlay"
        );


    const orderIdElement =
        document.getElementById(
            "orderId"
        );


    /* =================================================
       CALCULATE TOTALS
    ================================================== */

    let subtotal = 0;


    cart.forEach(
        item => {

            subtotal +=
                Number(item.price) *
                Number(item.quantity || 1);

        }
    );


    /*
     * We use the same SWIFT10 discount
     * if it was applied in the cart.
     */

    const couponApplied =
        localStorage.getItem(
            "swiftCoupon"
        ) === "SWIFT10";


    let discount = 0;


    if (couponApplied) {

        discount =
            subtotal * 0.10;

    }


    const afterDiscount =
        subtotal - discount;


    let delivery = 0;


    if (
        afterDiscount > 0 &&
        afterDiscount < 999
    ) {

        delivery = 99;

    }


    const gst =
        afterDiscount * 0.18;


    const grandTotal =
        afterDiscount +
        delivery +
        gst;



    /* =================================================
       DISPLAY PRODUCTS
    ================================================== */

    summaryProducts.innerHTML =
        cart.map(
            item => `

            <div
                class="summary-product">


                <div
                    class="summary-product-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}">

                </div>


                <div
                    class="summary-product-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <span>
                        Qty: ${item.quantity || 1}
                    </span>

                </div>


                <strong
                    class="summary-product-price">

                    ${formatPrice(
                        item.price *
                        Number(
                            item.quantity || 1
                        )
                    )}

                </strong>

            </div>

        `
        ).join("");


    const totalQuantity =
        cart.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.quantity || 1
                ),
            0
        );


    summaryItems.textContent =
        `${totalQuantity} ${
            totalQuantity === 1
                ? "item"
                : "items"
        }`;



    /* =================================================
       DISPLAY TOTALS
    ================================================== */

    subtotalElement.textContent =
        formatPrice(subtotal);


    if (discount > 0) {

        discountRow.classList.add(
            "show"
        );

        discountElement.textContent =
            "-" +
            formatPrice(discount);

    }

    else {

        discountRow.classList.remove(
            "show"
        );

    }


    deliveryElement.textContent =
        delivery === 0
            ? "FREE"
            : formatPrice(delivery);


    gstElement.textContent =
        formatPrice(gst);


    totalElement.textContent =
        formatPrice(grandTotal);



    /* =================================================
       PAYMENT SELECTION
    ================================================== */

    const paymentOptions =
        document.querySelectorAll(
            ".payment-option"
        );


    const cardDetails =
        document.getElementById(
            "cardDetails"
        );


    paymentOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                function() {

                    paymentOptions.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                    this.classList.add(
                        "active"
                    );


                    const radio =
                        this.querySelector(
                            "input"
                        );


                    radio.checked =
                        true;


                    if (
                        radio.value ===
                        "card"
                    ) {

                        cardDetails.classList.add(
                            "show"
                        );

                    }

                    else {

                        cardDetails.classList.remove(
                            "show"
                        );

                    }

                }
            );

        }
    );



    /* =================================================
       CARD NUMBER FORMAT
    ================================================== */

    const cardNumber =
        document.getElementById(
            "cardNumber"
        );


    if (cardNumber) {

        cardNumber.addEventListener(
            "input",
            function() {

                let value =
                    this.value
                        .replace(/\D/g, "")
                        .substring(0,16);


                value =
                    value.match(
                        /.{1,4}/g
                    )?.join(" ") || "";


                this.value =
                    value;

            }
        );

    }



    /* =================================================
       EXPIRY FORMAT
    ================================================== */

    const cardExpiry =
        document.getElementById(
            "cardExpiry"
        );


    if (cardExpiry) {

        cardExpiry.addEventListener(
            "input",
            function() {

                let value =
                    this.value
                        .replace(/\D/g, "")
                        .substring(0,4);


                if (
                    value.length >= 3
                ) {

                    value =
                        value.substring(0,2)
                        + "/" +
                        value.substring(2);

                }


                this.value =
                    value;

            }
        );

    }



    /* =================================================
       PHONE ONLY NUMBERS
    ================================================== */

    const phone =
        document.getElementById(
            "phone"
        );


    phone.addEventListener(
        "input",
        function() {

            this.value =
                this.value
                    .replace(/\D/g, "")
                    .substring(0,10);

        }
    );



    /* =================================================
       PINCODE ONLY NUMBERS
    ================================================== */

    const pincode =
        document.getElementById(
            "pincode"
        );


    pincode.addEventListener(
        "input",
        function() {

            this.value =
                this.value
                    .replace(/\D/g, "")
                    .substring(0,6);

        }
    );



    /* =================================================
       VALIDATION
    ================================================== */

    function validateForm() {

        let valid = true;


        const name =
            document.getElementById(
                "fullName"
            ).value.trim();


        const email =
            document.getElementById(
                "email"
            ).value.trim();


        const phoneValue =
            phone.value.trim();


        const address =
            document.getElementById(
                "address"
            ).value.trim();


        const city =
            document.getElementById(
                "city"
            ).value.trim();


        const state =
            document.getElementById(
                "state"
            ).value;


        const pincodeValue =
            pincode.value.trim();


        const terms =
            document.getElementById(
                "terms"
            ).checked;



        /* NAME */

        if (
            name.length < 3
        ) {

            document.getElementById(
                "nameError"
            ).textContent =
                "Please enter your full name.";

            valid = false;

        }

        else {

            document.getElementById(
                "nameError"
            ).textContent = "";

        }



        /* EMAIL */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(email)
        ) {

            document.getElementById(
                "emailError"
            ).textContent =
                "Enter a valid email address.";

            valid = false;

        }

        else {

            document.getElementById(
                "emailError"
            ).textContent = "";

        }



        /* PHONE */

        if (
            !/^[6-9]\d{9}$/.test(
                phoneValue
            )
        ) {

            document.getElementById(
                "phoneError"
            ).textContent =
                "Enter a valid 10-digit mobile number.";

            valid = false;

        }

        else {

            document.getElementById(
                "phoneError"
            ).textContent = "";

        }



        /* ADDRESS */

        if (
            address.length < 10
        ) {

            document.getElementById(
                "addressError"
            ).textContent =
                "Please enter your complete address.";

            valid = false;

        }

        else {

            document.getElementById(
                "addressError"
            ).textContent = "";

        }



        /* CITY */

        if (
            city.length < 2
        ) {

            document.getElementById(
                "cityError"
            ).textContent =
                "Please enter your city.";

            valid = false;

        }

        else {

            document.getElementById(
                "cityError"
            ).textContent = "";

        }



        /* STATE */

        if (
            state === ""
        ) {

            document.getElementById(
                "stateError"
            ).textContent =
                "Please select your state.";

            valid = false;

        }

        else {

            document.getElementById(
                "stateError"
            ).textContent = "";

        }



        /* PINCODE */

        if (
            !/^\d{6}$/.test(
                pincodeValue
            )
        ) {

            document.getElementById(
                "pincodeError"
            ).textContent =
                "Enter a valid 6-digit pincode.";

            valid = false;

        }

        else {

            document.getElementById(
                "pincodeError"
            ).textContent = "";

        }



        /* TERMS */

        if (!terms) {

            document.getElementById(
                "termsError"
            ).textContent =
                "Please accept the terms.";

            valid = false;

        }

        else {

            document.getElementById(
                "termsError"
            ).textContent = "";

        }


        return valid;

    }



    /* =================================================
       PLACE ORDER
    ================================================== */

    placeOrderBtn.addEventListener(
        "click",
        function() {


            if (
                !validateForm()
            ) {

                showToast(
                    "⚠️ Please complete all required fields."
                );

                return;

            }


            /* LOADING */

            placeOrderBtn.classList.add(
                "loading"
            );


            placeOrderBtn.innerHTML = `

                <span>
                    Processing Order...
                </span>

                <i
                    class="fa-solid fa-spinner">
                </i>

            `;


            /* SIMULATE ORDER */

            setTimeout(
                function() {

                    const orderId =
                        generateOrderId();


                    orderIdElement.textContent =
                        orderId;


                    /* SAVE ORDER */

                    const customer = {

                        name:
                            document.getElementById(
                                "fullName"
                            ).value.trim(),

                        email:
                            document.getElementById(
                                "email"
                            ).value.trim(),

                        phone:
                            phone.value.trim(),

                        address:
                            document.getElementById(
                                "address"
                            ).value.trim(),

                        city:
                            document.getElementById(
                                "city"
                            ).value.trim(),

                        state:
                            document.getElementById(
                                "state"
                            ).value,

                        pincode:
                            pincode.value.trim()

                    };


                    const payment =
                        document.querySelector(
                            'input[name="payment"]:checked'
                        ).value;


                    const order = {

                        id: orderId,

                        customer,

                        payment,

                        products: cart,

                        subtotal,

                        discount,

                        delivery,

                        gst,

                        total: grandTotal,

                        date:
                            new Date().toISOString()

                    };


                    localStorage.setItem(
                        "swiftLastOrder",
                        JSON.stringify(order)
                    );


                    /* CLEAR CART */

                    saveCart([]);


                    localStorage.removeItem(
                        "swiftCoupon"
                    );


                    updateHeaderCounts();


                    /* SUCCESS */

                    successOverlay.classList.add(
                        "show"
                    );


                    placeOrderBtn.classList.remove(
                        "loading"
                    );


                },
                1500
            );

        }
    );

}



/* =====================================================
   GENERATE ORDER ID
===================================================== */

function generateOrderId() {

    const random =
        Math.floor(
            100000 +
            Math.random() * 900000
        );


    return `SWIFT-${random}`;

}


/* =====================================================
   PART 6 - CATEGORIES PAGE
===================================================== */

function setupCategoriesPage() {

    const categoryGrid =
        document.getElementById("categoryGrid");

    /*
     * If we are not on categories.html,
     * stop here.
     */
    if (!categoryGrid) {
        return;
    }


    /* =================================================
       ELEMENTS
    ================================================= */

    const searchInput =
        document.getElementById("categorySearch");

    const noResults =
        document.getElementById("noResults");

    const categoryCards =
        document.querySelectorAll(
            ".category-card"
        );

    const categoryButtons =
        document.querySelectorAll(
            ".category-btn"
        );



    /* =================================================
       CATEGORY SEARCH
    ================================================= */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchValue =
                    this.value
                        .trim()
                        .toLowerCase();


                let found = false;


                categoryCards.forEach(
                    function (card) {

                        const category =
                            card
                                .dataset
                                .category
                                .toLowerCase();


                        const title =
                            card
                                .querySelector("h3")
                                .textContent
                                .toLowerCase();


                        const description =
                            card
                                .querySelector("p")
                                .textContent
                                .toLowerCase();


                        /*
                         * Check category,
                         * title and description.
                         */

                        if (
                            category.includes(searchValue) ||
                            title.includes(searchValue) ||
                            description.includes(searchValue)
                        ) {

                            card.style.display =
                                "block";

                            found = true;

                        }

                        else {

                            card.style.display =
                                "none";

                        }

                    }
                );


                /*
                 * Show / hide no-result message
                 */

                if (noResults) {

                    if (found) {

                        noResults.classList.remove(
                            "show"
                        );

                    }

                    else {

                        noResults.classList.add(
                            "show"
                        );

                    }

                }

            }
        );

    }



    /* =================================================
       CATEGORY BUTTONS
    ================================================= */

    categoryButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    /*
                     * Prevent card click
                     * from firing twice.
                     */

                    event.stopPropagation();


                    const category =
                        this.dataset.category;


                    if (!category) {
                        return;
                    }


                    /*
                     * Open Products page
                     * with category parameter.
                     */

                    window.location.href =
                        "products.html?category=" +
                        encodeURIComponent(
                            category
                        );

                }
            );

        }
    );



    /* =================================================
       CLICK CATEGORY CARD
    ================================================= */

    categoryCards.forEach(
        function (card) {

            card.addEventListener(
                "click",
                function () {

                    const button =
                        this.querySelector(
                            ".category-btn"
                        );


                    if (button) {

                        button.click();

                    }

                }
            );

        }
    );



    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn =
        document.getElementById("menuBtn");

    const navLinks =
        document.getElementById("navLinks");


    if (
        menuBtn &&
        navLinks
    ) {

        menuBtn.addEventListener(
            "click",
            function () {

                navLinks.classList.toggle(
                    "show"
                );

            }
        );

    }



    /* =================================================
       ESCAPE KEY - CLOSE MOBILE MENU
    ================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                if (navLinks) {

                    navLinks.classList.remove(
                        "show"
                    );

                }

            }

        }
    );



    /* =================================================
       ANIMATE CARDS ON SCROLL
    ================================================= */

    if (
        "IntersectionObserver"
        in window
    ) {

        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.15
                }
            );


        categoryCards.forEach(
            function (card) {

                observer.observe(card);

            }
        );

    }

}

/* =====================================================
   CATEGORY FILTER FROM URL
===================================================== */

function getCategoryFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    return params.get("category");

}

/* =====================================================
   CATEGORY MAPPING
===================================================== */

const categoryMap = {

    Electronics: [
        "Mobiles",
        "Laptops"
    ],

    Audio: [
        "Audio"
    ],

    Fashion: [
        "Fashion"
    ],

    Footwear: [
        "Footwear"
    ],

    Wearables: [
        "Wearables"
    ],

    Appliances: [
        "Appliances"
    ],

    Fragrance: [
        "Fragrance"
    ],

    Bags: [
        "Bags"
    ]

};

function filterProductsByCategory(
    products
) {

    const selectedCategory =
        getCategoryFromURL();


    /*
     * No category selected
     */

    if (!selectedCategory) {

        return products;

    }


    /*
     * Find matching product categories
     */

    const allowedCategories =
        categoryMap[
            selectedCategory
        ];


    /*
     * Unknown category
     */

    if (!allowedCategories) {

        return products;

    }


    /*
     * Filter products
     */

    return products.filter(
        function (product) {

            return allowedCategories.includes(
                product.category
            );

        }
    );

}


/* =====================================================
   PART 7 - ABOUT PAGE
===================================================== */

function setupAboutPage() {

    /*
     * Check if About page exists.
     */

    const aboutHero =
        document.querySelector(
            ".about-hero"
        );

    if (!aboutHero) {
        return;
    }


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn =
        document.getElementById(
            "menuBtn"
        );

    const navLinks =
        document.getElementById(
            "navLinks"
        );


    if (
        menuBtn &&
        navLinks
    ) {

        menuBtn.addEventListener(
            "click",
            function () {

                navLinks.classList.toggle(
                    "show"
                );

            }
        );

    }



    /* =================================================
       ANIMATED COUNTERS
    ================================================= */

    const counters =
        document.querySelectorAll(
            ".counter"
        );


    let counterStarted = false;


    function startCounters() {

        if (counterStarted) {
            return;
        }


        counterStarted = true;


        counters.forEach(
            function (counter) {

                const target =
                    Number(
                        counter.dataset.target
                    );


                let current = 0;


                const increment =
                    Math.max(
                        1,
                        Math.ceil(
                            target / 100
                        )
                    );


                function updateCounter() {

                    current += increment;


                    if (current >= target) {

                        counter.textContent =
                            target.toLocaleString();

                        return;

                    }


                    counter.textContent =
                        current.toLocaleString();


                    requestAnimationFrame(
                        updateCounter
                    );

                }


                updateCounter();

            }
        );

    }



    /* =================================================
       START COUNTERS WHEN STATS VISIBLE
    ================================================= */

    const statsSection =
        document.querySelector(
            ".stats-section"
        );


    if (
        statsSection &&
        "IntersectionObserver"
        in window
    ) {

        const statsObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                startCounters();

                                statsObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.3
                }
            );


        statsObserver.observe(
            statsSection
        );

    }

    else {

        startCounters();

    }



    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(
            ".story-grid, .mission-card, .value-card, .team-card, .section-heading"
        );


    if (
        "IntersectionObserver"
        in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "reveal-show"
                                );


                                revealObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(
            function (element) {

                element.classList.add(
                    "reveal"
                );


                revealObserver.observe(
                    element
                );

            }
        );

    }



    /* =================================================
       ESCAPE KEY
    ================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                if (navLinks) {

                    navLinks.classList.remove(
                        "show"
                    );

                }

            }

        }
    );

}

/* =====================================================
   PART 8 - CONTACT PAGE
===================================================== */

function setupContactPage() {

    const contactForm =
        document.getElementById(
            "contactForm"
        );


    /*
     * Not contact page
     */

    if (!contactForm) {
        return;
    }


    const nameInput =
        document.getElementById(
            "contactName"
        );


    const emailInput =
        document.getElementById(
            "contactEmail"
        );


    const subjectInput =
        document.getElementById(
            "contactSubject"
        );


    const messageInput =
        document.getElementById(
            "contactMessage"
        );


    const nameError =
        document.getElementById(
            "nameError"
        );


    const emailError =
        document.getElementById(
            "emailError"
        );


    const subjectError =
        document.getElementById(
            "subjectError"
        );


    const messageError =
        document.getElementById(
            "messageError"
        );


    const characterCount =
        document.getElementById(
            "characterCount"
        );


    const submitButton =
        document.getElementById(
            "submitContact"
        );


    const formSuccess =
        document.getElementById(
            "formSuccess"
        );



    /* =================================================
       CHARACTER COUNTER
    ================================================= */

    if (messageInput) {

        messageInput.addEventListener(
            "input",
            function () {

                const length =
                    this.value.length;


                characterCount.textContent =
                    length + " / 500";

            }
        );

    }



    /* =================================================
       VALIDATION FUNCTIONS
    ================================================= */

    function clearErrors() {

        nameError.textContent = "";

        emailError.textContent = "";

        subjectError.textContent = "";

        messageError.textContent = "";


        nameInput.classList.remove(
            "input-error"
        );

        emailInput.classList.remove(
            "input-error"
        );

        subjectInput.classList.remove(
            "input-error"
        );

        messageInput.classList.remove(
            "input-error"
        );

    }



    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);

    }



    function validateForm() {

        clearErrors();


        let valid = true;


        const name =
            nameInput.value.trim();


        const email =
            emailInput.value.trim();


        const subject =
            subjectInput.value.trim();


        const message =
            messageInput.value.trim();



        /* NAME */

        if (name.length < 2) {

            nameError.textContent =
                "Please enter your name.";

            nameInput.classList.add(
                "input-error"
            );

            valid = false;

        }



        /* EMAIL */

        if (!validateEmail(email)) {

            emailError.textContent =
                "Please enter a valid email.";

            emailInput.classList.add(
                "input-error"
            );

            valid = false;

        }



        /* SUBJECT */

        if (subject.length < 3) {

            subjectError.textContent =
                "Please enter a subject.";

            subjectInput.classList.add(
                "input-error"
            );

            valid = false;

        }



        /* MESSAGE */

        if (message.length < 10) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            messageInput.classList.add(
                "input-error"
            );

            valid = false;

        }


        return valid;

    }



    /* =================================================
       FORM SUBMIT
    ================================================= */

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /*
             * Validate
             */

            if (!validateForm()) {

                return;

            }


            /*
             * Loading state
             */

            submitButton.classList.add(
                "loading"
            );


            submitButton.querySelector(
                "span"
            ).textContent =
                "Sending...";


            submitButton.querySelector(
                "i"
            ).className =
                "fa-solid fa-spinner fa-spin";



            /*
             * Simulate sending
             *
             * Later you can connect this
             * to Firebase/backend/email API.
             */

            setTimeout(
                function () {

                    /*
                     * Save message locally
                     */

                    const messages =
                        JSON.parse(
                            localStorage.getItem(
                                "swiftMessages"
                            )
                        ) || [];


                    messages.push({

                        id: Date.now(),

                        name:
                            nameInput.value.trim(),

                        email:
                            emailInput.value.trim(),

                        subject:
                            subjectInput.value.trim(),

                        message:
                            messageInput.value.trim(),

                        date:
                            new Date().toISOString()

                    });


                    localStorage.setItem(
                        "swiftMessages",
                        JSON.stringify(
                            messages
                        )
                    );



                    /*
                     * Reset form
                     */

                    contactForm.reset();


                    characterCount.textContent =
                        "0 / 500";


                    clearErrors();



                    /*
                     * Restore button
                     */

                    submitButton.classList.remove(
                        "loading"
                    );


                    submitButton.querySelector(
                        "span"
                    ).textContent =
                        "Send Message";


                    submitButton.querySelector(
                        "i"
                    ).className =
                        "fa-solid fa-paper-plane";



                    /*
                     * Show success
                     */

                    formSuccess.classList.add(
                        "show"
                    );


                    showContactToast(
                        "✅ Message sent successfully!"
                    );



                    /*
                     * Hide success after 5 sec
                     */

                    setTimeout(
                        function () {

                            formSuccess.classList.remove(
                                "show"
                            );

                        },
                        5000
                    );


                },
                1200
            );

        }
    );



    /* =================================================
       FAQ
    ================================================= */

    const faqQuestions =
        document.querySelectorAll(
            ".faq-question"
        );


    faqQuestions.forEach(
        function (question) {

            question.addEventListener(
                "click",
                function () {

                    const faqItem =
                        this.parentElement;


                    const answer =
                        faqItem.querySelector(
                            ".faq-answer"
                        );


                    /*
                     * Close other FAQs
                     */

                    document
                        .querySelectorAll(
                            ".faq-item"
                        )
                        .forEach(
                            function (item) {

                                if (
                                    item !== faqItem
                                ) {

                                    item.classList.remove(
                                        "open"
                                    );


                                    const otherAnswer =
                                        item.querySelector(
                                            ".faq-answer"
                                        );


                                    otherAnswer.style.maxHeight =
                                        null;

                                }

                            }
                        );


                    /*
                     * Toggle current FAQ
                     */

                    faqItem.classList.toggle(
                        "open"
                    );


                    if (
                        faqItem.classList.contains(
                            "open"
                        )
                    ) {

                        answer.style.maxHeight =
                            answer.scrollHeight +
                            "px";

                    }

                    else {

                        answer.style.maxHeight =
                            null;

                    }

                }
            );

        }
    );



    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn =
        document.getElementById(
            "menuBtn"
        );


    const navLinks =
        document.getElementById(
            "navLinks"
        );


    if (
        menuBtn &&
        navLinks
    ) {

        menuBtn.addEventListener(
            "click",
            function () {

                navLinks.classList.toggle(
                    "show"
                );

            }
        );

    }



    /* =================================================
       ESCAPE KEY
    ================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                if (navLinks) {

                    navLinks.classList.remove(
                        "show"
                    );

                }

            }

        }
    );



    /* =================================================
       SHOW TOAST
    ================================================= */

    function showContactToast(
        message
    ) {

        let toast =
            document.getElementById(
                "toast"
            );


        if (!toast) {
            return;
        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

    }

}

/* =====================================================
   PART 9 - LOGIN & REGISTER
===================================================== */

function setupAuthPage() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");


    /*
     * If this is not login.html
     */

    if (!loginForm && !registerForm) {
        return;
    }


    /* =================================================
       TABS
    ================================================= */

    const loginTab =
        document.getElementById("loginTab");

    const registerTab =
        document.getElementById("registerTab");

    const loginFormBox =
        document.getElementById("loginFormBox");

    const registerFormBox =
        document.getElementById("registerFormBox");


    if (loginTab && registerTab) {

        loginTab.addEventListener(
            "click",
            function () {

                loginTab.classList.add("active");

                registerTab.classList.remove("active");

                loginFormBox.classList.add("active");

                registerFormBox.classList.remove("active");

            }
        );


        registerTab.addEventListener(
            "click",
            function () {

                registerTab.classList.add("active");

                loginTab.classList.remove("active");

                registerFormBox.classList.add("active");

                loginFormBox.classList.remove("active");

            }
        );

    }



    /* =================================================
       PASSWORD SHOW / HIDE
    ================================================= */

    const passwordButtons =
        document.querySelectorAll(
            ".password-toggle"
        );


    passwordButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const targetId =
                        this.dataset.target;

                    const input =
                        document.getElementById(
                            targetId
                        );

                    const icon =
                        this.querySelector("i");


                    if (
                        input.type ===
                        "password"
                    ) {

                        input.type =
                            "text";

                        icon.className =
                            "fa-regular fa-eye-slash";

                    }

                    else {

                        input.type =
                            "password";

                        icon.className =
                            "fa-regular fa-eye";

                    }

                }
            );

        }
    );



    /* =================================================
       PASSWORD STRENGTH
    ================================================= */

    const registerPassword =
        document.getElementById(
            "registerPassword"
        );

    const passwordStrength =
        document.getElementById(
            "passwordStrength"
        );


    if (
        registerPassword &&
        passwordStrength
    ) {

        registerPassword.addEventListener(
            "input",
            function () {

                const password =
                    this.value;


                passwordStrength.className =
                    "password-strength";


                if (!password) {
                    return;
                }


                let score = 0;


                if (
                    password.length >= 6
                ) {
                    score++;
                }


                if (
                    /[A-Z]/.test(password)
                ) {
                    score++;
                }


                if (
                    /[0-9]/.test(password)
                ) {
                    score++;
                }


                if (
                    /[^A-Za-z0-9]/.test(password)
                ) {
                    score++;
                }


                if (score <= 1) {

                    passwordStrength.classList.add(
                        "weak"
                    );

                }

                else if (score <= 2) {

                    passwordStrength.classList.add(
                        "medium"
                    );

                }

                else {

                    passwordStrength.classList.add(
                        "strong"
                    );

                }

            }
        );

    }



    /* =================================================
       REGISTER
    ================================================= */

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document
                        .getElementById(
                            "registerName"
                        )
                        .value
                        .trim();


                const email =
                    document
                        .getElementById(
                            "registerEmail"
                        )
                        .value
                        .trim()
                        .toLowerCase();


                const password =
                    document
                        .getElementById(
                            "registerPassword"
                        )
                        .value;


                const confirmPassword =
                    document
                        .getElementById(
                            "confirmPassword"
                        )
                        .value;


                const terms =
                    document
                        .getElementById(
                            "termsCheck"
                        )
                        .checked;


                const nameError =
                    document.getElementById(
                        "registerNameError"
                    );


                const emailError =
                    document.getElementById(
                        "registerEmailError"
                    );


                const passwordError =
                    document.getElementById(
                        "registerPasswordError"
                    );


                const confirmError =
                    document.getElementById(
                        "confirmPasswordError"
                    );


                const termsError =
                    document.getElementById(
                        "termsError"
                    );


                const message =
                    document.getElementById(
                        "registerMessage"
                    );


                /*
                 * Clear errors
                 */

                nameError.textContent = "";

                emailError.textContent = "";

                passwordError.textContent = "";

                confirmError.textContent = "";

                termsError.textContent = "";

                message.className =
                    "auth-message";


                let valid = true;


                /* NAME */

                if (name.length < 2) {

                    nameError.textContent =
                        "Please enter your full name.";

                    valid = false;

                }


                /* EMAIL */

                if (
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
                        .test(email)
                ) {

                    emailError.textContent =
                        "Enter a valid email address.";

                    valid = false;

                }


                /* PASSWORD */

                if (password.length < 6) {

                    passwordError.textContent =
                        "Password must contain at least 6 characters.";

                    valid = false;

                }


                /* CONFIRM */

                if (
                    password !==
                    confirmPassword
                ) {

                    confirmError.textContent =
                        "Passwords do not match.";

                    valid = false;

                }


                /* TERMS */

                if (!terms) {

                    termsError.textContent =
                        "Please accept the terms.";

                    valid = false;

                }


                if (!valid) {
                    return;
                }


                /*
                 * Get existing users
                 */

                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                /*
                 * Check duplicate email
                 */

                const existingUser =
                    users.find(
                        function (user) {

                            return user.email === email;

                        }
                    );


                if (existingUser) {

                    emailError.textContent =
                        "An account already exists with this email.";

                    return;

                }


                /*
                 * Create user
                 *
                 * NOTE:
                 * This is a frontend demo only.
                 * Do not store real passwords
                 * this way in production.
                 */

                const newUser = {

                    id: Date.now(),

                    name: name,

                    email: email,

                    password: password,

                    createdAt:
                        new Date().toISOString()

                };


                users.push(newUser);


                localStorage.setItem(
                    "swiftUsers",
                    JSON.stringify(users)
                );


                /*
                 * Save current user
                 */

                localStorage.setItem(
                    "swiftCurrentUser",
                    JSON.stringify({
                        id: newUser.id,
                        name: newUser.name,
                        email: newUser.email
                    })
                );


                /*
                 * Success
                 */

                message.textContent =
                    "✓ Account created successfully!";

                message.className =
                    "auth-message show success";


                showAuthToast(
                    "🎉 Welcome to SwiftStore!"
                );


                /*
                 * Go to products
                 */

                setTimeout(
                    function () {

                        window.location.href =
                            "products.html";

                    },
                    1200
                );

            }
        );

    }



    /* =================================================
       LOGIN
    ================================================= */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const email =
                    document
                        .getElementById(
                            "loginEmail"
                        )
                        .value
                        .trim()
                        .toLowerCase();


                const password =
                    document
                        .getElementById(
                            "loginPassword"
                        )
                        .value;


                const emailError =
                    document.getElementById(
                        "loginEmailError"
                    );


                const passwordError =
                    document.getElementById(
                        "loginPasswordError"
                    );


                const message =
                    document.getElementById(
                        "loginMessage"
                    );


                emailError.textContent = "";

                passwordError.textContent = "";

                message.className =
                    "auth-message";


                let valid = true;


                if (
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
                        .test(email)
                ) {

                    emailError.textContent =
                        "Enter a valid email address.";

                    valid = false;

                }


                if (!password) {

                    passwordError.textContent =
                        "Please enter your password.";

                    valid = false;

                }


                if (!valid) {
                    return;
                }


                /*
                 * Get users
                 */

                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                /*
                 * Find user
                 */

                const user =
                    users.find(
                        function (item) {

                            return (
                                item.email === email &&
                                item.password === password
                            );

                        }
                    );


                /*
                 * Invalid login
                 */

                if (!user) {

                    message.textContent =
                        "Invalid email or password.";

                    message.className =
                        "auth-message show error-message";

                    showAuthToast(
                        "❌ Invalid login details"
                    );

                    return;

                }


                /*
                 * Save current user
                 */

                localStorage.setItem(
                    "swiftCurrentUser",
                    JSON.stringify({

                        id: user.id,

                        name: user.name,

                        email: user.email

                    })
                );


                /*
                 * Remember me
                 */

                const remember =
                    document.getElementById(
                        "rememberMe"
                    ).checked;


                localStorage.setItem(
                    "swiftRememberMe",
                    remember
                );


                /*
                 * Success
                 */

                message.textContent =
                    "✓ Login successful!";

                message.className =
                    "auth-message show success";


                showAuthToast(
                    "👋 Welcome back!"
                );


                setTimeout(
                    function () {

                        window.location.href =
                            "products.html";

                    },
                    1000
                );

            }
        );

    }



    /* =================================================
       FORGOT PASSWORD
    ================================================= */

    const forgotPassword =
        document.getElementById(
            "forgotPassword"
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


                if (!email) {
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
                        function (item) {

                            return (
                                item.email ===
                                email
                                    .trim()
                                    .toLowerCase()
                            );

                        }
                    );


                if (user) {

                    showAuthToast(
                        "📧 Password reset instructions sent!"
                    );

                }

                else {

                    showAuthToast(
                        "❌ Email address not found."
                    );

                }

            }
        );

    }



    /* =================================================
       SOCIAL BUTTONS
    ================================================= */

    const socialButtons =
        document.querySelectorAll(
            ".social-login button"
        );


    socialButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    showAuthToast(
                        "Social login will be added later."
                    );

                }
            );

        }
    );



    /* =================================================
       TOAST
    ================================================= */

    function showAuthToast(message) {

        const toast =
            document.getElementById(
                "authToast"
            );


        if (!toast) {
            return;
        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

    }

}

/* =====================================================
   PART 10 - PROFILE / ACCOUNT PAGE
===================================================== */

function setupProfilePage() {

    const profilePage =
        document.querySelector(
            ".profile-main"
        );


    if (!profilePage) {
        return;
    }


    /* =================================================
       CURRENT USER
    ================================================= */

    let currentUser =
        JSON.parse(
            localStorage.getItem(
                "swiftCurrentUser"
            )
        );


    /*
     * If not logged in
     */

    if (!currentUser) {

        window.location.href =
            "login.html";

        return;

    }



    /* =================================================
       ELEMENTS
    ================================================= */

    const sidebarName =
        document.getElementById(
            "sidebarName"
        );


    const sidebarEmail =
        document.getElementById(
            "sidebarEmail"
        );


    const sidebarAvatar =
        document.getElementById(
            "sidebarAvatar"
        );


    const welcomeName =
        document.getElementById(
            "welcomeName"
        );


    const profileAvatar =
        document.getElementById(
            "profileAvatar"
        );


    const profileDisplayName =
        document.getElementById(
            "profileDisplayName"
        );


    const profileDisplayEmail =
        document.getElementById(
            "profileDisplayEmail"
        );


    const profileName =
        document.getElementById(
            "profileName"
        );


    const profileEmail =
        document.getElementById(
            "profileEmail"
        );


    const profilePhone =
        document.getElementById(
            "profilePhone"
        );



   /* =================================================
   DISPLAY USER
================================================= */

function getInitials(name) {

    if (!name) {
        return "U";
    }

    const words = name.trim().split(/\s+/);

    if (words.length === 1) {
        return words[0].charAt(0).toUpperCase();
    }

    return (
        words[0].charAt(0) +
        words[words.length - 1].charAt(0)
    ).toUpperCase();
}


function displayUser() {

    if (!currentUser) {
        console.warn("No current user found.");
        return;
    }


    const name =
        currentUser.name || "User";

    const email =
        currentUser.email || "user@example.com";

    const phone =
        currentUser.phone || "";

    const initials =
        getInitials(name);


    /* Sidebar */

    if (sidebarName) {
        sidebarName.textContent = name;
    }

    if (sidebarEmail) {
        sidebarEmail.textContent = email;
    }

    if (sidebarAvatar) {
        sidebarAvatar.textContent = initials;
    }


    /* Welcome */

    if (welcomeName) {
        welcomeName.textContent = name;
    }


    /* Profile */

    if (profileAvatar) {
        profileAvatar.textContent = initials;
    }

    if (profileDisplayName) {
        profileDisplayName.textContent = name;
    }

    if (profileDisplayEmail) {
        profileDisplayEmail.textContent = email;
    }


    /* Profile form */

    if (profileName) {
        profileName.value = name;
    }

    if (profileEmail) {
        profileEmail.value = email;
    }

    if (profilePhone) {
        profilePhone.value = phone;
    }

}


displayUser();

    /* =================================================
       CART COUNT
    ================================================= */

    function updateProfileStats() {

        const cart =
            JSON.parse(
                localStorage.getItem(
                    "swiftCart"
                )
            ) || [];


        const wishlist =
            JSON.parse(
                localStorage.getItem(
                    "swiftWishlist"
                )
            ) || [];


        const orders =
            JSON.parse(
                localStorage.getItem(
                    "swiftOrders"
                )
            ) || [];


        let cartQuantity = 0;


        cart.forEach(
            function (item) {

                cartQuantity +=
                    Number(
                        item.quantity || 1
                    );

            }
        );


        const cartStat =
            document.getElementById(
                "cartStat"
            );


        const wishlistStat =
            document.getElementById(
                "wishlistStat"
            );


        const orderStat =
            document.getElementById(
                "orderStat"
            );


        const cartCount =
            document.getElementById(
                "cartCount"
            );


        const wishlistCount =
            document.getElementById(
                "wishlistCount"
            );


        if (cartStat) {

            cartStat.textContent =
                cartQuantity;

        }


        if (wishlistStat) {

            wishlistStat.textContent =
                wishlist.length;

        }


        if (orderStat) {

            orderStat.textContent =
                orders.length;

        }


        if (cartCount) {

            cartCount.textContent =
                cartQuantity;

        }


        if (wishlistCount) {

            wishlistCount.textContent =
                wishlist.length;

        }

    }


    updateProfileStats();



    /* =================================================
       ACCOUNT MENU
    ================================================= */

    const menuItems =
        document.querySelectorAll(
            ".account-menu-item[data-section]"
        );


    const sections =
        document.querySelectorAll(
            ".profile-section"
        );


    menuItems.forEach(
        function (item) {

            item.addEventListener(
                "click",
                function () {

                    const target =
                        this.dataset.section;


                    menuItems.forEach(
                        function (menu) {

                            menu.classList.remove(
                                "active"
                            );

                        }
                    );


                    sections.forEach(
                        function (section) {

                            section.classList.remove(
                                "active"
                            );

                        }
                    );


                    this.classList.add(
                        "active"
                    );


                    const targetSection =
                        document.getElementById(
                            target + "Section"
                        );


                    if (targetSection) {

                        targetSection.classList.add(
                            "active"
                        );

                    }

                }
            );

        }
    );



    /* =================================================
       EDIT PROFILE
    ================================================= */

    const editButton =
        document.getElementById(
            "editProfileButton"
        );


    const profileActions =
        document.getElementById(
            "profileActions"
        );


    const cancelButton =
        document.getElementById(
            "cancelProfile"
        );


    if (editButton) {

        editButton.addEventListener(
            "click",
            function () {

                profileName.disabled =
                    false;


                profilePhone.disabled =
                    false;


                profileActions.classList.add(
                    "show"
                );


                profileName.focus();

            }
        );

    }



    /* =================================================
       CANCEL EDIT
    ================================================= */

    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            function () {

                profileName.value =
                    currentUser.name;


                profilePhone.value =
                    currentUser.phone || "";


                profileName.disabled =
                    true;


                profilePhone.disabled =
                    true;


                profileActions.classList.remove(
                    "show"
                );

            }
        );

    }



    /* =================================================
       SAVE PROFILE
    ================================================= */

    const profileForm =
        document.getElementById(
            "profileForm"
        );


    if (profileForm) {

        profileForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const newName =
                    profileName.value.trim();


                const newPhone =
                    profilePhone.value.trim();


                if (newName.length < 2) {

                    showProfileToast(
                        "Please enter a valid name."
                    );

                    return;

                }


                /*
                 * Update current user
                 */

                currentUser.name =
                    newName;


                currentUser.phone =
                    newPhone;


                localStorage.setItem(
                    "swiftCurrentUser",
                    JSON.stringify(
                        currentUser
                    )
                );


                /*
                 * Also update user
                 * inside swiftUsers
                 */

                const users =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftUsers"
                        )
                    ) || [];


                const userIndex =
                    users.findIndex(
                        function (user) {

                            return (
                                user.id ===
                                currentUser.id
                            );

                        }
                    );


                if (userIndex !== -1) {

                    users[userIndex].name =
                        newName;

                    users[userIndex].phone =
                        newPhone;


                    localStorage.setItem(
                        "swiftUsers",
                        JSON.stringify(
                            users
                        )
                    );

                }


                /*
                 * Update UI
                 */

                displayUser();


                profileName.disabled =
                    true;


                profilePhone.disabled =
                    true;


                profileActions.classList.remove(
                    "show"
                );


                showProfileToast(
                    "✓ Profile updated successfully!"
                );

            }
        );

    }



    /* =================================================
       LOGOUT MODAL
    ================================================= */

    const logoutButton =
        document.getElementById(
            "logoutButton"
        );


    const logoutModal =
        document.getElementById(
            "logoutModal"
        );


    const cancelLogout =
        document.getElementById(
            "cancelLogout"
        );


    const confirmLogout =
        document.getElementById(
            "confirmLogout"
        );


    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                logoutModal.classList.add(
                    "show"
                );

            }
        );

    }


    if (cancelLogout) {

        cancelLogout.addEventListener(
            "click",
            function () {

                logoutModal.classList.remove(
                    "show"
                );

            }
        );

    }


    if (confirmLogout) {

        confirmLogout.addEventListener(
            "click",
            function () {

                /*
                 * Remove logged-in user
                 */

                localStorage.removeItem(
                    "swiftCurrentUser"
                );


                localStorage.removeItem(
                    "swiftRememberMe"
                );


                showProfileToast(
                    "👋 You have been logged out."
                );


                setTimeout(
                    function () {

                        window.location.href =
                            "login.html";

                    },
                    800
                );

            }
        );

    }



    /* =================================================
       CLOSE MODAL OUTSIDE
    ================================================= */

    if (logoutModal) {

        logoutModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    logoutModal
                ) {

                    logoutModal.classList.remove(
                        "show"
                    );

                }

            }
        );

    }



    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn =
        document.getElementById(
            "menuBtn"
        );


    const navLinks =
        document.getElementById(
            "navLinks"
        );


    if (
        menuBtn &&
        navLinks
    ) {

        menuBtn.addEventListener(
            "click",
            function () {

                navLinks.classList.toggle(
                    "show"
                );

            }
        );

    }



    /* =================================================
       TOAST
    ================================================= */

    function showProfileToast(
        message
    ) {

        const toast =
            document.getElementById(
                "profileToast"
            );


        if (!toast) {
            return;
        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

    }

}

/* =====================================================
   PART 11 - ORDERS PAGE
===================================================== */

function setupOrdersPage() {

    const ordersList =
        document.getElementById("ordersList");


    if (!ordersList) {
        return;
    }


    /* =================================================
       CURRENT USER
    ================================================= */

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "swiftCurrentUser"
            )
        );


    /*
     * Login required
     */

    if (!currentUser) {

        window.location.href =
            "login.html";

        return;

    }



    /* =================================================
       ELEMENTS
    ================================================= */

    const emptyOrders =
        document.getElementById(
            "emptyOrders"
        );


    const orderModal =
        document.getElementById(
            "orderModal"
        );


    const orderModalContent =
        document.getElementById(
            "orderModalContent"
        );


    const closeOrderModal =
        document.getElementById(
            "closeOrderModal"
        );


    const cancelModal =
        document.getElementById(
            "cancelModal"
        );


    const cancelNo =
        document.getElementById(
            "cancelNo"
        );


    const cancelYes =
        document.getElementById(
            "cancelYes"
        );


    let selectedOrderId =
        null;


    let currentFilter =
        "all";



    /* =================================================
       GET ORDERS
    ================================================= */

    function getOrders() {

        return JSON.parse(
            localStorage.getItem(
                "swiftOrders"
            )
        ) || [];

    }



    /* =================================================
       SAVE ORDERS
    ================================================= */

    function saveOrders(orders) {

        localStorage.setItem(
            "swiftOrders",
            JSON.stringify(
                orders
            )
        );

    }



    /* =================================================
       FORMAT DATE
    ================================================= */

    function formatDate(date) {

        if (!date) {
            return "Unknown date";
        }


        const formatted =
            new Date(date);


        return formatted.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    }



    /* =================================================
       FORMAT CURRENCY
    ================================================= */

    function formatCurrency(amount) {

        return Number(
            amount || 0
        ).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        );

    }



    /* =================================================
       STATUS CLASS
    ================================================= */

    function statusClass(status) {

        return String(status)
            .toLowerCase();

    }



    /* =================================================
       RENDER ORDERS
    ================================================= */

    function renderOrders() {

        const orders =
            getOrders();


        let filteredOrders;


        if (
            currentFilter ===
            "all"
        ) {

            filteredOrders =
                orders;

        }

        else {

            filteredOrders =
                orders.filter(
                    function (order) {

                        return (
                            order.status ===
                            currentFilter
                        );

                    }
                );

        }


        /*
         * Empty state
         */

        if (
            filteredOrders.length ===
            0
        ) {

            ordersList.innerHTML = "";

            emptyOrders.classList.add(
                "show"
            );

            return;

        }


        emptyOrders.classList.remove(
            "show"
        );


        /*
         * Newest orders first
         */

        filteredOrders.sort(
            function (a, b) {

                return (
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
                );

            }
        );


        ordersList.innerHTML =
            filteredOrders
                .map(
                    createOrderCard
                )
                .join("");



        /*
         * Buttons
         */

        attachOrderEvents();

    }



    /* =================================================
       CREATE ORDER CARD
    ================================================= */

    function createOrderCard(order) {

        const products =
            order.items || [];


        const previewProducts =
            products.slice(0, 4);


        const productHTML =
            previewProducts
                .map(
                    function (item) {

                        return `

                            <div class="order-product">

                                <img
                                    src="${item.image || "https://via.placeholder.com/90"}"
                                    alt="${escapeHTML(item.name || "Product")}"
                                >

                                <div class="order-product-info">

                                    <h4>
                                        ${escapeHTML(
                                            item.name ||
                                            "Product"
                                        )}
                                    </h4>

                                    <span>
                                        Qty: ${item.quantity || 1}
                                    </span>

                                </div>

                            </div>

                        `;

                    }
                )
                .join("");


        const remaining =
            products.length -
            previewProducts.length;


        const moreHTML =
            remaining > 0
                ? `

                    <div class="order-product">

                        <div
                            style="
                                height:75px;
                                display:grid;
                                place-items:center;
                                background:#f2f4f7;
                                color:#667085;
                                font-size:10px;
                                font-weight:700;
                            "
                        >

                            +${remaining}

                        </div>

                        <div class="order-product-info">

                            <span>
                                more items
                            </span>

                        </div>

                    </div>

                `
                : "";


        const status =
            order.status ||
            "Processing";


        const canCancel =
            status === "Processing";


        return `

            <article
                class="order-card"
                data-order-id="${order.id}"
            >


                <div class="order-top">

                    <div>

                        <div class="order-number">

                            Order #${escapeHTML(
                                String(order.id)
                            )}

                        </div>

                        <div class="order-date">

                            Placed on
                            ${formatDate(
                                order.createdAt
                            )}

                        </div>

                    </div>


                    <span
                        class="status ${statusClass(status)}">

                        ${escapeHTML(status)}

                    </span>

                </div>



                <div class="order-body">


                    <div class="order-products">

                        ${productHTML}

                        ${moreHTML}

                    </div>



                    <div class="order-bottom">


                        <div class="order-total">

                            Total

                            <strong>

                                ${formatCurrency(
                                    order.total
                                )}

                            </strong>

                        </div>


                        <div class="order-actions">


                            <button
                                class="order-action view-order"
                                data-id="${order.id}"
                            >

                                <i class="fa-regular fa-eye"></i>

                                View Details

                            </button>


                            ${
                                canCancel
                                ?

                                `

                                <button
                                    class="order-action cancel-order"
                                    data-id="${order.id}"
                                >

                                    <i class="fa-solid fa-xmark"></i>

                                    Cancel

                                </button>

                                `

                                :

                                ""
                            }


                            <button
                                class="order-action primary reorder-order"
                                data-id="${order.id}"
                            >

                                <i class="fa-solid fa-rotate-right"></i>

                                Reorder

                            </button>


                        </div>

                    </div>

                </div>

            </article>

        `;

    }



    /* =================================================
       ESCAPE HTML
    ================================================= */

    function escapeHTML(value) {

        return String(value)
            .replace(
                /&/g,
                "&amp;"
            )
            .replace(
                /</g,
                "&lt;"
            )
            .replace(
                />/g,
                "&gt;"
            )
            .replace(
                /"/g,
                "&quot;"
            )
            .replace(
                /'/g,
                "&#039;"
            );

    }



    /* =================================================
       ATTACH EVENTS
    ================================================= */

    function attachOrderEvents() {


        /*
         * View
         */

        document
            .querySelectorAll(
                ".view-order"
            )
            .forEach(
                function (button) {

                    button.addEventListener(
                        "click",
                        function () {

                            const id =
                                this.dataset.id;

                            showOrderDetails(
                                id
                            );

                        }
                    );

                }
            );



        /*
         * Cancel
         */

        document
            .querySelectorAll(
                ".cancel-order"
            )
            .forEach(
                function (button) {

                    button.addEventListener(
                        "click",
                        function () {

                            selectedOrderId =
                                this.dataset.id;


                            cancelModal.classList.add(
                                "show"
                            );

                        }
                    );

                }
            );



        /*
         * Reorder
         */

        document
            .querySelectorAll(
                ".reorder-order"
            )
            .forEach(
                function (button) {

                    button.addEventListener(
                        "click",
                        function () {

                            const id =
                                this.dataset.id;


                            reorder(
                                id
                            );

                        }
                    );

                }
            );

    }



    /* =================================================
       SHOW ORDER DETAILS
    ================================================= */

    function showOrderDetails(id) {

        const orders =
            getOrders();


        const order =
            orders.find(
                function (item) {

                    return String(item.id) ===
                        String(id);

                }
            );


        if (!order) {
            return;
        }


        const items =
            order.items || [];


        const itemsHTML =
            items
                .map(
                    function (item) {

                        const itemTotal =
                            Number(
                                item.price || 0
                            ) *
                            Number(
                                item.quantity || 1
                            );


                        return `

                            <div class="modal-item">

                                <img
                                    src="${item.image || "https://via.placeholder.com/55"}"
                                    alt="${escapeHTML(item.name || "Product")}"
                                >


                                <div class="modal-item-info">

                                    <h4>

                                        ${escapeHTML(
                                            item.name ||
                                            "Product"
                                        )}

                                    </h4>

                                    <p>

                                        Quantity:
                                        ${item.quantity || 1}

                                    </p>

                                </div>


                                <div class="modal-item-price">

                                    ${formatCurrency(
                                        itemTotal
                                    )}

                                </div>

                            </div>

                        `;

                    }
                )
                .join("");


        orderModalContent.innerHTML = `

            <div class="modal-order-title">

                <span>
                    ORDER DETAILS
                </span>

                <h2>
                    Order #${escapeHTML(
                        String(order.id)
                    )}
                </h2>

                <p>

                    Placed on
                    ${formatDate(
                        order.createdAt
                    )}

                    &nbsp; • &nbsp;

                    ${escapeHTML(
                        order.status ||
                        "Processing"
                    )}

                </p>

            </div>


            <div class="modal-items">

                ${itemsHTML}

            </div>


            <div class="modal-summary">


                <div class="summary-row">

                    <span>
                        Subtotal
                    </span>

                    <span>
                        ${formatCurrency(
                            order.subtotal ||
                            order.total
                        )}
                    </span>

                </div>


                <div class="summary-row">

                    <span>
                        Shipping
                    </span>

                    <span>

                        ${
                            Number(
                                order.shipping || 0
                            ) === 0

                            ? "FREE"

                            : formatCurrency(
                                order.shipping
                            )
                        }

                    </span>

                </div>


                <div class="summary-row">

                    <span>
                        GST
                    </span>

                    <span>
                        ${formatCurrency(
                            order.gst || 0
                        )}
                    </span>

                </div>


                ${
                    order.discount

                    ?

                    `

                    <div class="summary-row">

                        <span>
                            Discount
                        </span>

                        <span>
                            -${formatCurrency(
                                order.discount
                            )}
                        </span>

                    </div>

                    `

                    :

                    ""
                }


                <div class="summary-row total">

                    <span>
                        Total
                    </span>

                    <span>
                        ${formatCurrency(
                            order.total
                        )}
                    </span>

                </div>


            </div>

        `;


        orderModal.classList.add(
            "show"
        );

    }



    /* =================================================
       REORDER
    ================================================= */

    function reorder(id) {

        const orders =
            getOrders();


        const order =
            orders.find(
                function (item) {

                    return String(item.id) ===
                        String(id);

                }
            );


        if (!order) {
            return;
        }


        const cart =
            JSON.parse(
                localStorage.getItem(
                    "swiftCart"
                )
            ) || [];


        const items =
            order.items || [];


        items.forEach(
            function (item) {

                const existing =
                    cart.find(
                        function (cartItem) {

                            return (
                                String(
                                    cartItem.id
                                ) ===
                                String(
                                    item.id
                                )
                            );

                        }
                    );


                if (existing) {

                    existing.quantity =
                        Number(
                            existing.quantity || 1
                        ) +
                        Number(
                            item.quantity || 1
                        );

                }

                else {

                    cart.push({

                        ...item,

                        quantity:
                            Number(
                                item.quantity || 1
                            )

                    });

                }

            }
        );


        localStorage.setItem(
            "swiftCart",
            JSON.stringify(cart)
        );


        showOrderToast(
            "🛒 Items added to your cart!"
        );


        setTimeout(
            function () {

                window.location.href =
                    "cart.html";

            },
            800
        );

    }



    /* =================================================
       CANCEL ORDER
    ================================================= */

    if (cancelYes) {

        cancelYes.addEventListener(
            "click",
            function () {

                if (!selectedOrderId) {
                    return;
                }


                const orders =
                    getOrders();


                const orderIndex =
                    orders.findIndex(
                        function (order) {

                            return (
                                String(
                                    order.id
                                ) ===
                                String(
                                    selectedOrderId
                                )
                            );

                        }
                    );


                if (orderIndex === -1) {
                    return;
                }


                /*
                 * Only processing orders
                 * can be cancelled
                 */

                if (
                    orders[orderIndex].status !==
                    "Processing"
                ) {

                    cancelModal.classList.remove(
                        "show"
                    );

                    return;

                }


                orders[orderIndex].status =
                    "Cancelled";


                orders[orderIndex].cancelledAt =
                    new Date().toISOString();


                saveOrders(
                    orders
                );


                cancelModal.classList.remove(
                    "show"
                );


                selectedOrderId =
                    null;


                renderOrders();


                showOrderToast(
                    "Order cancelled successfully."
                );

            }
        );

    }



    /* =================================================
       CANCEL NO
    ================================================= */

    if (cancelNo) {

        cancelNo.addEventListener(
            "click",
            function () {

                selectedOrderId =
                    null;

                cancelModal.classList.remove(
                    "show"
                );

            }
        );

    }



    /* =================================================
       CLOSE ORDER MODAL
    ================================================= */

    if (closeOrderModal) {

        closeOrderModal.addEventListener(
            "click",
            function () {

                orderModal.classList.remove(
                    "show"
                );

            }
        );

    }



    /* =================================================
       CLOSE MODAL ON OUTSIDE CLICK
    ================================================= */

    orderModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                orderModal
            ) {

                orderModal.classList.remove(
                    "show"
                );

            }

        }
    );


    cancelModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                cancelModal
            ) {

                cancelModal.classList.remove(
                    "show"
                );

            }

        }
    );



    /* =================================================
       FILTERS
    ================================================= */

    const filters =
        document.querySelectorAll(
            ".order-filter"
        );


    filters.forEach(
        function (filter) {

            filter.addEventListener(
                "click",
                function () {

                    filters.forEach(
                        function (button) {

                            button.classList.remove(
                                "active"
                            );

                        }
                    );


                    this.classList.add(
                        "active"
                    );


                    currentFilter =
                        this.dataset.filter;


                    renderOrders();

                }
            );

        }
    );



    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn =
        document.getElementById(
            "menuBtn"
        );


    const navLinks =
        document.getElementById(
            "navLinks"
        );


    if (
        menuBtn &&
        navLinks
    ) {

        menuBtn.addEventListener(
            "click",
            function () {

                navLinks.classList.toggle(
                    "show"
                );

            }
        );

    }



    /* =================================================
       TOAST
    ================================================= */

    function showOrderToast(
        message
    ) {

        const toast =
            document.getElementById(
                "orderToast"
            );


        if (!toast) {
            return;
        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

    }



    /* =================================================
       INITIAL RENDER
    ================================================= */

    renderOrders();

}

/* =====================================================
   PART 12 - CHECKOUT SYSTEM
===================================================== */

function setupCheckoutPage() {

    const checkoutGrid =
        document.getElementById("checkoutGrid");

    if (!checkoutGrid) {
        return;
    }


    /* =================================================
       GET CART
    ================================================= */

    let cart =
        JSON.parse(
            localStorage.getItem("swiftCart")
        ) || [];


    const checkoutEmpty =
        document.getElementById("checkoutEmpty");


    /*
     * No products in cart
     */

    if (cart.length === 0) {

        checkoutGrid.style.display =
            "none";

        checkoutEmpty.classList.add(
            "show"
        );

        return;
    }


    /* =================================================
       ELEMENTS
    ================================================= */

    const checkoutItems =
        document.getElementById(
            "checkoutItems"
        );

    const summaryItemCount =
        document.getElementById(
            "summaryItemCount"
        );

    const subtotalElement =
        document.getElementById(
            "subtotal"
        );

    const shippingElement =
        document.getElementById(
            "shipping"
        );

    const gstElement =
        document.getElementById(
            "gst"
        );

    const discountElement =
        document.getElementById(
            "discount"
        );

    const discountRow =
        document.getElementById(
            "discountRow"
        );

    const totalElement =
        document.getElementById(
            "total"
        );

    const couponCode =
        document.getElementById(
            "couponCode"
        );

    const applyCoupon =
        document.getElementById(
            "applyCoupon"
        );

    const couponMessage =
        document.getElementById(
            "couponMessage"
        );

    const placeOrder =
        document.getElementById(
            "placeOrder"
        );

    const successOverlay =
        document.getElementById(
            "successOverlay"
        );

    const successOrder =
        document.getElementById(
            "successOrder"
        );


    /* =================================================
       COUPON
    ================================================= */

    let appliedCoupon =
        localStorage.getItem(
            "swiftCoupon"
        ) === "SWIFT10";


    /* =================================================
       CURRENT USER
    ================================================= */

    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "swiftCurrentUser"
            )
        );


    /*
     * Pre-fill user details
     */

    if (currentUser) {

        document.getElementById(
            "fullName"
        ).value =
            currentUser.name || "";


        document.getElementById(
            "email"
        ).value =
            currentUser.email || "";


        document.getElementById(
            "phone"
        ).value =
            currentUser.phone || "";

    }


    /* =================================================
       FORMAT PRICE
    ================================================= */

    function formatPrice(value) {

        return Number(
            value || 0
        ).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        );

    }


    /* =================================================
       CART QUANTITY
    ================================================= */

    function getCartQuantity() {

        return cart.reduce(
            function (total, item) {

                return total +
                    Number(
                        item.quantity || 1
                    );

            },
            0
        );

    }


    /* =================================================
       CALCULATE SUBTOTAL
    ================================================= */

    function getSubtotal() {

        return cart.reduce(
            function (total, item) {

                return total +

                    Number(
                        item.price || 0
                    ) *

                    Number(
                        item.quantity || 1
                    );

            },
            0
        );

    }


    /* =================================================
       UPDATE SUMMARY
    ================================================= */

    function updateCheckoutSummary() {

        const subtotal =
            getSubtotal();


        /*
         * Free shipping above ₹999
         */

        const shipping =
            subtotal >= 999
                ? 0
                : 80;


        /*
         * GST 5%
         */

        const gst =
            subtotal * 0.05;


        /*
         * Coupon
         */

        const discount =
            appliedCoupon
                ? subtotal * 0.10
                : 0;


        const total =
            subtotal +
            shipping +
            gst -
            discount;


        subtotalElement.textContent =
            formatPrice(subtotal);


        shippingElement.textContent =
            shipping === 0
                ? "FREE"
                : formatPrice(shipping);


        gstElement.textContent =
            formatPrice(gst);


        discountElement.textContent =
            "-" +
            formatPrice(discount);


        totalElement.textContent =
            formatPrice(total);


        summaryItemCount.textContent =
            getCartQuantity() +
            (
                getCartQuantity() === 1
                    ? " Item"
                    : " Items"
            );


        if (appliedCoupon) {

            discountRow.classList.add(
                "show"
            );

        }

        else {

            discountRow.classList.remove(
                "show"
            );

        }

    }


    /* =================================================
       DISPLAY PRODUCTS
    ================================================= */

    function renderCheckoutItems() {

        checkoutItems.innerHTML =
            cart.map(
                function (item) {

                    const quantity =
                        Number(
                            item.quantity || 1
                        );


                    const total =
                        Number(
                            item.price || 0
                        ) *
                        quantity;


                    return `

                        <div class="checkout-item">

                            <img
                                src="${item.image || "https://via.placeholder.com/55"}"
                                alt="${item.name || "Product"}"
                            >

                            <div class="checkout-item-info">

                                <h4>
                                    ${item.name || "Product"}
                                </h4>

                                <span>
                                    Qty: ${quantity}
                                </span>

                            </div>

                            <div class="checkout-item-price">

                                ${formatPrice(total)}

                            </div>

                        </div>

                    `;

                }
            ).join("");

    }


    renderCheckoutItems();

    updateCheckoutSummary();


    /* =================================================
       COUPON APPLY
    ================================================= */

    if (applyCoupon) {

        applyCoupon.addEventListener(
            "click",
            function () {

                const code =
                    couponCode.value
                        .trim()
                        .toUpperCase();


                if (
                    code === "SWIFT10"
                ) {

                    appliedCoupon =
                        true;


                    localStorage.setItem(
                        "swiftCoupon",
                        "SWIFT10"
                    );


                    couponMessage.textContent =
                        "✓ Coupon applied! You saved 10%.";


                    couponMessage.className =
                        "coupon-message success";


                    updateCheckoutSummary();


                    showCheckoutToast(
                        "🎉 10% discount applied!"
                    );

                }

                else {

                    appliedCoupon =
                        false;


                    localStorage.removeItem(
                        "swiftCoupon"
                    );


                    couponMessage.textContent =
                        "Invalid coupon code.";


                    couponMessage.className =
                        "coupon-message error";


                    updateCheckoutSummary();

                }

            }
        );

    }


    /* =================================================
       PAYMENT UI
    ================================================= */

    const paymentOptions =
        document.querySelectorAll(
            ".payment-option"
        );


    const cardPayment =
        document.getElementById(
            "cardPayment"
        );


    paymentOptions.forEach(
        function (option) {

            option.addEventListener(
                "click",
                function () {

                    paymentOptions.forEach(
                        function (item) {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    option.classList.add(
                        "active"
                    );


                    const radio =
                        option.querySelector(
                            "input"
                        );


                    if (
                        radio.value ===
                        "CARD"
                    ) {

                        cardPayment.classList.add(
                            "show"
                        );

                    }

                    else {

                        cardPayment.classList.remove(
                            "show"
                        );

                    }

                }
            );

        }
    );


    /* =================================================
       CARD NUMBER FORMAT
    ================================================= */

    const cardNumber =
        document.getElementById(
            "cardNumber"
        );


    if (cardNumber) {

        cardNumber.addEventListener(
            "input",
            function () {

                let value =
                    this.value
                        .replace(
                            /\D/g,
                            ""
                        )
                        .substring(
                            0,
                            16
                        );


                value =
                    value.replace(
                        /(.{4})/g,
                        "$1 "
                    );


                this.value =
                    value.trim();

            }
        );

    }


    /* =================================================
       PLACE ORDER
    ================================================= */

    if (placeOrder) {

        placeOrder.addEventListener(
            "click",
            function () {

                /*
                 * Validate address
                 */

                const addressForm =
                    document.getElementById(
                        "addressForm"
                    );


                if (
                    !addressForm.checkValidity()
                ) {

                    addressForm.reportValidity();

                    return;

                }


                /*
                 * Re-read cart
                 */

                cart =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftCart"
                        )
                    ) || [];


                if (
                    cart.length === 0
                ) {

                    showCheckoutToast(
                        "Your cart is empty."
                    );

                    return;

                }


                /*
                 * Calculate values
                 */

                const subtotal =
                    getSubtotal();


                const shipping =
                    subtotal >= 999
                        ? 0
                        : 80;


                const gst =
                    subtotal * 0.05;


                const discount =
                    appliedCoupon
                        ? subtotal * 0.10
                        : 0;


                const total =
                    subtotal +
                    shipping +
                    gst -
                    discount;


                /*
                 * Payment
                 */

                const selectedPayment =
                    document.querySelector(
                        'input[name="payment"]:checked'
                    );


                const paymentMethod =
                    selectedPayment
                        ? selectedPayment.value
                        : "COD";


                /*
                 * Address
                 */

                const customer = {

                    name:
                        document.getElementById(
                            "fullName"
                        ).value.trim(),

                    phone:
                        document.getElementById(
                            "phone"
                        ).value.trim(),

                    email:
                        document.getElementById(
                            "email"
                        ).value.trim(),

                    address:
                        document.getElementById(
                            "address"
                        ).value.trim(),

                    city:
                        document.getElementById(
                            "city"
                        ).value.trim(),

                    state:
                        document.getElementById(
                            "state"
                        ).value.trim(),

                    pincode:
                        document.getElementById(
                            "pincode"
                        ).value.trim()

                };


                /*
                 * Create order ID
                 */

                const orderId =
                    "SW" +
                    Date.now()
                        .toString()
                        .slice(-8);


                /*
                 * Get existing orders
                 */

                const orders =
                    JSON.parse(
                        localStorage.getItem(
                            "swiftOrders"
                        )
                    ) || [];


                /*
                 * Create order
                 */

                const newOrder = {

                    id:
                        orderId,

                    userId:
                        currentUser
                            ? currentUser.id
                            : null,

                    customer:
                        customer,

                    items:
                        cart.map(
                            function (item) {

                                return {

                                    id:
                                        item.id,

                                    name:
                                        item.name,

                                    price:
                                        Number(
                                            item.price || 0
                                        ),

                                    image:
                                        item.image || "",

                                    quantity:
                                        Number(
                                            item.quantity || 1
                                        )

                                };

                            }
                        ),

                    subtotal:
                        subtotal,

                    shipping:
                        shipping,

                    gst:
                        gst,

                    discount:
                        discount,

                    total:
                        total,

                    paymentMethod:
                        paymentMethod,

                    status:
                        "Processing",

                    createdAt:
                        new Date().toISOString()

                };


                /*
                 * Save order
                 */

                orders.push(
                    newOrder
                );


                localStorage.setItem(
                    "swiftOrders",
                    JSON.stringify(
                        orders
                    )
                );


                /*
                 * IMPORTANT:
                 * Clear cart after order
                 */

                localStorage.removeItem(
                    "swiftCart"
                );


                /*
                 * Clear coupon
                 */

                localStorage.removeItem(
                    "swiftCoupon"
                );


                /*
                 * Show success
                 */

                successOrder.innerHTML = `

                    Order ID:
                    <strong>
                        ${orderId}
                    </strong>

                    <br>

                    Total:
                    <strong>
                        ${formatPrice(total)}
                    </strong>

                `;


                successOverlay.classList.add(
                    "show"
                );


                /*
                 * Update header
                 */

                updateHeaderCounts();

            }
        );

    }


    /* =================================================
       TOAST
    ================================================= */

    function showCheckoutToast(
        message
    ) {

        const toast =
            document.getElementById(
                "checkoutToast"
            );


        if (!toast) {
            return;
        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

    }

}

/* =====================================================
   PART 13 - ORDER TRACKING
===================================================== */

function setupOrderTrackingPage() {

    const trackButton =
        document.getElementById("trackButton");

    const orderSearch =
        document.getElementById("orderSearch");

    if (
        !trackButton ||
        !orderSearch
    ) {
        return;
    }


    const placeholder =
        document.getElementById(
            "trackingPlaceholder"
        );

    const error =
        document.getElementById(
            "trackingError"
        );

    const content =
        document.getElementById(
            "trackingContent"
        );


    /*
     * URL Order ID
     *
     * Example:
     * track-order.html?id=SW12345678
     */

    const params =
        new URLSearchParams(
            window.location.search
        );

    const urlOrderId =
        params.get("id");


    /* =================================================
       FORMAT PRICE
    ================================================= */

    function formatPrice(value) {

        return Number(
            value || 0
        ).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        );

    }


    /* =================================================
       FORMAT DATE
    ================================================= */

    function formatDate(date) {

        return new Date(date)
            .toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

    }


    /* =================================================
       GET ORDERS
    ================================================= */

    function getOrders() {

        return JSON.parse(
            localStorage.getItem(
                "swiftOrders"
            )
        ) || [];

    }


    /* =================================================
       FIND ORDER
    ================================================= */

    function findOrder(id) {

        const orders =
            getOrders();

        return orders.find(
            function (order) {

                return String(
                    order.id
                ).toUpperCase() ===
                    String(
                        id
                    ).toUpperCase();

            }
        );

    }


    /* =================================================
       STATUS TO STEP
    ================================================= */

    function getStatusStep(status) {

        switch (status) {

            case "Processing":
                return 2;

            case "Shipped":
                return 3;

            case "Out for Delivery":
                return 4;

            case "Delivered":
                return 5;

            case "Cancelled":
                return 0;

            default:
                return 1;

        }

    }


    /* =================================================
       DELIVERY DATE
    ================================================= */

    function calculateDeliveryDate(
        order
    ) {

        const created =
            new Date(
                order.createdAt
            );


        let days = 5;


        if (
            order.status ===
            "Shipped"
        ) {

            days = 3;

        }


        if (
            order.status ===
            "Out for Delivery"
        ) {

            days = 1;

        }


        if (
            order.status ===
            "Delivered"
        ) {

            return formatDate(
                order.updatedAt ||
                order.createdAt
            );

        }


        if (
            order.status ===
            "Cancelled"
        ) {

            return "Order Cancelled";

        }


        created.setDate(
            created.getDate() +
            days
        );


        return formatDate(
            created
        );

    }


    /* =================================================
       SHOW ORDER
    ================================================= */

    function showOrder(
        order
    ) {

        placeholder.style.display =
            "none";

        error.classList.remove(
            "show"
        );

        content.classList.add(
            "show"
        );


        /* =============================================
           ORDER HEADER
        ============================================= */

        document.getElementById(
            "trackingOrderId"
        ).textContent =
            "Order #" +
            order.id;


        document.getElementById(
            "trackingOrderDate"
        ).textContent =
            "Placed on " +
            formatDate(
                order.createdAt
            );


        const currentStatus =
            document.getElementById(
                "currentStatus"
            );


        currentStatus.textContent =
            order.status ||
            "Processing";


        currentStatus.className =
            "current-status";


        if (
            order.status ===
            "Shipped"
        ) {

            currentStatus.classList.add(
                "shipped"
            );

        }


        if (
            order.status ===
            "Out for Delivery"
        ) {

            currentStatus.classList.add(
                "out"
            );

        }


        if (
            order.status ===
            "Delivered"
        ) {

            currentStatus.classList.add(
                "delivered"
            );

        }


        if (
            order.status ===
            "Cancelled"
        ) {

            currentStatus.classList.add(
                "cancelled"
            );

        }


        /* =============================================
           DELIVERY
        ============================================= */

        document.getElementById(
            "deliveryDate"
        ).textContent =
            calculateDeliveryDate(
                order
            );


        const customer =
            order.customer || {};


        document.getElementById(
            "deliveryCity"
        ).textContent =
            customer.city ||
            "India";


        /* =============================================
           TIMELINE
        ============================================= */

        updateTimeline(
            order
        );


        /* =============================================
           PRODUCTS
        ============================================= */

        renderTrackingProducts(
            order
        );


        /* =============================================
           ADDRESS
        ============================================= */

        renderAddress(
            order
        );


        /* =============================================
           SUMMARY
        ============================================= */

        document.getElementById(
            "trackSubtotal"
        ).textContent =
            formatPrice(
                order.subtotal ||
                0
            );


        document.getElementById(
            "trackShipping"
        ).textContent =
            Number(
                order.shipping || 0
            ) === 0
                ? "FREE"
                : formatPrice(
                    order.shipping
                );


        document.getElementById(
            "trackGST"
        ).textContent =
            formatPrice(
                order.gst ||
                0
            );


        document.getElementById(
            "trackDiscount"
        ).textContent =
            "-" +
            formatPrice(
                order.discount ||
                0
            );


        document.getElementById(
            "trackTotal"
        ).textContent =
            formatPrice(
                order.total ||
                0
            );


        /* =============================================
           PAYMENT
        ============================================= */

        const paymentText = {

            COD:
                "Cash on Delivery",

            UPI:
                "UPI Payment",

            CARD:
                "Credit / Debit Card"

        };


        document.getElementById(
            "paymentMethod"
        ).textContent =
            paymentText[
                order.paymentMethod
            ] ||
            "Cash on Delivery";

    }


    /* =================================================
       TIMELINE
    ================================================= */

    function updateTimeline(
        order
    ) {

        const steps =
            document.querySelectorAll(
                ".timeline-step"
            );


        const currentStep =
            getStatusStep(
                order.status
            );


        steps.forEach(
            function (
                step,
                index
            ) {

                const stepNumber =
                    index + 1;


                step.classList.remove(
                    "completed"
                );


                step.classList.remove(
                    "current"
                );


                const date =
                    step.querySelector(
                        ".timeline-date"
                    );


                /*
                 * Cancelled
                 */

                if (
                    order.status ===
                    "Cancelled"
                ) {

                    if (
                        stepNumber === 1
                    ) {

                        step.classList.add(
                            "completed"
                        );

                    }


                    date.textContent =
                        "Order cancelled";

                    return;

                }


                /*
                 * Completed
                 */

                if (
                    stepNumber <
                    currentStep
                ) {

                    step.classList.add(
                        "completed"
                    );


                    date.textContent =
                        "Completed";

                }


                /*
                 * Current
                 */

                else if (
                    stepNumber ===
                    currentStep
                ) {

                    step.classList.add(
                        "current"
                    );


                    date.textContent =
                        "Current status";

                }


                else {

                    date.textContent =
                        "Pending";

                }

            }
        );

    }


    /* =================================================
       PRODUCTS
    ================================================= */

    function renderTrackingProducts(
        order
    ) {

        const container =
            document.getElementById(
                "trackingProducts"
            );


        const items =
            order.items || [];


        container.innerHTML =
            items.map(
                function (item) {

                    const quantity =
                        Number(
                            item.quantity ||
                            1
                        );


                    const total =
                        Number(
                            item.price ||
                            0
                        ) *
                        quantity;


                    return `

                        <div class="tracking-product">

                            <img
                                src="${item.image || "https://via.placeholder.com/65"}"
                                alt="${item.name || "Product"}"
                            >

                            <div class="tracking-product-info">

                                <h3>
                                    ${item.name || "Product"}
                                </h3>

                                <p>
                                    Quantity:
                                    ${quantity}
                                </p>

                            </div>

                            <div class="tracking-product-price">

                                ${formatPrice(
                                    total
                                )}

                            </div>

                        </div>

                    `;

                }
            ).join("");

    }


    /* =================================================
       ADDRESS
    ================================================= */

    function renderAddress(
        order
    ) {

        const address =
            order.customer || {};


        const container =
            document.getElementById(
                "addressDetails"
            );


        container.innerHTML = `

            <strong>
                ${address.name || "Customer"}
            </strong>

            <p>

                ${address.address || ""}

                <br>

                ${address.city || ""},

                ${address.state || ""}

                -
                ${address.pincode || ""}

                <br>

                India

                <br>

                📞 ${address.phone || ""}

            </p>

        `;

    }


    /* =================================================
       TRACK
    ================================================= */

    function trackOrder() {

        const id =
            orderSearch.value
                .trim();


        if (!id) {

            showTrackingToast(
                "Please enter an order ID."
            );

            return;

        }


        const order =
            findOrder(id);


        if (!order) {

            content.classList.remove(
                "show"
            );


            placeholder.style.display =
                "none";


            error.classList.add(
                "show"
            );


            return;

        }


        showOrder(
            order
        );


        /*
         * Update URL
         */

        const url =
            new URL(
                window.location.href
            );


        url.searchParams.set(
            "id",
            order.id
        );


        window.history.replaceState(
            {},
            "",
            url
        );

    }


    /* =================================================
       BUTTON
    ================================================= */

    trackButton.addEventListener(
        "click",
        trackOrder
    );


    /* =================================================
       ENTER KEY
    ================================================= */

    orderSearch.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                "Enter"
            ) {

                trackOrder();

            }

        }
    );


    /* =================================================
       AUTO TRACK FROM URL
    ================================================= */

    if (urlOrderId) {

        orderSearch.value =
            urlOrderId;

        trackOrder();

    }


    /* =================================================
       TOAST
    ================================================= */

    function showTrackingToast(
        message
    ) {

        const toast =
            document.getElementById(
                "trackingToast"
            );


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

    }

}

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateHeaderCounts();

        setupMobileMenu();

        setupProductPage();

        setupWishlistPage();

        setupCartPage();

        setupCheckoutPage();

        setupCategoriesPage();

        setupAboutPage();

        setupContactPage();

        setupAuthPage();

        setupProfilePage();

        setupOrdersPage();

        setupOrderTrackingPage();

    }
);