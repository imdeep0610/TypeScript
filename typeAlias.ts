//here we defined what kind of value is going to come
type User={
    name:string,
    email:string,
    isActive:boolean
}

//here we use data of User type and if add return type as User , we need to return it also
function createUser(user:User):User{
  return {name:'Deep',email:'',isActive:true}
}

createUser({name:"",email:"",isActive:false})


type User1={
    //this readonly makes _id as immutable , we cannot edit this value, it will give error
    readonly _id:string,
    name:string,
    email:string,
    isActive:boolean,

    //this ? makes this property option , even if we didnt pass it , doesn't throw an error
    creditCardDetails?:number
}

let myUser:User1={
    //once we give value to _id , we cannot edit it now
    _id:'234',
    name:'abc',
    email:"h@h.com",
    isActive:true
    //so even we didn't pass creditCardDetails, it will not throw error , but not same in cae of others
}

//this will throw error
//myUser._id='766'
myUser.email='hxhs@js.com'

type cardNumber={
    cardNumber:number
}

type cardDate={
    cardDate:string
}

/*here its only one data in each , but imagine working on large projects , having a data we 
have already created so we can just add that like this and use
By using cardDetails , we can get properties of all three card data
This extending in type Alias*/ 

type cardDetails=cardNumber & cardDate & {
    cvv:number
}


export{}