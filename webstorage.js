//HTML5 Web Storage
//HTML5 Web Storage lets websites store data directly in the browser — without using cookies.

// It provides two storage types:
// localStorage → Stores data permanently (until manually cleared)
// sessionStorage → Stores data temporarily (cleared when tab closes)

// 🔹 1. localStorage
// ✅ Characteristics
// No expiration time
// Data stays evn after browser restart
// Shared across all tabs of same origin (same domain)
// Save Data
localStorage.setItem("username", "John");
//Get Data
let user = localStorage.getItem("username");
console.log(user);
//Remove Item
localStorage.removeItem("username");
//Clear All
localStorage.clear();

// // 2. sessionStorage
// ✅ Characteristics
// Data exists only for current tab
// Cleared when tab/browser is closed
// Not shared between tabs
// Example
sessionStorage.setItem("theme", "dark");
let theme = sessionStorage.getItem("theme");
console.log(theme);

// 🔹 3. Important Notes
//  Only Stores Strings
// If you store objects, convert them to JSON:
let user1 = {name: "John", age: 25};

// Convert object to string
localStorage.setItem("user1", JSON.stringify(user));

// Convert back to object
let storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser.name);

// 🔹 4. Storage Size
// Around 5MB per domain
// Much larger than cookies (~4KB)

// 🔹 5. Web Storage vs Cookies
// Feature	Web Storage	Cookies
// Size	~5MB	~4KB
// Sent to server automatically	❌ No	✅ Yes
// Expiration control	Manual	Can set expiry
// Better performance	✅ Yes	❌ Less efficient

// 🔹 6. Mini Practical Example
// <input type="text" id="nameInput" placeholder="Enter name">
// <button onclick="saveName()">Save</button>

// <script>
// function saveName() {
//     let name = document.getElementById("nameInput").value;
//     localStorage.setItem("savedName", name);
//     alert("Name saved!");
// }
// </script>