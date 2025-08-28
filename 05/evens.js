
let arr = [1,2,3,4]

const evens = arr.filter((num) => {
    if(num % 2 == 0){
        return num
    }
})

console.log(evens)