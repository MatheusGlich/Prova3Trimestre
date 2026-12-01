// Uma papelaria vende cadernos por R$ 12,00. Um cliente comprou 5 unidades e recebeu R$ 8,00 de deconto. Crie variáveis para o preço unitário, quantidade e o desconto. Mostre o subtotal e o valor final

let precoUnitario = 12;
let quantidade = 5;
let desconto = 8;

let subtotal = precoUnitario * quantidade;
let valorFinal = subtotal - desconto;

console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);
