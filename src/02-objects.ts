/**
 * - Типізація об'єктів
 * - Використання interface
 * - Опціональні (?) та readonly поля
 */

interface User {
  username: string;
  readonly email: string;
  isOnline: boolean;
  age?: number;
}

const jacob: User = {
  username: "Jacob",
  email: "j.mercer@mail.com",
  isOnline: false,
  age: 30,
};

const poly: User = {
  username: "Poly",
  email: "p.makko@mail.com",
  isOnline: true,
};

export const ann: User = {
  username: 'Ann',
  email: 'test@ukr.net',
  isOnline: true,
  age: 45
}

ann.username = 'Anna';

console.log(jacob, poly, ann)