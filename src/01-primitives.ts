/**
 * - Прості типи: any, number, string, boolean, null, undefined
 * - Виведення типів (type inference)
 */

let a = "hello";

a = "hi";

let b = 5;

b = 10;

let c = true;

c = false;

let d: null = null;

let e: undefined = undefined;

console.log(a, b, c, d, e);

let f: boolean;

f = false;

console.log(f)