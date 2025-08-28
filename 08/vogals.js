

let str = "aeiou"

let cont = 0
for(let c of str){
    if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')
        cont++
    if(c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U')
        cont++
}

console.log(cont)