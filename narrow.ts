function detectType(val:number | string){
   if(typeof val==='string'){
       return val.toLowerCase()
   }
   return val+3;
}


function provideId(id:string | null){
   if(!id){
     console.log('Please provide ID')
     return
   }
   return id.toLowerCase();
}


//here all thre check for null , string[] , string is done , but what if string is empty is not covered
function printAll(strgs:string | string[] | null){
    if(strgs){
        if(typeof strgs==='object'){
           for(const s of strgs){
              console.log(s)
           }
        }
        else if(typeof strgs==='string'){
            console.log(strgs)
        }
    }
}

//instanceOf
//kind of similar to typeof but it is where new keyword is present or can be used
function logValue(x:Date | string){
  if(x instanceof Date){
    console.log(x.toUTCString())
  }
  else{
    console.log(x.toUpperCase())
  }
}


//Type Predicates
type Fish={swim:()=>void};
type Bird={fly:()=>void}

/*means if swim() is present then return pet as Fish
this return type is given boc without this , function will return boolean value then where this
function is used will not able to decide */
function isFish(pet:Fish | Bird):pet is Fish{
   return (pet as Fish).swim !== undefined
} 

function getFood(pet:Fish | Bird){
   if(isFish(pet)){
    pet  //Fish
    return 'Fish food'
   }
   else{
    pet //now this will give Bird just bcoz of the return value , otherwise it will be confused
    return 'Bird food'
   }
}


//Discrimnated Union
interface Circle{
  kind:'circle',
  radius:number
}

interface Square{
  kind:'square',
  side:number
}

interface Rectangle{
  kind:'rectangle',
  length:number,
  width:number
}

type Shape = Circle | Square | Rectangle

function getTrueShape(shape:Shape){
   if(shape.kind='circle'){
     return Math.PI * shape.radius**2
   }
   return shape.side * shape.side
}



//Exhaustive Checking
function getArea(shape:Shape){
  switch(shape.kind){
    case "circle" :
     return Math.PI * shape.radius**2

    case "square":
      return shape.side * shape.side

    case "rectangle":
      return shape.length*shape.width  
      
     default :
      const defaultForShape : never =shape
      return defaultForShape
  }
}


export{}