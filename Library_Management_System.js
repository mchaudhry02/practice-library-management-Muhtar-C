// Step 1: Base Class
class LibraryItem {
  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.isAvailable = true;
  }

  checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`${this.title} (ID: ${this.id}) has been checked out.`);
    } else {
      console.log(`${this.title} is currently unavailable.`);
    }
  }

  returnItem() {
    if (!this.isAvailable) {
      this.isAvailable = true;
      console.log(`${this.title} (ID: ${this.id}) has been returned.`);
    } else {
      console.log(`${this.title} was not checked out.`);
    }
  }

  displayInfo() {
    console.log(`Title: ${this.title}, ID: ${this.id}, Available: ${this.isAvailable}`);
  }
}

// Step 2: Child Classes
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Author: ${this.author}, Genre: ${this.genre}`);
  }
}

class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration; // in minutes
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Director: ${this.director}, Duration: ${this.duration} min`);
  }
}

class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Issue: ${this.issueNumber}, Publisher: ${this.publisher}`);
  }
}

// Step 3: Instantiate and Test
const book1 = new Book("The Hobbit", 1, "J.R.R. Tolkien", "Fantasy");
const dvd1 = new DVD("Inception", 2, "Christopher Nolan", 148);
const mag1 = new Magazine("National Geographic", 3, 202, "NatGeo Society");

// Step 4: Test Inheritance
book1.displayInfo();
book1.checkOut();
book1.returnItem();

dvd1.displayInfo();
dvd1.checkOut();

mag1.displayInfo();
mag1.checkOut();
mag1.returnItem();

