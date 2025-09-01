// Parent class: Smartphone
class Smartphone {
  constructor(brand, model, storage) {
    this.brand = brand;
    this.model = model;
    this.storage = storage; // in GB
  }

  // Method: display phone info
  getInfo() {
    return `${this.brand} ${this.model} with ${this.storage}GB storage.`;
  }

  // Method: simulate making a call
  call(number) {
    return `Calling ${number} from ${this.model}... 📞`;
  }
}

// Child class: GamingPhone (inherits Smartphone)
class GamingPhone extends Smartphone {
  constructor(brand, model, storage, gpu) {
    super(brand, model, storage); // call parent constructor
    this.gpu = gpu;
  }

  // New method unique to GamingPhone
  playGame(gameName) {
    return `Playing ${gameName} on ${this.model} with ${this.gpu} GPU 🎮`;
  }

  // Overriding method (polymorphism in inheritance)
  getInfo() {
    return `${this.brand} ${this.model} (Gaming Edition) with ${this.gpu} GPU and ${this.storage}GB storage.`;
  }
}

// ✅ Example usage
let phone1 = new Smartphone("Samsung", "Galaxy S22", 128);
console.log(phone1.getInfo());   // Samsung Galaxy S22 with 128GB storage.
console.log(phone1.call("0722334455"));

let gamingPhone = new GamingPhone("Asus", "ROG Phone 7", 512, "Adreno 730");
console.log(gamingPhone.getInfo());  // Overridden method
console.log(gamingPhone.playGame("Call of Duty Mobile"));
