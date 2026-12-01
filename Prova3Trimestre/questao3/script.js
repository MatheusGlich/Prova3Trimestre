// Uma biblioteca permite um novo empréstimo quando o leitor tem menos de 3 livros emprestados e está com 0 dias de atraso.
// Crie as variáveis livrosEmprestados e diasDeAtraso. Use if e else e o operador && para mostrar 'Empréstimo autorizado' ou 'Empréstimo bloqueado. Teste com 2 livros e 0 dias de atraso, depois mude a quantidade para 3

let livrosEmprestados = 2;
let diasAtraso = 0;

console.log("Teste com 2 livros:");
if (livrosEmprestados < 3 && diasAtraso === 0) {
	console.log("Empréstimo autorizado");
} else {
	console.log("Empréstimo bloqueado");
}

livrosEmprestados = 3;
diasAtraso = 2;

console.log("Teste com 3 livros:");
if (livrosEmprestados < 3 && diasAtraso === 0) {
	console.log("Empréstimo autorizado");
} else {
	console.log("Empréstimo bloqueado");
}
