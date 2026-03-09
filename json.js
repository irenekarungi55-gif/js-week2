////JSON in JavaScript (Simple Explanation)
// JSON (JavaScript Object Notation) is a lightweight format used to store and exchange data.

// It looks like a JavaScript object, but it’s actually a string format.

// 1️⃣ JSON Example
 {
  "name": "John",
  "age": 25,
  "isStudent": false
}
// Important rules:

// Keys must be in double quotes

// Strings must use double quotes

// No functions allowed

// No trailing commas

// 2️⃣ Convert JavaScript Object → JSON
// Use
 JSON.stringify():
const user = {
  name: "John",
  age: 25,
  isStudent: false
};

const jsonString = JSON.stringify(user);
console.log(jsonString);

//Output:
{"name":"John","age":25,"isStudent":false}
//3️⃣ Convert JSON → JavaScript Object
//Use JSON.parse():

const jsonString = '{"name":"John","age":25,"isStudent":false}';
const user = JSON.parse(jsonString);
console.log(user.name);  // John

//4️⃣ JSON with Arrays
const students = [
  { name: "Alice", age: 20 },
  { name: "Bob", age: 22 }
];
const jsonData = JSON.stringify(students);
console.log(jsonData);

//5️⃣ Why JSON is Used?
// Sending data to/from server (APIs)
// Storing data (localStorage)
// Configuration files
// Data exchange between systems

// 6️⃣ JSON vs JavaScript Object
// JSON	JavaScript Object
// Always a string	Real object
// Keys need double quotes	Quotes optional
// No functions	Can have functions


// JSON in API calls (fetch)

// JSON in localStorage

// Pretty printing JSON

// Common JSON errors





