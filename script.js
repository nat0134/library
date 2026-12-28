

const library = [];

const allBooks = document.getElementById("allBooks");

/** 
 * Creates a Book object and adds it to the library array. 
 * 
 * @param {string} id - A unique identifier for the book. 
 * @param {string} title - The title of the book. 
 * @param {string} author - The author of the book. 
 * @param {string} pages - The number of pages in the book. 
 * @param {boolean} read - Whether the book has been read. 
 * @returns {Book} The newly created Book object. 
 */
class Book {
    constructor (id, title, author, pages, read) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }

    addBook() {
        library.push(this);
        return this;
    }        
}

/** 
 * Displays a Book object as a new row in the library table. 
 * Creates table cells for the book's ID, title, author, pages, 
 * read status toggle, and remove button. 
 * 
 * @param {Book} book - The Book object to display. 
 */
class LibraryDisplay {
    constructor(table) {
        this.table = table;
    }

    displayBook(book) {
        const newRow = allBooks.insertRow(-1);
        newRow.dataset.id = book.id;
        const bookArray = [book.id, book.title, book.author, book.pages, book.read];

        for (let i = 0; i < 6; i++) {
            const newCell = newRow.insertCell(i);
            
            if (i === 4) {
                const toggle = document.createElement("label");
                toggle.className = "switch";
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                const span = document.createElement("span");
                span.className = "slider round";

                toggle.appendChild(checkbox);
                toggle.appendChild(span);
                newCell.appendChild(toggle);

                if (book.read === true) {
                    checkbox.checked = true;
                } else {
                    checkbox.checked = false;
                }

                checkbox.addEventListener("change", () => {
                    if (checkbox.checked) {
                        book.read = true;
                    } else {
                        book.read = false;
                    }
                });
            } else if (i === 5) {
                const removeBtn = document.createElement("button");
                newCell.appendChild(removeBtn);
                removeBtn.textContent = "Remove";
                removeBtn.addEventListener("click", function () {
                    const parent = this.parentElement;
                    const row = parent.parentElement;
                    const value = row.dataset.id;
                    const result = library.findIndex(book => book.id === value);
                    library.splice(result, 1);
                    row.remove();
                });
            } else {
                newCell.textContent = bookArray[i];
            }
        }
    }
}

const form = document.querySelector("form");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");

const dialog = document.querySelector("#form-dialog");
const closeBtn = document.querySelector(".c-btn");

/** 
 * Handles form submission. 
 * Prevents the default form submission, creates a new Book, 
 * adds it to the library, displays it in the table, and 
 * clears the form inputs. 
 * 
 * @param {SubmitEvent} e - The form submission event. 
 */
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    const readStatus = false;
    const book = new Book(id, title.value, author.value, 
                                  pages.value, readStatus);

    book.addBook();
    dialog.close();
    new LibraryDisplay(allBooks).displayBook(book);
    title.value = "";
    author.value = "";
    pages.value = "";
});  

/** 
 * Closes the book form dialog when the Close button is clicked. 
 */
closeBtn.addEventListener("click", () => {
    dialog.close();
});









