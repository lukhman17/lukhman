const http =require('http');
const server = http.createServer((req,res) => {
    res.end("Hello This is node.js server");
});

server.listen(5000, ()=>{
    console.log("Server running on http://localhost:5000");
});