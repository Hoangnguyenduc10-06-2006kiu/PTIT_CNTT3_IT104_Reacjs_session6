
class Book {
  id: string;
  title: string;
  author: string;
  stock: number;
  status: string;

  constructor(
    id: string,
    title: string,
    author: string,
    stock: number,
    status: string
  ) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.stock = stock;
    this.status = status;
  }
}


class Member {
  id: string;
  name: string;
  contact: string;
  lendedBooks: LendedBook[];
  status: string;

  constructor(id: string, name: string, contact: string, status: string) {
    this.id = id;
    this.name = name;
    this.contact = contact;
    this.lendedBooks = [];
    this.status = status;
  }
}


class LendedBook {
  memberId: string;
  bookId: string;
  dueDate: Date;

  constructor(memberId: string, bookId: string, dueDate: Date) {
    this.memberId = memberId;
    this.bookId = bookId;
    this.dueDate = dueDate;
  }
}


class Library {
  books: Book[];
  members: Member[];

  constructor() {
    this.books = [];
    this.members = [];
  }

  addBook(book: Book): void {
    this.books.push(book);
  }

  showBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện hiện không có sách.");
      return;
    }
    console.log("Danh sách sách trong thư viện:");
    this.books.forEach((book) => {
      console.log(
        `ID: ${book.id}, Tiêu đề: ${book.title}, Tác giả: ${book.author}, Số lượng: ${book.stock}, Tình trạng: ${book.status}`
      );
    });
  }
}


const library = new Library();


const book1 = new Book(
  "B001",
  "Lập trình TypeScript",
  "Nguyễn Văn A",
  5,
  "Có sẵn"
);
const book2 = new Book("B002", "JavaScript căn bản", "Trần Thị B", 3, "Có sẵn");

library.addBook(book1);
library.addBook(book2);


library.showBooks();
