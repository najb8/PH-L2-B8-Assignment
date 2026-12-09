Question: What are the core differences between type aliases and interface in TypeScript? When should you choose one over the other?

##Type Alias vs Interface in TypeScript

Introduction:

TypeScript has two ways to define data types: type alias and interface. Both help us define the structure of data. They make code easier to understand and manage.

Detailed Explanation with Code Examples:


#Type Alias :
Type Alias is a feature in TypeScript that allows us to create a custom name for a type so we can reuse it without writing the same type repeatedly.

Example:

type User = {
  name: string;
  age: number;
  city: string;
};

let user1: User = {
  name: "Najib",
  age: 23,
  city: "Chattogram"
};

let user2: User = {
  name: "Murad",
  age: 23,
  city: "Chattogram"
};

#Interface:
An Interface in TypeScript defines the structure of an object. It specifies which properties an object should have and their data types.

Example:

interface User {
    name: string;
    age: number;
}

const user: User = {
    name: "Najib",
    age: 23
};

#  Conclusion

Both type aliases and interfaces let you describe the shape of data in TypeScript, and for simple object structures like the `User` examples above, either one works.

*Use `interface` when defining an object structure that may be extended or merged later (for example, with `extends` or declaration merging).
*Use `type` when you need more flexibility, such as unions, tuples, or other type expressions.
