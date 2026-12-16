export class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    printInfo() {
        console.log(`Title: ${this.title}`, `Author: ${this.author}`, `Year: ${this.year}`);
        // console.log('-------------------')
    }

    get title() {
        return this._title;
    }

    get author() {
        return this._author;
    }

    get year() {
        return this._year;
    }

    set title(newTitle) {
        if (typeof newTitle !== 'string' || newTitle.trim() === '') {
            throw new Error('Invalid title. Please enter a non-empty string.');
        }
        this._title = newTitle;
    }

    set author(newAuthor) {
        if (typeof newAuthor !== 'string' || newAuthor.trim() === '') {
            throw new Error('Invalid author. Please enter a non-empty string.');
        }
        this._author = newAuthor;
    }

    set year(newYear) {
        if (typeof newYear !== 'number' || newYear < 0) {
            throw new Error('Invalid year. Please enter a positive number.');
        }
        this._year = newYear;
    }

    static findOldestBook(books) {
        if (books.length === 0) {
            throw new Error('No books provided.');
        }

        let oldestBook = books[0];
        for (let i = 1; i < books.length; i++) {
            if (books[i].year < oldestBook.year) {
                oldestBook = books[i];
            }
        }
        return oldestBook;
    }
}

