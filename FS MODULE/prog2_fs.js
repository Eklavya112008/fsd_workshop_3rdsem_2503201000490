const fs = require("fs");
fs.writeFile("student.txt","Name:Eklavya\nRoll no.2503201000490",()=>{});
// without writeFilesync we use call back function 

console.log("file created successfully!");
let data = fs.readFile("student.txt","utf8",()=>{});

console.log("\nFile Content:");
console.log(data);
