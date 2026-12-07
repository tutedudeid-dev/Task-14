// // Question - 01
let num = 10;
let sum = 0;
for(let i = 0 ; i<=num ; i++){
    sum +=i;
}
console.log("Sum of first "+num+" natural numbers is "+sum);

// // Question - 02
let num1 = 2;
let tn = 15;
console.log("Table of 2 :");
for(let i =1 ; i<=tn ; i++){
    console.log(i*num1);
}


// // Question - 03

let num2 = 1234;
let isprime = true;

if(num2<=1){
    return (isprime = false)
}else{
    for(let i = 2;i<num2;i++){
        if(num2%i === 0){
            isprime=false;
            break;
        }
    }
}

if(isprime === true){
    console.log(num2+" is the prime number");
}else{
    console.log(num2+" is not the prime number");
    
}

// // Question - 04
let num3 = 12;
console.log("Factor of "+num3+" are :");

for(let i = 0;i<=num3;i++){
    if(num3%i == 0){
        console.log(i);
    }
}


// // Question - 05
let num6 = 123
let sum5 = 0;
while(num6 !== 0){
    let digit = num6 % 10;
    sum5 += digit;
    num6= Math.floor(num6/10);
}
console.log(sum5+" is the sum of all digits");



// Question - 06

let num7 = 153;
let orinalnum = num7;
let sum7 = 0;
while(num7 != 0){
    let digit1 = num7 % 10;
    digit1 = Math.pow(digit1,3)
    sum7 += digit1;
    num7 = Math.floor(num7/10);
}

if(sum7 == orinalnum){
    console.log(orinalnum+" is armstrong number");
}else{
    console.log(orinalnum+" is not the armstrong number");
}

