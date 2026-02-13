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
var wrapInArray = function (param) {
    return [param];
};
var numArr = wrapInArray(34);
var user = {
    name: "Tamim",
    role: "Admin"
};
var addCourse = function (obj, key) {
    return obj[key];
};
var stu1 = addCourse(user, "name");
console.log(stu1);
