//arr.map()--> it is just like the for loop in array which iterate over each element of the array amd perfrom
//some work then returna a new array:
//it return the all ans for each element
//it is a higher order function:
let num = [2,5,10,25,20];
let newArray=num.map((e)=>{
    return e*2;  //[ 4, 10, 20, 50, 40 ]
})
console.log(newArray)
// agar hum isme bhi element main condition lgate hai to ye true false main ans denga sbke liye not specific for one:
num = [2,5,10,25,20];
newArray=num.map((e)=>{
    return e%2==0; 
})
console.log(newArray) // [ true, false, true, false, true ]

//why we use arrow function here--> kyunki agar hmara one line function hai to fr agar hum {} and return keyword ko hta dete hai to bhi work kr skta h jisse extra line of code use ni hota hai:
num = [2,5,10,25,20];
newArray=num.map((e)=> e%2==0);
console.log(newArray) // [ true, false, true, false, true ]

//arr.filter()-->it work just like map function but it do not iterate over all the element of array but filter the element:
//some work then returna a new array:
num = [2,5,10,25,20];
let newFilter=num.filter((e)=>{
    return e%2==0; 
})
console.log(newFilter) // [ 2, 10, 20 ]

//differnce between higher order function and callback functions:

//(a)-->callback function:
//A callback function is simply a function that is passed as an argument to another function, and it is executed later (or "called back") inside that function.
//It’s usually used when you want to run some code after a task is completed.

//(b)-->Higher order function:
// A higher-order function is a function that does at least one of the following:
// Takes another function as an argument (like map, filter, forEach in JS).
// Returns a function as its result.
// This makes it "higher-order" because it operates on functions (functions working with functions).