//! Named import 
import {mul,div} from "./B.js"
import {pow} from "./C.js" 
import * as all from "./D.js" 

// ! Default import
import met from "./B.js"


mul(5,2)
div(15,3)
pow(2,3)
all.sum(1,2,3)
met()  //* This is default function

function add(x,y){
     console.log(10,20);
}