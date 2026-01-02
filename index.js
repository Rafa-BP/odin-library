const myLibrary = [];

function Book(name, year, read) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.year = year;
    this.read = read;
};

function addBookToLibrary(name, year) {
    myLibrary.push(new Book(name, year));
};

myLibrary.push(new Book("Huh", 3));
myLibrary.push(new Book("Yea", 323));
myLibrary.push(new Book("Nay", 1000));

const newBookButton = document.getElementById("btnNewBook");
const newBookDialog = document.getElementById("newBookPrompt");
const newBookForm = document.getElementById("newBookForm");

const addBookButton = document.getElementById("btnAddBook");

newBookButton.addEventListener('click', () => {
    newBookDialog.show();
});

addBookButton.addEventListener('click', e => {
    e.preventDefault();
    console.log(new Book(
        newBookForm.newBookName.value,
        newBookForm.newBookYear.value,
        newBookForm.newBookRead.checked
    ));
    newBookDialog.close();
    
    newBookForm.newBookName.value = "";
    newBookForm.newBookYear.value = "";
    newBookForm.newBookRead.checked = false;
});