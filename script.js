const addBtn = document.querySelector(".addBtn");
const cancelBtn = document.querySelector(".cancelBtn");
const addForm = document.querySelector(".addForm");

const cardContainer = document.querySelector(".card-container");
const templateCard = document.querySelector(".card-template");
const myLibrary = [];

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
    //create a book and push it to array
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
    cardContainer.appendChild(card);
    //sessionStorage.setItem("library", JSON.stringify(myLibrary));
}

function displayBooks(array) {
    //empty the current container, loop trough each book and display it
    cardContainer.innerHTML = "";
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
    //submit form, pass the values to function that creates book and adds it to library
    //reset and hide the form after
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
    addForm.reset();
    addForm.classList.add("hidden");
});

cardContainer.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    const index = myLibrary.findIndex((book) => book.id === card.dataset.id);
    if (e.target.closest("button.deleteBtn")) {
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }
        card.remove();
        return;
    }
    if (e.target.closest("button.status")) {
        const btn = e.target.closest("button.status");
        btn.classList.toggle("active");
        myLibrary[index].read = !myLibrary[index].read;
        return;
    }
});
