import { readFile , writeFile } from "fs";

//const {readFile , writeFile} = require('fs'); // old way


//// Aynchronous File System Operations with Callback Functions in Node.js

// What the code does / its use
// Reads the content of first.txt asynchronously
// Doesn’t block the program while waiting for the file.
// Reads the content of second.txt asynchronously
// Only after the first file has been read.
// Creates (or overwrites) a new file result.txt
// Combines the contents of both files and writes them.
// Logs success or error after writing.


readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const first = result;
    readFile('./content/second.txt','utf8',(err,result)=>{
        if(err){
            console.log(err);
            return;
        }
        const second = result;
        writeFile('./content/result-async.txt',
            `Here is the result ${first} , ${second}`,'utf8',(err,result)=>{
            if(err){
                console.log(err);
                return;
            }
            console.log(result);
        })
    })
})