/**
 * - Union
 * - Літеральні типи ( )
 */

let userName: null | string = null;

userName = "Olha";

console.log(userName)

/***************** 1 *****************/
// "pending", "shipped", "delivered", "canceled"

type OrderStatus = "pending" | "shipped" | "delivered" | "canceled";

let status: OrderStatus = "pending";

status = "delivered";

console.log(status)

/***************** 2 *****************/
// delivery: "drone", "courier", "pickup"
// deliveryTime: "morning", "afternoon", "evening"

type Delivery = "drone" | "courier" | "pickup";

type Time = "morning" | "afternoon" | "evening";

interface Order {
  username: string;
  email: string;
  total: number;
  delivery: Delivery;
  deliveryTime: Time;
}

const order: Order = {
  username: "Jacob",
  email: "j.mercer@mail.com",
  total: 120,
  delivery: "courier",
  deliveryTime: "afternoon",
};

console.log(order);
