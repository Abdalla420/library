const myLibrary = [];

function Book(title, id) {
    this.title = title;
    this.id = id;
}

function addBookToLibrary(title, id) {
    const newBook = new Book(title, id);
    myLibrary.push(newBook);
}

addBookToLibrary("idk", crypto.randomUUID());

function displayBooks(array) {
    return ``
}