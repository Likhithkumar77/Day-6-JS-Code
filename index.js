// Create examples for all function types.

//Function Declaration :
//Find Prime Number
function isPrime(num) {
  if (num < 2) 
    return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) 
        return false;
  }
  return true;
}
console.log(isPrime(17));


//Function Epression 
// 1)Named function Expression 
let factorial = function fact(n){
    if(n === 0) 
        return 1
    return n * fact(n-1)
}
console.log(factorial(5))


// 2)Anonymous Function
//
let multiply = function(a,b){
    return a*b
}
let result = multiply(5,6)
console.log("result:",result)

//
let checkEvenOdd = function(num){
    if(num % 2 === 0)
        return "Even"
    else
        return "Odd"
}
console.log(checkEvenOdd(10))
console.log(checkEvenOdd(9))


// 3)Arrow function
//
let add = (a,b) => {
    return a+b
}
console.log(add(5,10))

//
let num = [1,2,3,4]
let doubles = num.map(n => n*2)
console.log(doubles)