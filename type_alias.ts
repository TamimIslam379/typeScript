// 1️⃣ Basic Primitive Alias
type ID = number;

const userId: ID = 101;

// 🔹 2️⃣ Function Type Alias
type Calc = (a: number, b: number) => number;

const add: Calc = (a, b) => a + b;
const multiply: Calc = (a, b) => a * b;

console.log(add(5, 3));

// 🔹 3️⃣ Object Type Alias
type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

const user1: User = {
  name: "Tamim",
  age: 25,
  isAdmin: true
};

// 🔹 4️⃣ Optional Property
type Product = {
  name: string;
  price: number;
  discount?: number;
};

const p1: Product = {
  name: "Laptop",
  price: 50000
};

// 🔹 5️⃣ Readonly Property
type Car = {
  readonly brand: string;
  price: number;
};

const c1: Car = {
  brand: "Toyota",
  price: 20000
};

// c1.brand = "BMW"; ❌ Error

// 🔹 6️⃣ Union Type
type Status = "success" | "error" | "loading";

let currentStatus: Status = "success";

// 🔹 7️⃣ Intersection Type
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type Staff = Person & Employee;

const staff1: Staff = {
  name: "Tamim",
  salary: 50000
};

// 🔹 8️⃣ Array Type
type Numbers = number[];

const marks: Numbers = [10, 20, 30];

// 🔹 9️⃣ Tuple Type
type UserInfo = [string, number];

const info: UserInfo = ["Tamim", 25];

// Using Alias With Class
type Point = {
  x: number;
  y: number;
};

class Location {
  constructor(public point: Point) {}
}

const loc = new Location({ x: 10, y: 20 });

// 🔥 Advanced Real Example (Backend Style)

// Since tumi backend dev 😎

type Role = "admin" | "user" | "instructor";

type AuthUser = {
  id: string;
  email: string;
  role: Role;
};

function authorize(user: AuthUser) {
  if (user.role === "admin") {
    console.log("Access granted");
  } else {
    console.log("Access denied");
  }
}

const user1: AuthUser = {
  id: "1",
  email: "tamim@gmail.com",
  role: "admin",
};

authorize(user1);


// Callback Function Type
type Callback = (message: string) => void;

const greet: Callback = (msg) => {
  console.log(msg);
};