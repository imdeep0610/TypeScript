//Abstract class basically says , I'm not goona implement it , but someone do this implementation
//they can have normal method also
abstract class TakePhoto{
  constructor(
    public cameraMode:string,
    public filter:string
  ){}
  abstract getSepia():void
  getReelTime():number{
    return 1
  }
}

//Basically abstract class help class who is implementing it to structure their code 

//we cannot cretae object of abstract class , it's the responsibility of class which is inheriting it
//const ds=new TakePhoto("test","Test")

class Instagram extends TakePhoto{
  constructor(
    public cameraMode:string,
    public filter:string,
    public burst:number
  ){
    //we need to use super and pass the inherting properties in it
    super(cameraMode,filter)
  }
  getSepia(): void {
      console.log('Sepia')
  }
}

const ds=new Instagram("test",'Test');