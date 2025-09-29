//way to declate the variable
let greetings:string="Hello World";

//greeting=6 -> it will give error bcoz we have already defined its type as string

let myNum=6;
//myNum.toLowerCase(); -> this will give error

greetings.toLowerCase();

let number:number=286237;
//this way is way to obivous , so try to declate like myNum , typescript is smart enough to 
//understand its of type Number -> This is Type Inference

let isLoggedIn:boolean=true;


/*any
any is a special type we are assigning, its just simply a marker telling that I don't
want to do any type checking here*/

let hero;
function getHero(){
    return true; //"thor" / 34 -> here ts will take it as any and act little bit as js
}
hero=getHero();

function addTwo(num:number){
   return num+6;
}
addTwo(8)
//addTwo("8") -> this will show error bcoz i have give the type of parameter

export{}
