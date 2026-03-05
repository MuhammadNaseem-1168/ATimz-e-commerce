const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));
const userInfo = localStorage.getItem(loggedInUser);
const parsedInfo = JSON.parse(userInfo);

if (!parsedInfo) {
  window.location.href = "../login.html";
}

let tableBody = document.getElementById("log-details");

let product = [];
const productElements = [];
const searchInput = document.getElementById("search");
const logPage = document.getElementById("log-page");

const tr = document.getElementsByTagName("tr");
const td = document.getElementsByTagName("td");
const logId = parsedInfo.transaction;

const logList = parsedInfo.log || [];
let workingData = [...logList];

// --- Global Pagination Variables ---
const recordsPerPage = 5;
let pageNumber = 1;
const totalRecords = workingData.length;
const totalPage = Math.ceil(totalRecords / recordsPerPage);

let hiddenColumns = [];
// --- Changes Start Here ---

//                                          --- show and hide ----

function applyColumnVisibility() {
  const columns = ["id", "ip", "date", "time", "biomatric"];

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

////////////// ----  Pagination  ------   //////////////

function init() {
  generatePage();
  DisplayRecords(workingData);
}

init();

//  --- display records  ---
function DisplayRecords(data = workingData) {
  tableBody.innerHTML = "";

  //  Index calculate karein
  let startIndex = (pageNumber - 1) * recordsPerPage;
  let endIndex = startIndex + recordsPerPage;

  const currentLogs = data.slice(startIndex, endIndex);

  currentLogs.forEach((log) => {
    const row = `
      <tr>
        <td class=" col-id p-5 text-lg font-bold text-white shadow-2xl shadow-black">${log.id}</td>
        <td class=" col-ip p-5 text-lg font-bold text-white shadow-2xl shadow-black">${log.ip || "168.192.1.1"}</td>
        <td class=" col-date p-5 text-lg font-bold text-white shadow-2xl shadow-black">${log.date}</td>
        <td class=" col-time p-5 text-lg font-bold text-white shadow-2xl shadow-black ">${log.time}</td>
        <td class=" col-biomatric p-5 text-lg font-bold text-white shadow-2xl shadow-black">
          <img src="${log.bio}" alt="Bio" class="w-20 h-20 rounded-full object-cover border border-blue-800" />
        </td>
      </tr>`;

    tableBody.innerHTML += row;
  });

  console.log("Showing records for page:", pageNumber);

  applyColumnVisibility();
  updatePagination();
}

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

//search by Log Id
function filterLogId() {
  let searchLogId = document.getElementById("log-id").value.toUpperCase();

  for (let i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[0];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchLogId) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  console.log(searchLogId);
}

//Search by ip

function filterLogIp() {
  let searchLogIp = document.getElementById("log-ip").value.toUpperCase();

  for (i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[1];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchLogIp) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}

// search by Date
function filterLogDate() {
  let searchLogDate = document.getElementById("log-date").value.toUpperCase();

  for (i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[2];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchLogDate) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}

//search by time

function filterLogTime() {
  let searchLogTime = document.getElementById("log-time").value.toUpperCase();

  for (i = 0; i < tr.length; i++) {
    let table = tr[i].getElementsByTagName("td")[3];
    if (table) {
      let text = table.innerText;
      if (text.toLocaleUpperCase().indexOf(searchLogTime) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}

// --- Sorting logic for Log Page ---

document.querySelectorAll("th").forEach((header) => {
  header.addEventListener("click", function (e) {
    // 1. Prevent sorting if the user is clicking inside the search input
    if (e.target.tagName === "INPUT") return;

    const column = this.getAttribute("data-colum"); // Matches your HTML typo "data-colum"
    const order = this.getAttribute("data-order");

    if (!column) return;

    // 2. Perform the Sort on workingData
    workingData.sort((a, b) => {
      // Get values, default to empty string if missing
      let valA = a[column] ?? "";
      let valB = b[column] ?? "";

      // Handle Numeric Sorting for 'id'
      // This ensures ID 10 is greater than ID 2
      if (column === "id") {
        const numA = parseFloat(valA) || 0;
        const numB = parseFloat(valB) || 0;
        return order === "desc" ? numB - numA : numA - numB;
      }

      // Standard String sorting for IP, Date, Time, and Biometric
      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();

      if (order === "desc") {
        return valA > valB ? -1 : 1;
      } else {
        return valA < valB ? -1 : 1;
      }
    });

    // 3. Toggle the sort order for the next click (desc -> asc -> desc)
    const newOrder = order === "desc" ? "asc" : "desc";
    this.setAttribute("data-order", newOrder);

    // 4. RESET to page 1 so the user sees the top of the sorted list
    pageNumber = 1;

    // 5. Update the UI
    // Ensure DisplayRecords is defined and accepts workingData as a parameter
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
