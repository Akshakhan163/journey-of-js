function loginUserMessage(username) {
    if(!username) {
        console.log("enter username");
    }
    return `${username}, just logged in`
}
console.log(loginUserMessage()); 
/* output - enter username
undefined, just logged in
*/
console.log(loginUserMessage(""));
/* output - enter username
, just logged in
 */
console.log(loginUserMessage("user")); //user, just logged in