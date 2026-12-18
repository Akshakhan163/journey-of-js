const myArr = [0, 1, 2, 3, 4, 5]
const myHeros = ["spiderman", "El", "Ironman"]
const myarr2 = new Array(1, 2, 3, 4);
console.log(myarr2[0]);

//Array methods
 myArr.push(6);

 myArr.unshift(9); // add 9 in myArr
 myArr.shift() //remove 9 from myArr

 console.log(myArr.includes(9));
 console.log(myArr.indexOf(9));

 const newArr = myArr.join()
 console.log(myArr);
 console.log(typeof newArr);

 //slice and splice

 console.log("a", myHeros); //a [ 'spiderman', 'El', 'Ironman' ]

 const myn1 = myHeros.slice(1, 3);

 console.log(myn1); //[ 'El', 'Ironman' ]

 const myn2 = ("b", myHeros);

 const myn3 = myHeros.splice(1, 3);
 console.log("c", myn3); //c [ 'El', 'Ironman' ]

 console.log(myn2); //[ 'spiderman' ]