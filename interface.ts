//Interface tells us about the methods , fields compulsary when ur creating a user , but doesn't defined it
interface User{
    readonly dbId:number
   email:string,
   userId:number,
   googleId?:string,
   //strtTrail:()=>string OR
   strtTrail():string, 
   getCoupon(couponName:string,value:number):number
}

/*lets assume above interface , we have imported it frm somewhere , but wants t add one property
we can do this in INTERFACE but not in TYPE
This is called re-opening of interface or say we can add properties in interface but not in 
type*/
interface User{
    githubToke:number
}

/*We can inherit interface using extends keywords*/
interface Admin extends User{
    role:'admin'|'ta'|'learner'
}

//const deep:User={
//here we can use Admin and since it extends User , we can get both property in Admin only
  const deep:Admin={
    email:'deep',
    userId:224,
    dbId:34,
    strtTrail:()=>{
        return "abc"
    },
    getCoupon:(name:"deep",value:23)=>{
        return value
    },
    githubToke:456,
    role:'admin'
}

deep.email="deep0610"


export{}