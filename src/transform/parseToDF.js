const XLSX = require("xlsx");
const { readWorkbooks } = require('../read/readFiles.js');

const getSheets = (index) => {
    const workbooks = readWorkbooks();
    
    let teste = workbooks[index].workbook.SheetNames[0];


    console.log(teste);
};

getSheets(0);
