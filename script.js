const myLibrary = [];
let displayAll = 0;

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


function displayBooks() {
    if(displayAll == 0) {
        for(let i = 0; i < myLibrary.length; i++) {
            createElements(myLibrary[i]);
        }
        displayAll = 1;
    }else {
        createElements(myLibrary[myLibrary.length-1]);
    }
}

function createElements(Book) {
    const parent = document.querySelector(".display");

    const card = document.createElement("div");
    card.className = "card";

    const title1 = document.createElement("span");
    title1.className = "bookTitle";
    title1.textContent = Book.title;
    
    const line = document.createElement("div");
    line.className = "line";

    const author1 = document.createElement("span");
    author1.className = "author";
    author1.textContent = `By ${Book.author}`;

    const genre1= document.createElement("span");
    genre1.className = "genre";
    genre1.textContent = `Genres/${Book.genre}`;

    const read1 = document.createElement("span");
    read1.className = "read";
    read1.textContent = `${Book.read? "Already read ✅":"Not read yet ❌"}`;

    const id1 = document.createElement("span");
    id1.className = "id";
    id1.textContent = `ID/${Book.id}`;

    const deleteBtn = document.createElement("btton");
    deleteBtn.className = "deleteBtn";
    deleteBtn.textContent = "🗑️ Delete";
    
    const readBtn = document.createElement("button");
    readBtn.className = "readBtn";
    readBtn.textContent = `Mark as ${Book.read? "Unread":"Read"}`;

    const buttons = document.createElement("div");
    buttons.className = "buttons";
    buttons.append(deleteBtn, readBtn);

    card.append(title1, line, author1, genre1, read1, id1, buttons);
    parent.appendChild(card);
}
function toggleRead() {
    const markAs = document.querySelector(".readBtn");
    markAs.addEventListener("click", () => {
        if (Book.read == false){
            Book.read == true;
            readBtn.textContent = `Mark as ${Book.read? "Unread":"Read"}`;
        }else {
            Book.read == false;
            readBtn.textContent = `Mark as ${Book.read? "Unread":"Read"}`;
        }
        displayBooks();
    })

}

const showBtn = document.querySelector("#show-dialog");
const dialog = document.querySelector("#dialog");
const addTitle = document.querySelector("#addTitle");
const addAuthor = document.querySelector("#addAuthor");
const addGenre = document.querySelector("#addGenre");
const addRead = document.querySelector("#addRead");
const submitBtn = document.querySelector("#submitBtn");
const closeBtn = document.querySelector("#closeBtn");
const form = document.querySelector('#book-form');
showBtn.addEventListener("click", () => {
    dialog.showModal();
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTitle = addTitle.value;
    const newAuthor = addAuthor.value;
    const newGenre = addGenre.value;
    const newRead = addRead.checked;
    addBookToLibrary(newTitle, newAuthor, newGenre, newRead);
    displayBooks();
    dialog.close();
})

closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dialog.close();
})

addBookToLibrary('Dune', 'Frank Herbert', 'Sci-Fi', true);
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', false);
displayBooks();



// const book1 = new Book('Dune', 'Frank Herbert', 'Sci-Fi', true);
// const book2 = new Book('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', false);
// const book3 = new Book('1984', 'George Orwell', 'Dystopian', true);
// const book4 = new Book('Pride and Prejudice', 'Jane Austen', 'Romance', false);
// const book5 = new Book('The Catcher in the Rye', 'J.D. Salinger', 'Classic', false);
// const book6 = new Book('To Kill a Mockingbird', 'Harper Lee', 'Drama', true);
// const book7 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 'Classic', true);
// const book8 = new Book('The Martian', 'Andy Weir', 'Sci-Fi', true);
// const book9 = new Book('It', 'Stephen King', 'Horror', false);
// const book10 = new Book('The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', false);
// createElements(book1);
// createElements(book2);
// createElements(book3);
// createElements(book4);
// createElements(book5);
// createElements(book6);
// createElements(book7);
// createElements(book8);
// createElements(book9);
// createElements(book10);
