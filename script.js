const myLibrary = [];

function Book(title, author, genre, read) {
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.read = Boolean(read);
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, genre, read) {
    const newBook = new Book(title, author, genre, read);
    myLibrary.push(newBook);
}


function displayBooks(array) {
    for(let i = 0; i < length(array); i++) {
        

    }
}

function createElements(Book) {
    const parent = document.querySelector(".display");

    const card = document.createElement("div");
    card.className = "card";

    const title1 = document.createElement("span");
    title1.className = "bookTitle";
    title1.textContent = Book.title;

    const author1 = document.createElement("span");
    author1.className = "author";
    author1.textContent = `By ${Book.author}`;

    const genre1= document.createElement("span");
    genre1.className = "genre";
    genre1.textContent = `Genres/ ${Book.genre}`;

    const read1 = document.createElement("span");
    read1.className = "read";
    read1.textContent = `${Book.read? "Already read ✅":"Not read yet ❌"}`;


    const id1 = document.createElement("span");
    id1.className = "id";
    id1.textContent = `ID/${Book.id}`;

    card.append(title1, author1, genre1, read1, id1);
    parent.appendChild(card);
}
const book = new Book('Dune', 'Frank Herbert', 'Sci-Fi', true);
createElements(book);