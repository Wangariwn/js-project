let num1 = 2
console.log(num1);

let num2 = 3
console.log (num2);
 
function product(num1,num2) {
return num1*num2
}
console.log(product(num1,num2))

//odd number

const oddNumber = (num) => {
    let oddNumber = [3];
    if (num % 2 !== 0){
        return true;

    }else{
        return false;
    }
}
console.log (oddNumber(3));