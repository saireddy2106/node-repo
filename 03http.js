// import {http} from 'http'

const http = require('http');


const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end("Welcome to our homepage")
    }
    else if(req.url==='/about'){
        res.end("Here is our History")
    }else{
        res.end(`
            <h1>Oops! We can't find</h1>
            <p>We can't page as you are looking for</p>
            <a href='/'>Home</a>
            <a href='/about'>About</a>
        `)
    }
    // console.log(req);
    // res.write("Welcome to our homepage")
    // res.end();
})

server.listen(5000);