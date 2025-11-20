// const OS = require("os");
// const user = OS.userInfo();
// const uptime = OS.uptime();
// console.log(uptime);

// const currentOs = {
//   name: OS.type(),
//   release: OS.release(),
//   totalMem: OS.totalmem(),
//   freeMem: OS.freemem(),
// };

// console.log(currentOs);

//path module
// const path = require("path");

// const filePath = path.join("/content", "subfolder", "text.txt");
// console.log(filePath);
// const base = path.basename(filePath);
// console.log(base);

// const absolute = path.resolve(__dirname, "content", "subfolder", "text.txt");
// console.log(absolute);

//fs module

//synchronous
// const { readFileSync, writeFileSync } = require("fs");
// const first = writeFileSync("./content/newfile.txt", "here is the result", {
//   flag: "a",
// });
// console.log(first);

//Asynchronous
// const { readFile, writeFile } = require("fs");
// readFile("./content/newfile.txt", "utf8", (err, res) => {
//   if (err) {
//     console.log(err);
//     return;
//   } else {
//     console.log(res);
//   }
// });

//HTTP MODULES
const http = require("http");
const server = http.createServer((req, res) => {
  //   res.write("welcometo my homepage !");
  //   res.end();
  if (req.url === "/") {
    res.end("This is our home page");
    return;
  }

  if (req.url === "/about") {
    res.end("This is our history!");
    return;
  }

  res.end(`<h1>Opps!</h1>
    <p>We can't find the page you are looking for</p>
    <a href="/">Go back</a>
    `);
});
server.listen(5000);
