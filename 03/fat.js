

function fat(num){
    if(num == 1){
        return 1
    }else{
        return num * fat(--num)
    }
}

console.log(fat(4))