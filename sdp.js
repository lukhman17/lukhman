console.log("Hello world")
let i=10
console.log(i)
function check_even(a){
    if(a % 2 ==0){
        console.log("The number i even")
    }else{
        console.log("The number is odd")
    }
}
check_even(i);

let n=4;
function fact(n){
    if(n<=1){
        return 1;
    }else{
        return n*fact(n-1);
    }
    
}
console.log("factorial is :",fact(n));

//example of for loop
for (let i=1;i<+5;i++){
    console.log("Looped number:",i);
}

//adding two numbers
let a=10;
let b=5;
let operation=a+b;
switch (operation) {
    case '+':
        console.log("The sum is :",a+b);
        break;
    case '-':
        console.log("The difference is :",a-b);
        break;
    case '/':
        console.log("the result is:",a/b);
        break;
    default:
        break;
}

