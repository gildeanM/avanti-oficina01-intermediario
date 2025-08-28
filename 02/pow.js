

const pow = (num, exp) => { 
    let res = num
    while(--exp){
        res *= num
    }
    return res
}

console.log(pow(2,3))