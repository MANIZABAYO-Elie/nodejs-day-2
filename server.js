// creating a server
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);
    let path = './views'
    switch(req.url){
        case '/':
        path +='index.html'
        break;
        case '/about':
            path +='about.html'
            break;
        default:
            path +="404.html"
    }
    
    // set header content type
    res.setHeader('Content-Type', 'text/html');

    fs.readFile(path, (error, data) => {
        if (error) {
            console.log(error);
            res.statusCode = 500;  // Good practice: send an error code
            res.end('<h1>Server Error</h1>');
        } else {
            res.statusCode = 200;  // OK response
            res.end(data);         // send the HTML file content
        }
    });
});

server.listen(5000, 'localhost', () => {
    console.log('Server is listening on port 5000');
});
