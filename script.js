const addBtn = document.querySelector(".addBtn");
const cancelBtn = document.querySelector(".cancelBtn");
const addForm = document.querySelector(".addForm");

const cardContainer = document.querySelector(".card-container");
const templateCard = document.querySelector(".card-template");
const myLibrary = JSON.parse(sessionStorage.getItem("library")) || [];

if (!Array.isArray(myLibrary) || !myLibrary.lenght) {
    displayBooks(myLibrary);
}

function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
}

function addBookToLibrary(title, author, pages, read) {
    const id = crypto.randomUUID();
    const book = new Book(title, author, pages, read, id);

    myLibrary.push(book);

    const card = templateCard.content.cloneNode(true);
    card.querySelector(".card").setAttribute("data-id", book.id);
    card.querySelector(".title").textContent = book.title;
    card.querySelector(".author").textContent = book.author;
    card.querySelector(".pages").textContent = `Number of pages: ${book.pages}`;
    const statusEl = card.querySelector(".status");
    if (book.read) {
        statusEl.classList.add("active");
    } else {
        statusEl.classList.remove("active");
    }
    const deleteBtn = card.querySelector(".deleteBtn");
    deleteBtn.addEventListener("click", function (e) {
        const card = e.currentTarget.closest(".card");
        const id = card.dataset.id;
        const index = myLibrary.findIndex((book) => book.id === id);
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }
        card.remove();
    });
    cardContainer.appendChild(card);
    //sessionStorage.setItem("library", JSON.stringify(myLibrary));
}

function displayBooks(array) {
    cardContainer.innerHTML = ""; //not sure if this is the best way

    array.map((book) => {
        const card = templateCard.content.cloneNode(true);

        card.querySelector(".title").textContent = book.title;
        card.querySelector(".author").textContent = book.author;
        card.querySelector(".pages").textContent = book.pages;
        card.querySelector(".status").textContent = book.read
            ? "✅ Read"
            : "❌ Not read";
        cardContainer.appendChild(card);
    });
    //sessionStorage.setItem("library", JSON.stringify(myLibrary));
}

addBtn.addEventListener("click", function () {
    addForm.classList.toggle("hidden");
});

cancelBtn.addEventListener("click", function () {
    addForm.classList.add("hidden");
    addForm.reset();
});

addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
    addForm.reset();
    addForm.classList.add("hidden");
});
