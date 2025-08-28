



function fibonacci(num){
    if(num <= 1){
        return num
    }

    return fibonacci(num-1) + fibonacci(num-2)

}

let num = 3

for(let i = 0; i < num; i++){
    console.log(fibonacci(i))
}


// const fibonacci = (n) => { 
//     let arr  = [n]
//     arr[0] = 0
//     arr[1] = 1
    
//     let i = 2

//     while(i < n){
        
//         arr[i] = arr[i-1] + arr[i-2]
//         i++
//     }

//     return arr
// }

// console.log(fibonacci(10))




