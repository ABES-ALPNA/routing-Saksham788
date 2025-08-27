const http = require("http");

http.createServer((req, res) => {
    if (req.url == "/")
    {
        res.write("This is my page");
    } 
    else if (req.url == "/about") {
        res.write("This is about page");
    } 
    else if (req.url == "/contact") {
        res.write("This is contact page");
    } 
    else {
        res.write("404 error page not found");
    }
    res.end();
}).listen(8000);

console.log("Server is running");
