import { readFile, readFileSync,writeFileSync } from "node:fs";

//const {readFileSync , writeFileSync} = require('fs'); // old way of importing

const text1 = readFileSync('./content/first.txt','utf8')
const text2 = readFileSync('./content/second.txt','utf8')

writeFileSync(
    './content/result.txt',
    `Here is the result text ${text1} and ${text2}`,
    {flag :'a'}
);

// const text3 = readFileSync('./content/result.txt','utf8')

console.log(text1,text2);
// console.log(text3);