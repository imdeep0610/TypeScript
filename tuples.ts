/*Basicall tuples are useful in maintaining the order in which data is coming  like in API calling
or say some database array where specific order is important*/
let tUser:[string,number,boolean]

tUser=['abc',34,true] 
//tUser=[34,true,''] -> this will give error bcoz data is not in same order as defined above

let rgb:[number,number,number]=[234,23,76];

type User=[number,string];
 let newUser:User=[112,"abc@gmail.com"]

 newUser[1]='def@gmail.com'

 /*this is controversial nature of tuples that we can easily use push method here
 eventhough if we try to do
 newUser[2]='abdg' -> this will give error bcoz tuple has fixed length , but we can push element 
 since under the table its JS , but still its in ques how can we add here*/
newUser.push('34')
export{}