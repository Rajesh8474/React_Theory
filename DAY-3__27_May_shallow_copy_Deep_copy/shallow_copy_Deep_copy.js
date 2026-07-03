let obj={
     username:"Rajesh",
     age:22,
     address:{
          city:"Paradeep",
          pin:752054
     }

}



// let res={...obj}
let res=JSON.parse(JSON.stringify(obj))
res.address.city="AP"
res.username="Rahul"
console.log(obj.address.city)