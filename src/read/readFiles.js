const XLSX = require("xlsx");
const fs = require('node:fs');
const path = require('node:path');

const readWorkbooks = () => {
    const tablesPath = path.join(__dirname, '../../tables');
    const tables = fs.readdirSync(tablesPath);

    let workbooks = tables.map(table => (
        { 
            workbook: XLSX.readFile(path.join(tablesPath, table), { cellStyles: true }),
            ano: table.substring(6, 10)
        }
    ));

    return workbooks;
};

module.exports = { readWorkbooks };