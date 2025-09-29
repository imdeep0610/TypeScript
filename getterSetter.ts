//Access Modifiers -> PUBLIC , PRIVATE , PROTECTED

class User{

   /*We can use getter and setter for public property also and always create both getter and setter */

    //So if we want to get this property we need getter method or if we want to manipulate we need setter method
    private course_count=1
    protected courseGame:string='Game',
    readonly city:string='Jaipur'
    private deleteToken(){
        console.log('Token deleted')
    }
    constructor (
        public email:string,
        public name:string,
        private userId:number
    ){
    }
    //This is a getter method
    get getAppleEmail():string{
        return `apple ${this.userId}`
    }

    get courseCount():number{
         return this.course_count;
    }

 //we return nothing in setter,so ideally it's return type should be void , but we cannot give any type to it
   //set courseCount(courseNumber):void/number{ -> this will give error, it's just not allowed 
    set courseCount(courseNumber){
       if(courseNumber<=1){
          throw new Error('Course should not be more than 1') 
       }
       this.course_count=courseNumber;
    }
}


/*here we can access all the properties of User clas except those who are PRIVATE,so to solve 
this we use PROTECTED -> this can be accessed in every class whcih extends the User class
Here we access the protected property and even modified it*/
class SubUser extends User{
    isFamily:boolean=true
    getCourseGame(){
        this.courseGame='Pikachu'
    }
}

const deep=new User('deep@gmail.com','Deep',23)
//deep.deleteToken() -> we cannot do this bcoz its a private method , we need getter to aceess it 


export{}