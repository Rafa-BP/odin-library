const myLibrary = [];
const library = document.getElementById("card-container");

const maxRow = 6;

function Book(name, author, pageNumber, read) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pageNumber = pageNumber;
    this.read = read;
};

function makeCard(book) {
    let newDiv = document.createElement("div");
    newDiv.classList.add("card");
    newDiv.id = book.id;

    let title = document.createElement("h3");
    title.textContent = book.name;

    let author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    let pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pageNumber}`;

    let readLabel = document.createElement("label");
    readLabel.for = "readLabel";
    readLabel.textContent = "Read:";
    
    let read = document.createElement("input");
    read.type = "checkbox";
    read.checked = book.read;
    read.id = "readLabel";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete Book";
    deleteBtn.id = "btnDeleteBook";

    newDiv.appendChild(title);
    newDiv.appendChild(author);
    newDiv.appendChild(pages);
    newDiv.appendChild(readLabel);
    newDiv.appendChild(read);
    newDiv.appendChild(deleteBtn);

    return newDiv;
};

function createRow() {
    let newRow = document.createElement("row");
    newRow.classList.add("container-row")
    return newRow;
}

function removeBook(idRemove) {
    for (let i = 0; i < myLibrary.length; i++) {
        if (myLibrary[i].id == idRemove) {
            myLibrary.splice(i, 1);
        };
    };
};

function displayCardsForBooks() {
    for (const Book of myLibrary) {
        if (library.childElementCount == 0) {
            library.append(createRow());
            library.children[0].appendChild(makeCard(Book));
        } else {
            for (const Row of library.children) {
                if (Row.childElementCount >= maxRow) {
                    if (Row == library.lastElementChild) {
                        library.append(createRow());
                    }
                } else {
                    Row.appendChild(makeCard(Book));
                };
            };
        }
    };
};

const newBookButton = document.getElementById("btnNewBook");
const newBookDialog = document.getElementById("newBookPrompt");
const newBookForm = document.getElementById("newBookForm");

const addBookButton = document.getElementById("btnAddBook");

document.addEventListener('click', e => {
    if (e.target.id == "btnNewBook") {
        newBookDialog.show();   
    }; 

    if (e.target.id == "btnDeleteBook") {
        removeBook(e.target.parentElement.id);
        library.innerHTML = "";
        displayCardsForBooks();
    };
});

addBookButton.addEventListener('click', e => {
    e.preventDefault();
    myLibrary.push(new Book(
        newBookForm.newBookName.value,
        newBookForm.newBookAuthor.value,
        newBookForm.newBookPages.value,
        newBookForm.newBookRead.checked
    ));
    newBookDialog.close();

    newBookForm.newBookName.value = "";
    newBookForm.newBookAuthor.value = "";
    newBookForm.newBookPages.value = "";
    newBookForm.newBookRead.checked = false;

    library.innerHTML = "";

    displayCardsForBooks();
});