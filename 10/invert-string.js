

let str = "O rato roeu a roupa do rei de roma"

let strinverted = str.split('').reverse().join('')

function strinvert(str){

    let strinverted = ""
    let len = str.length

    while(len--){
        strinverted += str[len]
    }

    return strinverted
}

console.log(strinverted)

