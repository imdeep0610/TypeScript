const User={
    name:'Deepshikha Singh',
    email:"deep0610@gmail.com",
    isActive:true
}

function createUser({name:string , isPaid:boolean}){

}

let newUser={
    name:"hitesh",
    isPaid:true,
    email:'deep@gmail.com',
}
//this will give us error bcoz email is not defined in function definition
createUser({name:"hitesh",isPaid:true,email:'deep@gmail.com'});

/*but if we pass object like this , we can pass as many data as we want irrespective 
of function definiton , this is a bad behaviour of object*/
createUser(newUser) 



//()-> parameters , :{} -> return type , {}->definition
function createCourse():{name:string,price:number}{
    return {name:"react.js",price:399}
}


export{}