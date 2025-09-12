/**
 * Узагальнені типи (generics)
 */

/***************** 1 *****************/
// bad variant
// function foo(
//   value: number | string | boolean | number[] | (number | string)[]
// ) {
//   console.log(value);
// }

// function foo<T>(value: T) {
//   console.log(value);
// }

// interface User {
//   username: string;
//   age: number;
// }

// foo<User>({ username: "mango", age: 5 });

// foo<number>(5);
// foo<string>("hello");
// foo<boolean>(false);
// foo<number[]>([1, 2]);
// foo<(number | string)[]>([1, "hello"]);

// function foo1<T, Y>(value1: T, value2: Y) {
//   console.log(value1);
//   console.log(value2);
// }

// foo1<number, string>(1, "a");

/***************** 2 *****************/

// const numbers = [1, 2, 3];
// const letters = ["a", "b", "c"];

// function reverseArray<T>(arr: T[]): T[] {
//   return arr.reverse();
// }

// reverseArray<number>(numbers);
// reverseArray<string>(letters);

/***************** 3 *****************/
// function getFirstElement<T>(arr: T[]): T {
//   return arr[0];
// }

// getFirstElement<number>([10, 20, 30]); // 10
// getFirstElement<string>(["Alice", "Bob"]); // "Alice"

/***************** 4 *****************/
// function shuffle<T>(array: T[]): T[] {
//   return array.sort(() => Math.random() - 0.5);
// }

// const mixedNums = shuffle<number>([1, 2, 3, 4]);
// const mixedWords = shuffle<string>(["apple", "banana", "cherry"]);

/***************** 5 *****************/
// function saveToStorage<T>(key: string, value: T): void {
//   localStorage.setItem(key, JSON.stringify(value));
// }

// saveToStorage<string>("user", "Jacob Peterson");
// saveToStorage<number>("clicks", 8);

// function loadFromStorage<T>(key: string): T | null {
//   const item = localStorage.getItem(key);
//   if (item !== null) {
//     return JSON.parse(item);
//   }
//   return null;
// }

// const user = loadFromStorage<string>("user");
// const clicks = loadFromStorage<number>("clicks");

/***************** 6 *****************/
// function max<T>(array: T[], selector: (item: T) => number): T {
//   return array.reduce((prev, curr) =>
//     selector(curr) > selector(prev) ? curr : prev
//   );
// }

// interface Product {
//   name: string;
//   price: number;
// }

// const products = [
//   { name: "Laptop", price: 1000 },
//   { name: "Phone", price: 800 },
// ];

// const mostExpensive = max<Product>(products, (p) => p.price);
// // → { name: "Laptop", price: 1000 }

// interface User {
//   displayName: string;
//   age: number;
// }

// const users = [
//   { displayName: "Poly", age: 5 },
//   { displayName: "Jacob", age: 20 },
// ];

// const oldestUser = max<User>(users, (u) => u.age);
// // → { displayName: "Jacob", age: 20 }

/***************** 7 *****************/
// function getName<T extends { name: string }>(data: T) {
//   return data.name;
// }

// getName({ name: 'Anna', age: 35 });
// getName({ name: "John", id: 5 });
// getName({ username: "John" }); // error

// function getLength<T extends { length: number }>(data: T) {
//   return data.length;
// }

// getLength("Hello");
// getLength(["Hello"]);
// getLength(5); // error
