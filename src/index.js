import createItem from "./services/item.js";
import * as cartService from "./services/cart.js"

const myCart = [];

console.log("Welcome to the your Shopee Cart!\n");

const item1 = await createItem("HotWheels Ferrari",       20.99, 1);
const item2 = await createItem("HotWheels Porshe",        39.99, 3);
const item3 = await createItem("HotWheels Rolls Royce",   59.99, 2);
const item4 = await createItem("HotWheels Camaro",        19.99, 6);
const item5 = await createItem("HotWheels Mercedes",      49.99, 2);
const item6 = await createItem("HotWheels Porshe Cayman", 69.98, 3);

//adiciona item ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);
await cartService.addItem(myCart, item5);
await cartService.addItem(myCart, item6);

await cartService.removeItemUnitario(myCart, 4)

// await cartService.removeItem(myCart, 1)

await cartService.displayCart(myCart);

//deleta item do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);

//console.log("\nValue total the Cart is: ");
await cartService.calculateTotal(myCart);


