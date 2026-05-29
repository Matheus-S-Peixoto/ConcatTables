const { readWorkbooks } = require('./src/read/readFiles.js');

const wb = readWorkbooks();

console.log(wb);