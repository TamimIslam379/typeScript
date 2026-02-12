// function
type add1 = (a: number, b: number) => number;
interface add2 {
  (a: number, b: number): number;
}

const add: add1 | add2 = (a, b) => a + b;

//Array
type arr1 = number[];

interface arr2 {
  [index: number]: number;
}
const arr: arr1 | arr2 = [34, 3, 4, 34, 23];

// Add new property

type obj1 = {
  name: string;
  age: number;
};

type obj2 = obj1 & { role: string };

interface obj3 {
  name: string;
  age: number;
}

interface obj4 extends obj3 {
  role: string;
}

const stu: obj2 | obj4 = {
  name: "tamim",
  age: 334,
  role: "admin",
};

