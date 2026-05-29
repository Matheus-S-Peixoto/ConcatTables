const { readWorkbooks } = require("./src/read/readFiles.js");
const { parseToDataFrame } = require("./src/transform/parseToDF.js");
const { joinTables } = require("./src/transform/joinTables.js");
const { exportTable } = require("./src/load/exportTable.js");

async function concatTables() {
    const workbooks = readWorkbooks();
    const dataFrames = await parseToDataFrame(workbooks);
    const joined = await joinTables(dataFrames);
    exportTable(joined, "Tabela_2018_2025.xlsx");
};
concatTables();