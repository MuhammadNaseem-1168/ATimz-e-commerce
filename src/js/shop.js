let product = [];
//DOM elements
const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));
const userInfo = localStorage.getItem(loggedInUser);
const parsedInfo = JSON.parse(userInfo);

if (!parsedInfo) {
  window.location.href = "../login.html";
}

const productsWrapper = document.getElementById("products-wrapper");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cart-count");

//initialize cart count

let cartItemCount = 0;

//initial product element array
const productElements = [];

async function loadProducts() {
  try {
    const response = await fetch("product.json");
    product = await response.json();

    // 2. Move your rendering loop inside here
    renderProducts();
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

function renderProducts() {
  product.forEach((product) => {
    const productElement = document.createElement("div");
    productElement.className = "item space-y-2";

    productElement.innerHTML += `
    <div
          class="bg-gray-100 flex justify-center text-center  relative overflow-hidden group cursor-pointer border rounded-xl"
        >
          <img
            src="../assets/images/${product.image}"
            alt="${product.name}"
            class="w-80 aspect-square object-center object-cover"
          />
          <button
            class="status bg-black text-white absolute bottom-0 left-0 right-0 text-center py-2 translate-y-full transition
             group-hover:translate-y-0 cursor-pointer "
          >
            Add To Cart
          </button>
        </div>
        <p class="text-xl font-semibold text-white ">${product.name}</p>
        <strong class="font-extrabold text-white ">${product.price}</strong>
    </div>
     `;

    productElements.push(productElement);
    productsWrapper.appendChild(productElement);

    productElement.querySelector(".status").addEventListener("click", (e) => {
      updateCart(e);
      newTransaction(product);
    });
  });
}

// Call the function to start the process
// loadProducts();

function updateCart(e) {
  const statusEl = e.target;

  if (statusEl.classList.contains("added")) {
    statusEl.classList.remove("added");
    statusEl.innerText = "Add To Cart";
    statusEl.classList.remove("bg-red-800");
    statusEl.classList.add("bg-black-800");

    cartItemCount--;
  } else {
    statusEl.classList.add("added");
    statusEl.innerText = "Remove Form cart";
    statusEl.classList.remove("bg-black-800");
    statusEl.classList.add("bg-red-800");

    cartItemCount++;
  }
  //update cart item count
  cartCount.innerText = cartItemCount.toString();
}

function filterProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  product.forEach((product, index) => {
    const isVisible = product.name.toLowerCase().includes(searchTerm);
    productElements[index].classList.toggle("hidden", !isVisible);
  });
}

searchInput.addEventListener("input", filterProducts);

// Initialize
loadProducts();

// cart js code

const cartBox = document.getElementById("card-box");
const cartOverlay = document.getElementById("cart-overlay");
const closeBtn = document.getElementById("close-cart");
const openBtn = document.getElementById("card-btn");
const emptyMsg = document.getElementById("empty-msg");

const closeCart = () => {
  cartBox.classList.add("translate-x-full");
  cartOverlay.classList.add("hidden");

  // Unfreeze the background scroll
  document.body.style.overflow = "auto";
};

closeBtn.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

let cartItems = [];

function newTransaction(product) {
  const exists = cartItems.find((item) => item.id === product.id);

  if (exists) {
    cartItems = cartItems.filter((item) => item.id !== product.id);
  } else {
    cartItems.push(product);
  }
  console.log(cartItems);
  console.log("Cart updated. Total items:", cartItems.length);
}
// ///////////////////////////

// render in card

let cardElement = document.querySelector("#Listcart");
function randerCardItem(product) {
  product.forEach((product) => {
    cardElement.innerHTML += `
      <div id="item" class="flex justify-between px-4  text-center items-center border-t-2 border-black ">
      <div id="images" class="w-16 aspect-square object-center ">
      <img src="../assets/images/${product.image}" alt="${product.name}" />
      </div>
      <div id="name" class="">${product.name}</div>
      <div id="totalprice" class="">${product.price}</div>
      
      `;

    console.log(cardElement);
  });
  CalculateTotal();
}

openBtn.addEventListener("click", () => {
  if (cartItems.length === 0) {
    emptyMsg.classList.remove("opacity-0");

    setTimeout(() => {
      emptyMsg.classList.add("opacity-0");
    }, 2000);

    return;
  }

  cartBox.classList.remove("translate-x-full");
  cartOverlay.classList.remove("hidden");
  cardElement.innerHTML = "";

  document.body.style.overflow = "hidden";
  randerCardItem(cartItems);
});

// Calculate Total bill

function CalculateTotal() {
  const total = cartItems.reduce((sum, item) => {
    const numericPrice = parseFloat(item.price.replace("$", ""));
    return sum + numericPrice;
  }, 0);

  const totalDisplay = document.getElementById("total-bill");
  if (totalDisplay) {
    totalDisplay.innerText = `$${total.toFixed(2)}`;
  }
}

// checkout DOM

const checkoutOverlay = document.getElementById("checkout-overlay");
const paymentBox = document.getElementById("payment-box");
const checkoutbtn = document.getElementById("check-out");
const payBtn = document.getElementById("pay-btn");
const continueBtn = document.getElementById("continue-btn");
const errorMessage = document.getElementById("eorror-message");

let transactionRecords = {};

checkoutbtn.addEventListener("click", () => {
  paymentBox.classList.remove("translate-x-full");
  checkoutOverlay.classList.remove("hidden");
  cardElement.innerHTML = "";

  console.log(cartItems);
});

//payment confirmation logic

const now = new Date();
const currentDate = now.toLocaleDateString();

const cardNumber = document.getElementById("card-id");
const cardName = document.getElementById("card-name");
const expiryDate = document.getElementById("Expiry-id");
const CvcID = document.getElementById("cvv-id");

const AccountBalance = parsedInfo.balance;

payBtn.addEventListener("click", () => {
  let lastTransactionId = 1000 + parsedInfo.transaction.length;

  const allCheckout = (cartItems) => {
    const allProductName = cartItems.map((item) => item.name).join(", ");

    const totalBill = cartItems.reduce((total, item) => {
      const priceAsNumber = Number(item.price.replace("$", ""));
      return total + priceAsNumber;
    }, 0);

    lastTransactionId++;

    transactionRecords = {
      id: lastTransactionId,
      order: allProductName,
      amount: totalBill,
      status: "success",
      date: new Date().toLocaleDateString(),
    };
  };
  allCheckout(cartItems);

  const now = new Date();
  const [day, month, year] = parsedInfo.expiry.split("/");
  const expiryDateObj = new Date(`20${year}`, month - 1, day);

  // const currentDate = now.toLocaleDateString();
  //   if (
  //     cardNumber.value === parsedInfo.card &&
  //     CvcID.value == parsedInfo.cvv &&
  //     expiryDate.value == String(parsedInfo.expiry) &&
  //     now <= expiryDateObj &&
  //     parsedInfo.balance >= transactionRecords.amount
  //   ) {
  //     parsedInfo.balance -= transactionRecords.amount;
  //     console.log(parsedInfo.balance);

  //     alert("Payment Successful! Thank you for your Purchase.");
  //     window.location.href = "./shop.html";
  //   } else {
  //     transactionRecords.status = "Failed";
  //     alert("Transaction Failed!");
  //   }
  //   // cartItems.innerHTML += row;
  //   console.log(transactionRecords);

  //   parsedInfo.transaction.push(transactionRecords);

  //   localStorage.setItem(loggedInUser, JSON.stringify(parsedInfo));
  //

  if (cardNumber.value !== parsedInfo.card) {
    alert("Invalid Card Number");
    transactionRecords.status = "Failed";
  } else if (CvcID.value != parsedInfo.cvv) {
    alert("Invalid CVV");
    transactionRecords.status = "Failed";
  } else if (expiryDate.value != String(parsedInfo.expiry)) {
    alert("Expiry Date is incorrect");
    transactionRecords.status = "Failed";
  } else if (now > expiryDateObj) {
    alert("Your card has expired");
    transactionRecords.status = "Failed";
  } else if (parsedInfo.balance < transactionRecords.amount) {
    alert("Insufficient Balance");
    transactionRecords.status = "Failed";
  } else {
    parsedInfo.balance -= transactionRecords.amount;

    transactionRecords.status = "Success";

    alert("Payment Successful! Thank you for your Purchase.");

    window.location.href = "./shop.html";
  }
  cartItems.innerHTML += row;
  console.log(transactionRecords);

  // transaction history me add
  parsedInfo.transaction.unshift(transactionRecords);

  // localStorage update
  localStorage.setItem(loggedInUser, JSON.stringify(parsedInfo));
});

continueBtn.addEventListener("click", () => {
  const closePayment = () => {
    paymentBox.classList.add("translate-x-full");
    checkoutOverlay.classList.add("hidden");

    // Unfreeze the background scroll
    document.body.style.overflow = "auto";
  };

  continueBtn.addEventListener("click", closePayment);

  checkoutOverlay.addEventListener("click", closePayment);
  renderProducts();
  closeCart();
});

////////////////////////////////////////
// LOG OUT BTN
// /////////////////////////////////////////

const logOutBtn = document.getElementById("logout-btn");

logOutBtn.addEventListener("click", () => {
  localStorage.removeItem("currentuser");

  window.location.href = "../login.html";
  console.log("logout");
});
