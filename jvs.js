//let age=16;

//let canDrive = age >= 18 ? "Yes, you can drive." : "No, you cannot drive yet.";
//console.log(canDrive);

//nodelet name= null;

//let defualtName = name ?? "Guest";
//console.log(defualtName);

//const sayHello = () => console.log("Hello, World!");
//sayHello();

//let fruits = ["Apple", "Banana", "Cherry"];
//fruits.pop();
//fruits.push("Date");
//console.log(fruits);

//let person = {
//  name: "John",
//  age: 30,
//  isStudent: false
//};
//person.address = "Phnom Penh";
//console.log("Person object:", person);

//const numbers = [1, 2, 3, 4, 5];
//for(let number of numbers) {
//  console.log(number);
//}

const bookForm = document.getElementById("book-form");
const titleInput = document.getElementById("book-title");
const authorInput = document.getElementById("book-author");
const searchInput = document.getElementById("book-search");
const bookList = document.getElementById("book-list");
const clearBooksButton = document.getElementById("clear-books");
const searchBooksButton = document.getElementById("search-books");

const savedBooks = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
  localStorage.setItem("books", JSON.stringify(savedBooks));
}

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matchingBooks = savedBooks.filter(function (book) {
    return book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm);
  });

  bookList.replaceChildren();
  matchingBooks.forEach(function (book) {
    const row = document.createElement("tr");
    const titleCell = document.createElement("td");
    const authorCell = document.createElement("td");

    titleCell.textContent = book.title;
    authorCell.textContent = book.author;
    row.append(titleCell, authorCell);
    bookList.appendChild(row);
  });
}

renderBooks();

searchInput.addEventListener("input", renderBooks);
searchBooksButton.addEventListener("click", renderBooks);

clearBooksButton.addEventListener("click", function () {
  if (!savedBooks.length || !window.confirm("Clear all saved books?")) {
    return;
  }

  savedBooks.length = 0;
  saveBooks();
  renderBooks();
});

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const book = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim()
  };

  if (!book.title || !book.author) {
    return;
  }

  savedBooks.push(book);
  saveBooks();
  renderBooks();
  bookForm.reset();
  titleInput.focus();
});