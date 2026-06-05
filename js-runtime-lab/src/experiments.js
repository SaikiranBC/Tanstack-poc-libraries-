export const experiments = [

  // =========================
  // HOISTING & SCOPE
  // =========================

  {
    id: 1,
    category: "Hoisting",
    title: "Var Hoisting",
    code: `
console.log(name);
var name = "Intern";
`,
    expected: "undefined",
    explanation:
      "var declarations are hoisted and initialized with undefined."
  },

  {
    id: 2,
    category: "Hoisting",
    title: "Function Hoisting",
    code: `
sayHello();

function sayHello(){
  console.log("Hello");
}
`,
    expected: "Hello",
    explanation:
      "Function declarations are completely hoisted."
  },

  {
    id: 3,
    category: "Hoisting",
    title: "Temporal Dead Zone",
    code: `
console.log(role);

let role = "Developer";
`,
    expected: "ReferenceError",
    explanation:
      "let variables cannot be accessed before initialization."
  },

  {
    id: 4,
    category: "Hoisting",
    title: "Variable Shadowing",
    code: `
let name = "Global";

{
  let name = "Local";
  console.log(name);
}

console.log(name);
`,
    expected: `Local
Global`,
    explanation:
      "The inner variable shadows the outer variable."
  },

  {
    id: 5,
    category: "Hoisting",
    title: "Function Expression Hoisting",
    code: `
sayHi();

var sayHi = function(){
  console.log("Hi");
};
`,
    expected: "TypeError",
    explanation:
      "The variable is hoisted, but the function assignment is not."
  },

  {
    id: 6,
    category: "Hoisting",
    title: "Const Temporal Dead Zone",
    code: `
console.log(level);

const level = "Senior";
`,
    expected: "ReferenceError",
    explanation:
      "const is also in the temporal dead zone before initialization."
  },

  {
    id: 7,
    category: "Hoisting",
    title: "Var Let Const Difference",
    code: `
console.log(name);
var name = "Intern";

try {
  console.log(role);
} catch(error) {
  console.log(error.name);
}

let role = "Developer";

try {
  console.log(grade);
} catch(error) {
  console.log(error.name);
}

const grade = "A";
`,
    expected: `undefined
ReferenceError
ReferenceError`,
    explanation:
      "var is hoisted as undefined, while let and const cannot be accessed before initialization."
  },

  // =========================
  // CLOSURES
  // =========================

  {
    id: 8,
    category: "Closures",
    title: "Counter Factory",
    code: `
function createCounter(){

  let count = 0;

  return {

    increment(){
      count++;
    },
    getValue(){
      return count;
    }

  };
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(counter.getValue());
`,
    expected: "2",
    explanation:
      "Closure preserves count between calls."
  },

  {
    id: 9,
    category: "Closures",
    title: "Multiplier Generator",
    code: `
function createMultiplier(x){

  return function(y){
    return x * y;
  };

}

const multiplyBy5 = createMultiplier(5);

console.log(multiplyBy5(10));
`,
    expected: "50",
    explanation:
      "Returned function remembers x."
  },

  {
    id: 10,
    category: "Closures",
    title: "Loop Closure Problem",
    code: `
for(var i=0;i<3;i++){

  setTimeout(()=>{
    console.log(i);
  },0);

}
`,
    expected: `3
3
3`,
    explanation:
      "var creates one shared binding."
  },

  {
    id: 11,
    category: "Closures",
    title: "Loop Fix Using let",
    code: `
for(let i=0;i<3;i++){

  setTimeout(()=>{
    console.log(i);
  },0);

}
`,
    expected: `0
1
2`,
    explanation:
      "let creates a new binding per iteration."
  },

  {
    id: 12,
    category: "Closures",
    title: "Loop Fix Using IIFE",
    code: `
for(var i=0;i<3;i++){

  (function(value){

    setTimeout(()=>{
      console.log(value);
    },0);

  })(i);

}
`,
    expected: `0
1
2`,
    explanation:
      "IIFE captures each value separately."
  },

  // =========================
  // PROMISES & ASYNC/AWAIT
  // =========================

  {
    id: 13,
    category: "Promises",
    title: "Promise Resolve",
    code: `
Promise.resolve("Success")
.then(result=>{
  console.log(result);
});
`,
    expected: "Success",
    explanation:
      "Resolved promise executes in microtask queue."
  },

  {
    id: 14,
    category: "Promises",
    title: "Promise Rejection",
    code: `
Promise.reject("Failed")
.catch(error=>{
  console.log(error);
});
`,
    expected: "Failed",
    explanation:
      "catch handles rejected promises."
  },

  {
    id: 15,
    category: "Promises",
    title: "Promise Finally",
    code: `
Promise.resolve("Success")

.then(result=>{
  console.log(result);
})

.finally(()=>{
  console.log("Finished");
});
`,
    expected: `Success
Finished`,
    explanation:
      "finally executes regardless of promise outcome."
  },

  {
    id: 16,
    category: "Promises",
    title: "Promise.all Success",
    code: `
Promise.all([

  Promise.resolve("A"),
  Promise.resolve("B")

])

.then(result=>{
  console.log(result.join(", "));
});
`,
    expected: "A, B",
    explanation:
      "Promise.all waits for all promises."
  },

  {
    id: 17,
    category: "Promises",
    title: "Promise.all Rejection",
    code: `
Promise.all([

  Promise.resolve("A"),

  Promise.reject("Failed")

])

.catch(error=>{
  console.log(error);
});
`,
    expected: "Failed",
    explanation:
      "One rejection rejects the entire Promise.all."
  },

  {
    id: 18,
    category: "Promises",
    title: "Async Await",
    code: `
async function test(){

  const data =
    await Promise.resolve("Done");

  console.log(data);
}

test();
`,
    expected: "Done",
    explanation:
      "await pauses execution until resolution."
  },

  {
    id: 19,
    category: "Promises",
    title: "Simulated API Request",
    code: `
function fetchUser(){

  return new Promise(resolve=>{

    setTimeout(()=>{

      resolve({
        id:1,
        name:"Arun"
      });

    },1000);

  });

}

fetchUser()

.then(user=>{
  console.log(JSON.stringify(user));
});
`,
    expected: '{"id":1,"name":"Arun"}',
    explanation:
      "Simulates an API request using a delayed promise."
  },

  {
    id: 20,
    category: "Promises",
    title: "Promise Creation",
    code: `
const promise = new Promise(resolve=>{

  resolve("Promise Created");

});

promise.then(result=>{
  console.log(result);
});
`,
    expected: "Promise Created",
    explanation:
      "A promise is created using the Promise constructor and resolved manually."
  },

  {
    id: 21,
    category: "Promises",
    title: "Promise Chain To Async Await",
    code: `
function fetchMessage(){

  return Promise.resolve("Data Loaded");

}

fetchMessage()
.then(message=>{
  console.log(message);
});

async function loadMessage(){

  const message =
    await fetchMessage();

  console.log(message);
}

loadMessage();
`,
    expected: `Data Loaded
Data Loaded`,
    explanation:
      "The same promise result can be handled with a .then chain or with async/await."
  },

  {
    id: 22,
    category: "Promises",
    title: "Async Await Try Catch",
    code: `
async function loadUser(){

  try {

    const user =
      await Promise.reject("User not found");

    console.log(user);

  } catch(error) {

    console.log(error);

  }

}

loadUser();
`,
    expected: "User not found",
    explanation:
      "try/catch handles rejected promises when using async/await."
  },

  // =========================
  // EVENT LOOP
  // =========================

  {
    id: 23,
    category: "Event Loop",
    title: "Execution Order",
    code: `
console.log("A");

setTimeout(()=>{
  console.log("B");
},0);

Promise.resolve().then(()=>{
  console.log("C");
});

console.log("D");
`,
    expected: `A
D
C
B`,
    explanation:
      "Shows the output order when sync code, promises, and timers run together."
  },

  {
    id: 24,
    category: "Event Loop",
    title: "Microtask Priority",
    code: `
console.log("Start");

Promise.resolve().then(()=>{
  console.log("Microtask");
});

console.log("End");
`,
    expected: `Start
End
Microtask`,
    explanation:
      "Microtasks run after synchronous code completes."
  },

  {
    id: 25,
    category: "Event Loop",
    title: "Multiple Timers",
    code: `
setTimeout(()=>{
  console.log("First");
},0);

setTimeout(()=>{
  console.log("Second");
},0);
`,
    expected: `First
Second`,
    explanation:
      "Tasks are processed in FIFO order."
  },

  {
    id: 26,
    category: "Event Loop",
    title: "Nested Microtask",
    code: `
console.log("One");

setTimeout(()=>{
  console.log("Timeout");

  Promise.resolve().then(()=>{
    console.log("Nested Promise");
  });

},0);

Promise.resolve().then(()=>{
  console.log("Promise");
});

console.log("Two");
`,
    expected: `One
Two
Promise
Timeout
Nested Promise`,
    explanation:
      "A microtask scheduled inside a task runs after that task finishes."
  }

];