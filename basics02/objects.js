const JsUser = {
    name : "Aksha",
    "fullName" : "Aksha Khan",
    age : 18,
    email : "aksha@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["monday", "saturday"]
}
console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser.fullname); //undefined
console.log(JsUser["fullName"]);
console.log(JsUser);

//Interview Question

// take a symbol, add in objects key and print it.

const mySym = Symbol("key1");
const jsSym = {
    [mySym] : "myKey1"
    //[symbol("key1")] : "myKey1"
}

console.log(typeof mySym); //symbol
