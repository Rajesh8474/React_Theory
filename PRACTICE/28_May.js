function greetings(){
     console.log("HII")
}

export function pow(x,y){
     console.log(x**y)
}

export default greetings()

export function isgreaterthan(x,y){
     if(x>y){
          console.log(`${x} is Greater than ${y}`)
     }
     else{
          console.log(`${x} is Less than ${y}`)
     }
}