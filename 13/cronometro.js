

async function ligar(){
    let cont = 0
  setInterval(()=>{
    console.log(++cont)
  }, 1000)
}

ligar()