// import name1 from './01globals';
// import sayHi from './01utils';
const obj = require('./01obj')


const names = require('./01globals');
const sayHi = require('./01utils')
console.log(obj);

sayHi("Sai kumar Reddy");
sayHi(names.reddy);
sayHi(names.sai);