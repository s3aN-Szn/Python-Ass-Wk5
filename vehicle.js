// Base class: Vehicle
class Vehicle {
  move() {
    return "This vehicle moves in some way.";
  }
}

// Child classes overriding move()

class Car extends Vehicle {
  move() {
    return "Driving 🚗";
  }
}

class Plane extends Vehicle {
  move() {
    return "Flying ✈️";
  }
}

class Boat extends Vehicle {
  move() {
    return "Sailing 🚤";
  }
}

// ✅ Example usage
let vehicles = [new Car(), new Plane(), new Boat()];

// Loop through vehicles and call move()
vehicles.forEach(v => console.log(v.move()));
