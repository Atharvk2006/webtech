const superhero = ["captain","shaktiman","ironman"]
const name = "mogambo"

superhero.push(name)
console.log(`${superhero}`);

console.log(`${superhero[2]}`);
console.log(`${superhero[2][1]}`);

//array concat
const arry1=superhero.concat(name); 
console.log(`${arry1}`)

const arr2=[1,2,3,[4,5,6],7,8] //nested array
console.log(`${arr2}`);

const arr3 = arr2.flat(Infinity)
console.log(`${arr3}`);

const arr4 = arr2.flat(1)
console.log(arr4);

//how the nested array specifies should be flated defalt value is 1,flatens all layer no matter how deep 
//flat does not change original array it returns new array

//data scripting using this method

console.log(Array.isArray(arr2));//check given value is array or not

console.log(Array.from(arr2));//converts an iterable obejects like string,map,set into an array
console.log(Array.from({name : "atharv"}));
console.log(Object.values({}));

let score1 =100;
let score2=200;
let score3=300;
console.log(Array.of(score1,score2,score3))//create a aray from new value, no matters how many