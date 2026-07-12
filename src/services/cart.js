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

// - diminui um item do carrinho
async function removeItemUnitario(userCart, item){

    //1. encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name)

    //2. Caso não encontre o item
    if (indexFound == -1) {
        console.log("item não encontrado\n");
        return;
    }

    //3. item > 1 subtrair um item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    //4. caso item = 1 deletar o item
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
        return;
    }
}

// remover um item do carrinho
async function removeItem(userCart, index) {
    // transforma o indice visual do usuario, para o indice do backend
    const deleteIndex = index - 1;

    //é maior do que zero e se é menor do que o tamanho do carrinho
    if (index > 0 && index <= userCart.length) {
        userCart.splice(deleteIndex, 1);
    }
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
    removeItemUnitario,
    removeItem,
    displayCart
};