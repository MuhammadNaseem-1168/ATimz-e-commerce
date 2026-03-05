let product = [];
const productElements = [];
const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));
const userInfo = localStorage.getItem(loggedInUser);

const parsedInfo = JSON.parse(userInfo);
if (!parsedInfo) {
  window.location.href = "../login.html";
}

const searchInput = document.getElementById("search");
const transactionPage = document.getElementById("transaction-page");

const tr = document.getElementsByTagName("tr");
const td = document.getElementsByTagName("td");
let orderTable = document.getElementById("order-details");
const transactionids = parsedInfo.transaction;

const orderids = parsedInfo.transaction;
const successFullOrder = orderids.filter(
  (transaction) => transaction.status === "Success",
);
let workingData = [...successFullOrder];

const totalRecords = workingData.length;

console.log(workingData);

// --- Global Pagination Variables ---
const recordsPerPage = 3;
let pageNumber = 1;
const totalPage = Math.ceil(totalRecords / recordsPerPage);

let hiddenColumns = [];
// --- Changes Start Here ---
//                                              --- Hide Show Function ---

function applyColumnVisibility() {
  const columns = ["id", "productName", "amount", "date", "status"];
  columns.forEach((colName) => {
    const element = document.querySelectorAll(`.col-${colName}`);

    element.forEach((el) => {
      if (hiddenColumns.includes(colName)) {
        el.classList.add("hidden");
      } else {
        el.classList.remove("hidden");
      }
    });
  });
}

function handleToggle(columnName) {
  const index = hiddenColumns.indexOf(columnName);
  if (index > -1) {
    hiddenColumns.splice(index, 1);
  } else {
    hiddenColumns.push(columnName);
  }
  DisplayRecords(workingData);
}

function init() {
  generatePage(); // Buttons banaye ga
  DisplayRecords(workingData);
}

init();

function DisplayRecords(data = workingData) {
  orderTable.innerHTML = "";

  let startIndex = (pageNumber - 1) * recordsPerPage;
  let endIndex = startIndex + recordsPerPage;

  const successFulOrder = data.slice(startIndex, endIndex);

  orderTable.innerHTML = "";
  successFulOrder.forEach((transaction) => {
    const row = `
     <tr id = "order-tr">
              <td id = "order-td" class=" col-id p-3 text-lg font-bold text-center text-white shadow-2xl shadow-black ">
                <a href="#">${transaction.id}</a>
              </td>
              <td class=" col-productName p-10 text-lg font-bold text-white text-center shadow-2xl shadow-black ">${transaction.order}}</td>
              <td class="col-amount p-10 text-lg font-bold text-white text-center shadow-2xl shadow-black ">$${transaction.amount}</td>
              <td class=" col-date p-10 text-lg font-bold text-white text-center shadow-2xl shadow-black ">${transaction.date}</td>
              <td class=" col-status p-10 text-lg font-bold text-white text-center shadow-2xl shadow-black ">DELIVERED</td>
            </tr>
    `;

    orderTable.innerHTML += row;
  });

  applyColumnVisibility();
  updatePagination();
}

function updatePagination() {
  document.querySelectorAll(".dynamic-item a").forEach((item) => {
    item.classList.remove("bg-indigo-600", "text-white");
    item.classList.add("text-gray-900");
  });

  const activeBtn = document.querySelector(`#page${pageNumber} a`);
  if (activeBtn) {
    activeBtn.classList.add("bg-indigo-600", "text-white");
    activeBtn.classList.remove("text-gray-900");
  }

  const prevBtnParent = document.getElementById("prevBtn").parentElement;
  const nextBtnParent = document.getElementById("nextBtn").parentElement;

  if (pageNumber === 1) {
    prevBtnParent.classList.add("opacity-50", "pointer-events-none");
  } else {
    prevBtnParent.classList.remove("opacity-50", "pointer-events-none");
  }

  if (pageNumber === totalPage) {
    nextBtnParent.classList.add("opacity-50", "pointer-events-none");
  } else {
    nextBtnParent.classList.remove("opacity-50", "pointer-events-none");
  }
}

//////////////Pagination//////////////

function generatePage() {
  let prevBtn = `<li>
              <button 
                class="relative cursor-pointer inline-flex items-center rounded-l-md px-3 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 "
                disabled
              >
                <span id="prevBtn" onclick = "prevBtn()" class="text-sm font-medium">Previous</span>
              </button>
            </li>`;
  let nextBtn = ` <li>
              <button
                class="relative inline-flex items-center rounded-r-md px-3 py-2 text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              >
                <span id="nextBtn" onclick = "nextBtn()" class="text-sm font-medium cursor-pointer">Next</span>
              </button>
            </li>`;
  let button = "";
  let activeClass = "";
  for (let i = 1; i <= totalPage; i++) {
    if (pageNumber == 1) {
      activeClass = "active";
    } else {
      activeClass = "";
    }
    button += `<li id="page${i}" class = "dynamic-item">
              <a 
                href="#" onclick="page(${i})"
                class="   relative ${activeClass} inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                >${i}</a
              >
            </li>`;
  }

  document.getElementById("pagination").innerHTML =
    `${prevBtn} ${button} ${nextBtn}`;
}

function nextBtn() {
  pageNumber++;
  DisplayRecords(workingData);
}
function prevBtn() {
  pageNumber--;
  DisplayRecords(workingData);
}

function page(index) {
  pageNumber = parseInt(index);
  DisplayRecords(workingData);
}

//search by id
function filterOrderId() {
  let searchId = document.getElementById("order-id").value.toUpperCase();

  for (let i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[0];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchId) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  console.log(searchId);
}

//search by Name
function filterOrderName() {
  let searchProductName = document
    .getElementById("order-name")
    .value.toUpperCase();

  for (let i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[1];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchProductName) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  console.log(searchProductName);
}

//search by amount

function filterAmount() {
  let searchProductAmount = document
    .getElementById("order-amount")
    .value.toUpperCase();

  for (let i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[2];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchProductAmount) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  console.log(searchProductAmount);
}

//
// search by date

function filterDate() {
  let searchOrderDate = document
    .getElementById("order-date")
    .value.toUpperCase();

  for (let i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[3];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchOrderDate) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  console.log(searchOrderDate);
}

// --- sorting element --- //

document.querySelectorAll("th").forEach((header) => {
  header.addEventListener("click", function (e) {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;

    const column = this.getAttribute("data-colum");
    const order = this.getAttribute("data-order");

    if (!column) return;

    workingData.sort((a, b) => {
      // value to default empty lya ha
      let valA = a[column] ?? "";
      let valB = b[column] ?? "";

      //   String ko number mein convert karega
      if (column === "amount" || column === "id") {
        // Agar descending hai to bada number pehle
        // Agar ascending hai to chota number pehle
        const numA = parseFloat(valA) || 0;
        const numB = parseFloat(valB) || 0;
        return order === "desc" ? numB - numA : numA - numB;
      }

      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();

      if (order === "desc") {
        return valA > valB ? -1 : 1;
      } else {
        return valA < valB ? -1 : 1;
      }
    });

    // Pehle descending tha → ab ascending ho jayega
    // Pehle ascending tha → ab descending ho jayega

    const newOrder = order === "desc" ? "asc" : "desc";
    this.setAttribute("data-order", newOrder);

    // 4. RESET page to 1
    pageNumber = 1;

    DisplayRecords(workingData);
  });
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
