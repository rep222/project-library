const addBtn = document.querySelector(".addBtn");
const addForm = document.querySelector(".addForm");
const cancelBtn = document.querySelector(".cancelBtn");

addBtn.addEventListener("click", function () {
    addForm.classList.toggle("hidden");
});

cancelBtn.addEventListener("click", function () {
    addForm.classList.add("hidden");
    addForm.reset();
});

addForm.addEventListener("submit", function (e) {
    e.preventDefault();
});
