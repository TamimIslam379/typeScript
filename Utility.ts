interface User {
  name: string;
  role: string;
  age: number;
}

type updateUser = Partial<User>;
type FullUser = Required<User>;
type ReadonlyUser = Readonly<User>;
type NameOnly = Pick<User, "name">;
type WithoutAge = Omit<User, "age">;

type Role = "admin" | "user";
type RoleObj = Record<Role, string>;
