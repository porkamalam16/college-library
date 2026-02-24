// ---------------------------
// BOOK STORAGE
// ---------------------------

let books = JSON.parse(localStorage.getItem("books")) || [];
let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

let bookTable = document.getElementById("bookTable");
let issueTable = document.getElementById("issueTable");

// ---------------------------
// LOAD BOOKS
// ---------------------------

function loadBooks() {

  bookTable.innerHTML = "";

  books.forEach((b, index) => {

    let row = `
      <tr>
        <td>${b.serialNo}</td>
        <td>${b.bookNo}</td>
        <td>${b.bookName}</td>
        <td>${b.authorName}</td>
        <td>${b.edition}</td>
        <td>${b.year}</td>
        <td><button onclick="editBook(${index})">Edit</button></td>
        <td><button onclick="deleteBook(${index})">Delete</button></td>
      </tr>
    `;

    bookTable.innerHTML += row;
  });
}

// ---------------------------
// LOAD ISSUED BOOKS
// ---------------------------

function loadIssuedBooks() {

  issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

  issueTable.innerHTML = "";

  issuedBooks.forEach((b, index) => {

    let row = `
      <tr>
        <td>${b.regNo}</td>
        <td>${b.studentName}</td>
        <td>${b.issueDate}</td>
        <td>${b.bookName}</td>
        <td>${b.bookNo}</td>
        <td>${b.authorName}</td>
        <td>${b.edition}</td>
        <td><button onclick="returnBook(${index})">Return</button></td>
      </tr>
    `;

    issueTable.innerHTML += row;
  });
}

// ---------------------------
// RETURN BOOK FROM ADMIN
// ---------------------------

function returnBook(index) {

  let studentName = prompt("Confirm Student Name:");
  if (!studentName) return;

  let major = prompt("Confirm Major:");
  if (!major) return;

  if (
    issuedBooks[index].studentName === studentName &&
    issuedBooks[index].major === major
  ) {

    alert("📚 Book Returned Successfully!");

    issuedBooks.splice(index, 1);
    localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));

    loadIssuedBooks();

  } else {
    alert("❌ Student Details Not Matching!");
  }
}

// ---------------------------
// INITIAL LOAD
// ---------------------------

loadBooks();
loadIssuedBooks();