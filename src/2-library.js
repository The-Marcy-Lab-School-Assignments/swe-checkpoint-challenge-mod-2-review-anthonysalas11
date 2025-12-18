// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn, ){
        this.title = title
        this.author = author
        this.isbn = isbn
        isAvailable = true
    }

}

class Library {
    books = []
    constructor(name,){
        this.name = name
    }


    getBooks () {}


    getCheckedOut () {}


    addBook(book) {}

    checkoutBook (title) {}

    returnBook (title) {}

    
    
}

module.exports = { Book, Library };
