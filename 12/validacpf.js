


let cpf = "097.806.743-65"

function validacpf(cpf){
    return (cpf.match(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/) ? "É válido" : "Não é válido")
}

console.log(validacpf(cpf))