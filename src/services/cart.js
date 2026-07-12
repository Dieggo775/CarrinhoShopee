//quais ações meu carrinho pode fazer

//adicionar um item
async function addItem(userCart, item) {
    userCart.push(item);
}

// calcular o total do carrinho
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item)=> total + item.subtotal(), 0);
    console.log(`\nValue Total You Cart is: R$ ${result} 🛒`);

    // console.log(userCart.reduce((total, item)=> total + item.subtotal(), 0)); outra maneira de fazer
}

// deletar o carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);
    
    if(index !== -1){
        userCart.splice(index, 1); //splice - corta uma zona do carrinho
    }
}

// remover um item do carrinho
async function removeItem(userCart, index) {

}

//mostrar itens do carrinho
async function displayCart(userCart) {
    console.log("Shopee cart list: ")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}X | Subtotal: R$ ${item.subtotal()}`)
    })
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
};