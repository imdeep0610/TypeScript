//here we use data of User type and if add return type as User , we need to return it also
function createUser(user) {
    return { name: 'Deep', email: '', isActive: true };
}
createUser({ name: "", email: "", isActive: false });
var myUser = {
    //once we give value to _id , we cannot edit it now
    _id: '234',
    name: 'abc',
    email: "h@h.com",
    isActive: true
    //so even we didn't pass creditCardDetails, it will not throw error , but not same in cae of others
};
//this will throw error
//myUser._id='766'
myUser.email = 'hxhs@js.com';
