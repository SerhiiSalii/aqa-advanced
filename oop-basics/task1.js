import { Book } from './book.js';
import { EBook } from './ebook.js';

const book1 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 1925);
const book2 = new Book('Pride and Prejudice', 'Jane Austen', 1813);
const book3 = new Book('Moby-Dick', 'Herman Melville', 1851);
const book4 = new Book('War and Peace', 'Leo Tolstoy', 1869);
const ebook1 = new EBook("Harry Potter and the Sorcerer's Stone", 'J.K. Rowling', 1997, 'PDF');
const ebook2 = new EBook('The Hobbit', 'J.R.R. Tolkien', 1937, 'EPUB');
const ebook3 = new EBook('1984', 'George Orwell', 1949, 'MOBI');
const ebook4 = new EBook('To Kill a Mockingbird', 'Harper Lee', 1960, 'PDF');

const books = [book1, book2, book3, book4, ebook1, ebook2, ebook3, ebook4];

for (const book of books) {
    book.printInfo();
}

console.log('---');

const oldestBook = Book.findOldestBook(books);
oldestBook.printInfo();

console.log('---');

const convertToEBook = EBook.bookToEBook(book1, 'EPUB');
convertToEBook.printInfo();