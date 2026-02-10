// function display(){
// let x=19;
// x=10

// var x=19;
// var x=10

// const x=19;

//     console.log(x);
// }
// display();

// SUM & DIF OF TWO NUMBERS

// function sum(a, b){
//     return a + b;
// }
// console.log(sum(10, 20));

// let sum = (a, b) => a + b;
// console.log(sum(10, 20));

// import {sum, dif} from './math.js';
// console.log(sum(10, 20));
// console.log(dif(10, 20));

// file synchronous read
// const fs = require('fs');
// console.log("Task Started");
// const data = fs.readFileSync('data.txt', 'utf8');
// console.log(data);
// console.log("Task Completed");

// file asynchronous read
// const fs = require('fs');
// console.log("Task Started");
// fs.readFile('data.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error(err);
//         return;
//     }else{
//         console.log(data);
//     }
// });
// console.log("Task Completed");

// file asynchronous read JSON
// const fs = require('fs');
// console.log("Task Started");
// fs.readFile('data.json', 'utf8', (err, data) => {
//     if (err) {
//         console.error(err);
//         return;
//     }else{
//         console.log(data);
//     }
// });
// console.log("Task Completed");

// Creating a simple server using Node.js

// const http = require("http");
// const server = http.createServer((req, res) => {
//     if (req.url === "/") {
//         setTimeout(() => {
//             res.write("Welcome to Home Page");
//             res.end();
//         }, 20);
//     } else if (req.url === "/about") {
//         setTimeout(() => {
//             res.write("About Us Page");
//             res.end();
//         }, 20);
//     } else {
//         res.write("404 Page Not Found");
//         res.end();
//     }
// });
// server.listen(4000, () => {
//     console.log("Server is running on port 4000");
// });

const crypto = require("crypto");
const password = "nakli password";
const hash = crypto.createHash("sha256")
    .update(password)
    .digest("hex");

console.log(hash);