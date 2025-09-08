const os = require('os');

const user = os.userInfo();
console.log(user);

console.log(`The Syystem Uptime is ${os.uptime() }seconds`);

const type = {
    name : os.type(),
    release:os.release(),
    totalMem : os.totalmem(),
    freeMem : os.freemem()
}
console.log(type);