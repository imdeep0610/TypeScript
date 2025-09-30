const score:Array<number>=[];
const names:Array<string>=[];

function identityOne(val:boolean | number):boolean | number{ 
     return val;
} 

function identityTwo(val:any):any{ 
     return val;
}

/*here we can use any type of data but once we enter the type of data , it is fixed and 
automatically assigned as return type also*/
function identityThree<Type>(val:Type):Type{
  return val
}

//this is just shortcut of Type
function identityFour<T>(val:T):T{
    return val;
}

interface Bottle{
   brand:string,
   type:number
}

// function idenetityFive<Bottle>(val:<Botttle>):Bottle{
//  return {
//      brand:'ANB',
//      type:34
//  }
// }


//here we take input as an array
function getSearchProducts<T>(products:T[]):T{
  /* return 3 -> show error bcoz , once we defined type of T it's fixed , so in input 
  if we take T as array then return type should also be array if we use T there, for other things
  like number or string , we need to write number/string in place of T in return type */
  const myIndex=3
  return products[myIndex];
}


//Arrow Function in generic
//sometime we get <T,> -> this only shows that this is generic not normal react or js code
const getMoreSearchProducts=<T>(products:T[]):T=>{
                        //=(products:number[]):number
  const myIndex=4;
  return products[myIndex]
}

interface Database{
  connection:string,
  username:string,
  password:string
}

function anotherFunction<T,U>(valOne:T,valTwo:U):object{
  /*function anotherFunction<T,U extends number>(valOne:T,valTwo:U):object{
  here we defined both T and U as number, so its decided here ,this also end the actual meaning 
  of generic
  But this case also has real scenario use*/

  /* function anotherFunction<T,U extends Database>(valOne:T,valTwo:U):object{
  here T and U could be anything but type of Database
  */
  return{
    valOne,
    valTwo
  }
}

//here both paramater types is adjusted according to given value
anotherFunction(3,"5")
//anotherFunction(3,{})


interface Quiz{
  name:string,
  type:string
}
interface Course{
  name:string,
  author:string,
  subject:string
}

class Sellable<T>{
   public cart:T[]=[]

   addtoCart(product:T){
     this.cart.push(product)
   }
}

export{}
