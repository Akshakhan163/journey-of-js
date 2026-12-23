// const tinderUser = new Object()
//OR
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "akshakhan"
tinderUser.isLoggedIn = true

//console.log(tinderUser)

const regularUser = {
    email : "akshakhan@gmail.com",
    fullname : {
        username : {
            firstName : "aksha",
            lastName : "khan"
        }
    }
}
console.log(regularUser.fullname.username.firstName); //aksha

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"c", 4:"d"}

const obj3 = {obj1, obj2}
// const obj4 = Object.assign(obj1, obj2)
//OR
const obj4 = Object.assign({}, obj1, obj2);
console.log(obj3); //{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }
console.log(obj4); //{ '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

const obj5 = {...obj1, ...obj2} 
console.log(obj5); //{ '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

const users = [
    {
        id : 1,
        email : "a@email.com"
    },
     {
        id : 2,
        email : "b@email.com"
    },
     {
        id : 3,
        email : "c@email.com"
    }
]

console.log(users[1].email); //b@email.com

console.log(Object.keys(tinderUser)); //[ 'id', 'name', 'isLoggedIn' ]
console.log(Object.values(tinderUser)); //[ '123abc', 'akshakhan', true ]
console.log(Object.entries(tinderUser)); //[ [ 'id', '123abc' ], [ 'name', 'akshakhan' ], [ 'isLoggedIn', true ] ]
console.log(tinderUser.hasOwnProperty('isLoggedIn')); //true

//de-structure

const course = {
    courseName : "chai aur JS",
    price :"free",
    courseInstructor : "Hitesh sir"
}
//course.courseInstructor

const {courseInstructor} = course
console.log(courseInstructor); //Hitesh sir
//OR
const {courseInstructor : instructor} = course
console.log(instructor); //Hitesh sir

