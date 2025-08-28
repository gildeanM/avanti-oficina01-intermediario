

function calc(n1,n2,oper){
    switch(oper){
        case ('+'):
            return n1+n2
        case '-':
            return n1-n2
        case '/':
            return n1/n2
        case '*':
            return n1*n2
    }
}

console.log(calc(5,5,'+'))
console.log(calc(5,5,'-'))
console.log(calc(5,5,'/'))
console.log(calc(5,5,'*'))




