let arr = [1,2,3,4]
console.log(`My array ${arr}`);
console.log(typeof (arr));

const myArray =new Array(0,1,2);
console.log(`$(myArray[1])`);

//array method
myArray.push(10)
console.log(`$(myArray)`);

myArray.unshift(9)
console.log(`unshift :${myArray}`);//it shifts all element and addded at 1st position

myArray.shift(9)
console.log(`shift :${myArray}`);//removes first element


console.log(`includes  :${myArray.includes(3)}`);

//slice and split
