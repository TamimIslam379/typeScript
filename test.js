// type Role = "admin" | "user";
// type IUser = {
//   name: string;
//   role: Role;
// };

// const users: IUser[] = [
//   { name: "Tamim", role: "admin" },
//   { name: "Liza", role: "user" },
//   { name: "Rafi", role: "admin" },
//   { name: "Sami", role: "user" },
// ];
// type GroupedUsers = Record<Role, string[]>;

// const grp = users.reduce<GroupedUsers>(
//   (prev, current) => {
//     prev[current.role].push(current.name);

//     return prev;
//   },
//   { admin: [], user: [] },
// );

// console.log(grp);
