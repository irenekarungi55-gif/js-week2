//DOM in JavaScript (Document Object Model)
//The DOM (Document Object Model) is a programming interface that allows JavaScript to access and manipulate HTML and CSS.
//When a web page loads, the browser converts the HTML into a tree-like structure called the DOM. JavaScript can then:
//Select elements
//Change content
//Modify styles
//Add or remove elements
//Handle events (clicks, typing, etc.)

// What the DOM Looks Like

// For this HTML:
// <!DOCTYPE html>
// <html>
//   <body>
//     <h1>Hello</h1>
//     <p>Welcome!</p>
//   </body>
// </html>
// The browser creates a structure like:

// Document
//  └── html
//       └── body
//            ├── h1
//            └── p
// Each item is called a node.

//  1. Selecting Elements
//By ID
let title = document.getElementById("myTitle");
//By Class
let items = document.getElementsByClassName("item");
//By Tag
let paragraphs = document.getElementsByTagName("p");
//Modern & Most Used (querySelector)
let element = document.querySelector(".item");       // first match
let elements = document.querySelectorAll(".item");   // all matches
// 2. Changing Content
//Change Text
document.getElementById("demo").textContent = "Hello World!";
//Change HTML
document.getElementById("demo").innerHTML = "<b>Hello</b>";
//3. Changing Styles
document.getElementById("demo").style.color = "red";
document.getElementById("demo").style.fontSize = "20px";
// 4. Adding & Removing Elements
//Create Element
let newPara = document.createElement("p");
newPara.textContent = "New paragraph";
document.body.appendChild(newPara);
//Remove Element
document.getElementById("demo").remove();
// 5. Handling Events
document.getElementById("btn").addEventListener("click", function() {
    alert("Button clicked!");
});

//Common events:
click
mouseover
keydown
submit

//6. Example: Complete Mini Example
//<button id="btn">Click Me</button>
/*<p id="text">Hello</p>

<script>
document.getElementById("btn").addEventListener("click", function() {
    document.getElementById("text").textContent = "You clicked!";
});
</script>

When you click the button → the text changes.
// Simple Definition

The DOM allows JavaScript to "talk to" your HTML page.

If you'd like, I can also explain:

DOM tree in depth

Event bubbling & capturing

Difference between innerHTML vs textContent

DOM interview questions

Real-world project example
*/


