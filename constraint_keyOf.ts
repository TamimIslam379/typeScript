type Vehicle = {
  bike: string;
  car: string;
  ship: string;
};
type IUser = {
  name: string;
  age: number;
  address: string;
};

type Owner = keyof Vehicle; // keyOf use korle Owner - "bike" | "car" | "ship" hobe

const Tamim: Owner = "bike";

const user: IUser = {
  name: "Tamim Islam",
  age: 34,
  address: "Dhaka",
};

// keyof use kora hoyeshe eikhane karon jekeo index er bahire input dite pare 
const getValue = <T, X extends keyof T>(obj: T, key: X) => {
  return obj[key];
};

console.log(getValue(user, "name"));
