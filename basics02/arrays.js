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

 //

 const marvel_heros = ["thor", "Ironman", "spiderman"];
 const dc_heros = ["superman", "flash", "batman"];


 marvel_heros.push(dc_heros);
 console.log(marvel_heros);
  //[ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
  
 console.log(marvel_heros[3][1]); //flash

 const allHeros = marvel_heros.concat(dc_heros);
 console.log(allHeros);
//  [
//   'thor',
//   'Ironman',
//   'spiderman',
//   [ 'superman', 'flash', 'batman' ],
//   'superman',
//   'flash',
//   'batman'
// ]

 const all_new_heros = [...marvel_heros, ...dc_heros];
 console.log(all_new_heros);
//  [
//   'thor',
//   'Ironman',
//   'spiderman',
//   [ 'superman', 'flash', 'batman' ],
//   'superman',
//   'flash',
//   'batman'
// ]

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const real_another_array = another_array.flat(Infinity);

// console.log(real_another_array);

console.log(Array.isArray("Aksha")); //false
console.log(Array.from("Aksha")); //[ 'A', 'k', 's', 'h', 'a' ]
console.log(Array.from({name:"Aksha"})); //[]

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));
//[ 100, 200, 300 ]