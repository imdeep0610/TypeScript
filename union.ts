/*Basically UNION avoids usage of ANY , when we are not sure which type of data is coming , then we 
use UNION , a combo of different data types */

let score:number|boolean|string=78
score=67
score="76"

type User2={
    name:string,
    id:number
}
type Admin={
    username:string,
    id:number
}

let deep:User2 | Admin={name:'deep',id:23}
deep={username:'deep0610',id:89}

function getDbId(id:string | number){
   console.log(`DB id id ${id}`);
}
getDbId(3);
getDbId("4");

function getDbId2(id:string | number){
//id.toLowerCase()->this will show erro , bcoz it will method which is valid on both number/string
   if(typeof id==="string"){
        id.toLowerCase();
   }

   else{
    id+2
   }
}

//ARRAY
const data:number[]=[1,2,3,4,5];
const data2:string[]=['abc','def','ghi'];

//this means either it is complete array of number or string , not mixture
const data3:string [] | number[]=[1,2,3,4]
//const data3:string [] | number[]=[1,2,3,4,''] -> mixture will show error
//const data3:string | number[]=[1,2,3,4] -> wrong way of writing

//const data3:any=[1,true,'abc'] -> this will not show any error , but usage of anu in ts is avoided

//in this way we can have a mixture of both
const data4:(string | number)[]=[1,'abc',4,3,'def','ghi',97]


let pi:3.14=3.14; // here we defined as 3.14 only
//pi=2.12 -> show error


//here also we basically restrice seatAllotment value to be between given 3 values
let seatAllotment:"aisle" | "middle" | "window"
seatAllotment='aisle';
//seatAllotment='crew' -> this will show error since seatAllotment value can be one of 3 options



export{}