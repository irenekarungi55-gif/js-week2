//Regular Expressions in JavaScript (RegExp)
//Regular expressions (regex) are patterns used to match character combinations in strings. In JavaScript, regex is used for validation, searching, replacing, and extracting text.

//1️⃣ Creating a Regular Expression
//✅ Using Literal Syntax (Most Common)
const regex = /pattern/flags;
//Example:
const regex = /hello/i;

//✅ Using Constructor
const regex = new RegExp("pattern", "flags");
//Example:
const regex = new RegExp("hello", "i");

//2️⃣ Common Flags
//Flag	Meaning
//g	Global (find all matches)
//i	Case-insensitive
//m	Multiline
// s	Dot matches newline
// u	Unicode
// y	Sticky

// Example:
/hello/gi
//3️⃣ Common Patterns
//🔤 Basic Characters
/a/        // matches "a"
/abc/      // matches "abc"

 //Special Characters
//Pattern	Meaning
//.	Any character except newline
// \d	Digit (0-9)
// \D	Non-digit
// \w	Word character (a-z, A-Z, 0-9, _)
// \W	Non-word character
// \s	Whitespace
// \S	Non-whitespace

//4️⃣ Character Sets
/[abc]/      // a OR b OR c
/[a-z]/      // lowercase letters
/[A-Z]/      // uppercase letters
/[0-9]/      // digits
/[^0-9]/     // NOT digits

//5️⃣ Quantifiers
//Symbol	Meaning
// *	0 or more
// +	1 or more
// ?	0 or 1
// {n}	Exactly n
// {n,}	At least n
// {n,m}	Between n and m
// Example:
/\d{3}/      // exactly 3 digits

//6️⃣ Anchors
// Symbol	Meaning
// ^	Start of string
// $	End of string
// Example:

/^Hello/      // starts with Hello
/world$/      // ends with world

//7️⃣ Grouping & Capturing
/(abc)/        // capture group
/(a|b)/        // OR

//Example:
const match = "2026-03-03".match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(match[1]); // 2026

// Non-Capturing Group
/(?:abc)/

//8️⃣ Useful String Methods
 test()
//Returns -true/false

/hello/i.test("Hello world"); // true
match()

//Returns matched results
"hello 123".match(/\d+/); // ["123"]

//replace()
"123-456".replace(/\d/g, "*"); // "***-***"
split()
"apple,banana,orange".split(/,/);

//9️⃣ Example Use Cases
//✅ Email Validation (Simple Version)
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
//✅ Password (Min 8 chars, 1 number)
/^(?=.*\d).{8,}$/
//✅ Only Numbers
/^\d+$/

//🔟 Lookaheads (Advanced)
//Positive Lookahead
/(?=.*\d)/

//Negative Lookahead
/(?!abc)/
//Example: Practical Demo
const str = "My number is 12345";
const result = str.match(/\d+/);
console.log(result[0]); // 12345


// Real-world validation examples
//Regex interview questions
//Regex cheatsheet PDF-style summary
// Practice exercises with solutions




