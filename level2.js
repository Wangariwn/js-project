//loop
sum = 0;
numbers = [1,2,3,4,5,6,7,8,9,10];
for (let i = 0; i < numbers.length; i++){
    sum+=numbers[i];
}
console.log(sum);


const fruits = ["apple","banana","cherry","date","elderberry"];
for (let i=0; i<fruits.length; i++){
    console.log(fruits[i]);
}

//change second fruit to "mango"

fruits[1] ="mango";
console.log(fruits);