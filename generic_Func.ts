// interface User {
//   name: string;
//   age: number;
//   course? : string[]
// }

// const convertArr = <T>(param: T): T[] => {
//   return [param];
// };

// const num = convertArr<number>(33);
// const obj = convertArr<User>({
//   name: "tamim",
//   age: 34,
// });

// const addCourse = <T>(param: T): T => {
//   return {
//     ...param,
//     course: ["CSE-201", "EEE-205 "],
//   };
// };

// const stu1 = addCourse<User>({
//   name: "tamim",
//   age: 34,
// });

const wrapInArray = <T>(param: T): T[] => {
  return [param];
};

const numArr = wrapInArray<number>(34);

interface IUser {
  name: string;
  role: string;
}
const user = {
  name: "Tamim",
  role: "Admin",
};

const addCourse = <T, X extends keyof T>(obj: T, key: X) => {
  return obj[key];
};

const stu1 = addCourse(user, "name");
console.log(stu1);
