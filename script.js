

const library = [];

function Book(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

const submit = document.querySelector(".s-btn");
const lib = document.querySelector("#lib");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const read = document.getElementById("read");

function addBookToLibrary(id, title, author, pages, read) {
    const newBook = new Book(`${id}`, `${title}`, `${author}`, `${pages}`, `${read}`);
    library.push(newBook);
    return newBook;
}

function displayBook(book) {
    const index = document.querySelector(".index");
    const title = document.querySelector(".title");
    const author = document.querySelector(".author");
    const pages = document.querySelector(".pages");
    const read = document.querySelector(".read");
    index.textContent = book.id;
    title.textContent = book.title;
    author.textContent = book.author;
    pages.textContent = book.pages;
    read.textContent = book.read;
}



submit.addEventListener("click", (e) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    const book = addBookToLibrary(id, title.value, author.value, pages.value, read.value);
    displayBook(book);
});  




