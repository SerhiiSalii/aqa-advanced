import { Book } from './book.js';

export class EBook extends Book {
    constructor(title, author, year, format) {
        super(title, author, year);
        this.format = format;
    }

    printInfo() {
        console.log(`Title: ${this.title}`, `Author: ${this.author}`, `Year: ${this.year}`, `Format: ${this.format}`);
    }

    get format() {
        return this._format;
    }

    set format(newFormat) {
        if (typeof newFormat !== 'string' || newFormat.trim() === '') {
            throw new Error('Invalid format. Please enter a non-empty string.');
        }
        this._format = newFormat;
    }

    static bookToEBook(book, format) {
        if (!(book instanceof Book)) {
            throw new Error('Invalid book. Please provide an instance of the Book class.');
        }
        return new EBook(book.title, book.author, book.year, format);
    }  

}

