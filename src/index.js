import createItem from "./services/item.js";
import * as cartService from "./services/cart.js"

const myCart = [];

console.log("Welcome to the your Shopee Cart!\n");

const item1 = await createItem("HotWheels Ferrari", 20.99, 2);
const item2 = await createItem("HotWheels Porshe", 39.99, 3);

//adiciona item ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.displayCart(myCart);

//deleta item do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);

//console.log("\nValue total the Cart is: ");
await cartService.calculateTotal(myCart);


