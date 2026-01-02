const myLibrary = [];
const library = document.getElementById("card-container");

const maxRow = 6;

function Book(name, year, read) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.year = year;
    this.read = read;
};

function addBookToLibrary(name, year) {
    myLibrary.push(new Book(name, year));
};

function makeCard(book) {
    let newDiv = document.createElement("div");
    newDiv.classList.add("card");
    newDiv.id = book.id;

    let title = document.createElement("h3");
    title.textContent = book.name;

    let year = document.createElement("p");
    year.textContent = `Relesed In: ${book.year}`;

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
    newDiv.appendChild(year);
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

myLibrary.push(new Book("Huh", 3));
myLibrary.push(new Book("Yea", 323));
myLibrary.push(new Book("Nay", 1000));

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
        newBookForm.newBookYear.value,
        newBookForm.newBookRead.checked
    ));
    newBookDialog.close();
    
    newBookForm.newBookName.value = "";
    newBookForm.newBookYear.value = "";
    newBookForm.newBookRead.checked = false;

    library.innerHTML = "";

    displayCardsForBooks();
});