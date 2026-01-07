const tableBody = document.querySelector("table tbody");
const pageSizeSelect = document.getElementById("pageSize");
const recordInfo = document.getElementById("record-info");
const pageButtons = document.querySelectorAll(".page-btn");
const addBtn = document.querySelector(".new");

let rows = Array.from(tableBody.querySelectorAll("tr"));
let currentPage = 1;
let pageSize = parseInt(pageSizeSelect.value);
let newRecordIndex = 1; 



function renderTable() {
  rows = Array.from(tableBody.querySelectorAll("tr"));

  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;

  rows.forEach((row, index) => {
    row.style.display =
      index >= start && index < end ? "" : "none";
  });

  updateRecordInfo();
  updateActivePage();
}


function updateRecordInfo() {
  const total = rows.length;
  const start = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);
  recordInfo.textContent = `${start}-${end} của ${total} bản ghi`;
}


function updateActivePage() {
  pageButtons.forEach(btn => {
    btn.classList.remove("active");
    if (parseInt(btn.textContent) === currentPage) {
      btn.classList.add("active");
    }
  });
}


function goPage(page) {
  currentPage = page;
  renderTable();
}
window.goPage = goPage;


pageSizeSelect.addEventListener("change", () => {
  pageSize = parseInt(pageSizeSelect.value);
  currentPage = 1;
  renderTable();
});

addBtn.addEventListener("click", () => {
  const newRow = document.createElement("tr");
  const total = rows.length + 1;

  const code = "KHNS" + String(25000000 + total).padStart(8, "0");

  newRow.innerHTML = `
    <td>${code}</td>
    <td>${new Date().toLocaleDateString("vi-VN")}</td>
    <td>Tạo mới ngân sách</td>
    <td>quannh102@gmail.com</td>
    <td>0101 - Vimpex Drink Kft</td>
    <td>Bản ghi mới ${newRecordIndex}</td>
    <td><span class="status draft">Nháp</span></td>
    <td class="actions">...</td>
  `;
    newRecordIndex++;
  if (newRecordIndex > 30) {
    newRecordIndex = 1;
  }


  tableBody.prepend(newRow); 
  currentPage = 1;
  renderTable();
});


renderTable();
