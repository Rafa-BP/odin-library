const myLibrary = [];

function Book(name, year) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.year = year;
    this.read = false;
};

function addBookToLibrary(name, year) {
    myLibrary.push(new Book(name, year));
};

myLibrary.push(new Book("Huh", 3));
myLibrary.push(new Book("Yea", 323));
myLibrary.push(new Book("Nay", 1000));

const newBookButton = document.getElementById("btnNewBook");