class User{
  email:string
  private name:string
  userId:number
  /*if we want to make city only accessible not editable then add readonly , but if we want no 
  one to access it , then we make it private , by default its public
  For private in JS we can use # also*/
  private readonly city:string='Jaipur'

  //this is not the way we write in production
  constructor(email:string,name:string,userId:number){
     this.email=email,
     this.name=name,
     this.userId=userId
  }
}

//Both User and User2 will give same outcome , but User2 is preferable

class User2{
    readonly city:string='Jaipur'
    constructor (
        public email:string,
        public name:string,
        private userId:number
    ){

    }
}

const deep=new User('deep@gmail.com','Deep',23)
//deep.name -> this is not accessible outside the class it is defined since it is private

export{}