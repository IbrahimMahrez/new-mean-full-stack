// // // const crypto = require('crypto');
// // // const {
// // //   pbkdf2,
// // //   pbkdf2Sync,
// // // } = require('node:crypto');

// // // pbkdf2Sync('secret', 'salt', 100000, 64, 'sha512');
// // // console.log("end ",performance.now() - start);                 //cpu tasks --> therad pool


// // // network tasks ---> os kernel
// // // setTimeout(() => {
// // //   console.log("timeout ",performance.now() - start);
// // // }, 1000);
 

// // //server create
// // const http = require('http');

// //  const server =http.createServer((req, res) => {
// //   res.end('hi ibrahim');
// // }).listen(3005, () => {
// //   console.log('server is running on port 3000 http://localhos:305');
// // });  

// // // server.listen(3000, () => {
// // //   console.log('server is running on port 3000 http://localhost:3000');
// // // });







// // day 4


// const fs = require('fs');

// const http = require('http');

// const homePage = fs.readFileSync('./index.html', 'utf-8' , (err,data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
// });
// const server= http.createServer((req,res)=>{
//       if(req.url == '/home'){
//         res.write(homePage);
        
//       }else{
//         res.write('<h1>404 not found</h1>');
//       }
//    res.end();
// })
// server.listen (3000,()=>{
//     console.log("server is running on port 3000 http://localhost:3000");
// });