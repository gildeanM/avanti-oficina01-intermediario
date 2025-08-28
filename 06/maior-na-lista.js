

const arr = [1,2,3,4]



const maior = arr.reduce((maior, num)=>{
    return (num > maior) ? num : maior
},0)

console.log(maior)





