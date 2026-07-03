//!  DESTRUCTURING

//  let arr=["Raj","Tarun",'Umma',"Yash"]

//  let [n1,n2,n3,n4,n5]=arr
//  console.log(n1)
//  console.log(n2)
//  console.log(n3)
//  console.log(n4)


//* skip element
//  let [,,third]=arr   //used to skip the elements and assigning the desired one
//  console.log(third)

// ! destructuring  with rest parameter
// let [a,...rest]=arr
// console.log(a)
// console.log(rest)

// ! Object destructuring

// let obj = {
//      username:"Rajesh",
//      age:22,
//      address:{
//           city:"CTC",
//           pin:"752054"
//      }
// }
// let {username,age,address:{city,pin}}=obj
// console.log(username)
// console.log(age)
// // console.log(address)
// console.log(city)
// console.log(pin)

// ! Example 1

// let data={
//      user:"Rajesh",
//      friends:[
//           {
//                fname:"mala",
//                age:23,
//           },
//           {
//                usname:"Raj",
//                age:23
//           }
//      ]
     
// }
// let {user,friends:[{fname,age},{usname,age}]}=data
// console.log(fname)

// ! Example 2
let student={
     stname:"Rajesh",
     stage:22,
     marks:[10,20,30,40,50,60,70,80],
     address:{
          city:"BBSR",
          pincode:456894,
     },
     friends:[
          {
               friendname:"Rahul",
               age:25
          },
          {
               friendname:"Tushar",
               age:23,
          }
     ]
}
// let {stname,stage,marks:[,,,,x5,...res],address:{city,pincode},friends:[{friend1n,age1},{friend2n,age2}]}=student
let {friends:[{friendname:f1,age:a1},{friendname:f2,age:a2}]}
console.log(f1)
console.log(a1)
console.log(f2)
console.log(a2)