// JavaScript Built-in Functions

window.alert('Have a great learning ahead!');

window.confirm("Do you want to give this video a Like?");

window.scrollTo(0, 300);

//  Function Declarations or Definitions

function printMe() {
  console.log('printing...');
}

printMe();

const printMe = function() {
  console.log('printing...');
}

printMe();


function printThis(param) {
  console.log(`printing.... ${param}`);
}

printThis('JS Function Course');


const printThis = function(param) {
  console.log(`printing...${param}`);
}

printThis('JS Function Course');

//  Returning from a function

function sum(a, b) {
  return a + b;
}

function sum(a, b) {
  const ret = a + b;
  return ret;
}

console.log(sum(2,4));

function calc(a, b) {
  return (2 * (a + b));
}
calc(2,3); // 10
calc(2); // NaN


function calc(a, b=0) {
  return (2 * (a + b));
}
calc(2); // 4


function collectThings(x, ...y) {
  console.log(x);
  console.log(y);
}
collectThings(1,2,3,4,5,6,7,8,9);

//  Arrow functions(fat arrow)

const add = (x, y) => x+y; 
add(10,5);

function add(x,y) {
  return x + y;
}
const add = function(x,y) {
  return x + y;
}

const add = (x,y) => x + y;

const printAdd = (x, y) => {
  const ret = x + y;
  return ret;
}


//  Nested Function
function outerFunction(){
  console.log("I am an Outer Function");
  function innerFunction(){
    console.log("I am an Inner Function");
  }
  innerFunction();
};
outerFunction();

// Function Scope

// Rule a
function doSomething() {

  let x = 10;
  const Y = 20;
  var z = 30;

  console.log(x, Y, z);  
}
doSomething(); // 10 20 30

console.log(x); 
console.log(Y); 
console.log(z); 

// Rule b
var x = 10;
let y = 20;
const Z = 30;

function doSomething() {
  console.log(x, y, Z);
}
doSomething(); // 10 20 30


function firstLevelFunction() {
  let outerVar = "Outer";
  function secondLevelFunction() {
    return `Inner ${outerVar}`;
  };
  return secondLevelFunction();
}
firstLevelFunction(); 

// Callback

function foo(bar) {
 
  if(itsNight) {
    bar();
  }

  if(isDrinksOverCheckOnline) {
    bar();
  }
}


foo(function() {
  console.log('bar');
})

const barFunc = function() {
  console.log('bar');
}
foo(barFunc);

//Higher-Order Function(HOF)

function getCapture(camera) {
  
  camera();
}

getCapture(function(){
  console.log('Canon');
});


function returnFunc() {
  return function() {
    console.log('Hi');
  }
}


const fn = returnFunc();

fn(); 


returnFunc()(); 

// Pure Function

function sayGreeting(name) {
  return `Hello ${name}`;
}


let greeting = "Hello";

function sayGreeting(name) {
  return `${greeting} ${name}`;
}

// IIFE(Immediately Invoked Function Expressions)


(function () {
  alert("I am an Anonymous function");
})();

(() => {
  alert('This is arrow but anonymous');
})();


(function () {
  console.log("I am an IIFE");
})();

// 11. Function Execution Stack - Callstack


function f1() {
}
function f2() {
}
function f3() {
}

f1();
f2();
f3();

// Case 2: Define three dependent functions and execute them
function f1() {
  
}
function f2() {
  
  f1();
}
function f3() {
  
  f2();
}

f3();

// Recursion

function foo() {
  console.log('I am going to die!');
  foo();
}

const foo = function buz() {
  foo();
  
}


function recurse() {
  if(base_condition) {
    
    return;
  }
  recurse();
}

function fetchWater(count) {
  if(count === 0) {
    console.log('No more attempts left!');
    return;
  }
  console.log('Fetching...');
  fetchWater(count-1);
}

fetchWater(5);