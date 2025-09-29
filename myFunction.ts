function addNum(num : number):number{
  return num+2;
 // return "Hello"; -> this should give error but it doesn't bcoz we haven't defined any return type
 //now number is given as return type so if we try to return string it shows error
}
addNum(8)


function getUpper(val:string){
    return val.toUpperCase();
}
getUpper('abch')

function signUpUser(email:string , password:string , isPaid:boolean){
   return `${email} , ${password} , ${isPaid}`
}
signUpUser('deep@gmail.com','deep0610#',true)


var loginUser=function(email:string , password:string , isPaid:boolean=false){
   if(isPaid===void 0){
    isPaid=false;
   }
}

loginUser('deep@gmail.com','deep0610#')


//sometime we face sunc situation also and if we write its return type both situation is not possible
function getValue(val:number){
   if(val>500){
      return true
   }
   return '200 OK'
}

const getHello=(num:string):string=>{
   return 'Game Over'
}

const heros=['Thor','Spiderman','Captain America'];

/*here we dont have to mention return type , TS is smrt enough to understand which type of data
is coming and adjust accordingly , but we can even give return type and parameter type also*/
heros.map((hero)=>{
   return ` Heros are ${hero}`
})

/*this fucntion just console error and return nothing(means it return nothing) , 
so always give void as return type*/
function consoleError(errmsg:string):void{
  console.log(errmsg)
}


/* never represents value which is never observed , this means the function throws an exception
or terminates execution of an program*/
function throwError(errmsg:string):never{
  throw new Error(errmsg)
}

export{}