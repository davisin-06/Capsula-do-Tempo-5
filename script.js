const cadeado = document.querySelector('img')
const hoje = new Date().getDate();

cadeado.addEventListener("click", function() {
    VerificarDia();
});

function VerificarDia() {
    debugger
    if (hoje == 3) {
        alert("SENHA: k9#mP$2vL!8xQ&5z  ");
        
        alert("PARABÉNS")
    } else{

        alert("ainda não deu o tempo de abrir a capsula.")
    }
}
