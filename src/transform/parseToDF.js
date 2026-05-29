const XLSX = require("xlsx");

const getSheets = (wb) => {
    const workbooks = wb;
    const sheetMatrix = [];

    //Cria uma matriz de objetos que contem cada Sheet de cada tabela.
    for (let i = 0; i < workbooks.length; i++) {
        sheetMatrix[i] = [];
        for (let j = 0; j < workbooks[i].workbook.SheetNames.length; j++) {
            const wb = workbooks[i].workbook;
            sheetMatrix[i][j] = {
                worksheet: wb.Sheets[wb.SheetNames[j]],
                name: wb.SheetNames[j]
            };
        }
    }

    return sheetMatrix;
};

async function getDataFrames (matrix) {
    const aq = await import('arquero');
    
    //transforma toda a matriz de sheets para dataframes
    const dfMatrix = matrix.map(sheets => {
        return sheets.map(item => {
            const df = aq.from(XLSX.utils.sheet_to_json(item.worksheet));

            return {
                dataframe: df,
                name: item.name
            };
        });
    });

    return dfMatrix;
};

//transposiciona a matriz para as sheets iguais ficar na mesma linha
// ex: geral2018 | geral2019 |... 
//   femTent2018 | femtent2019 |...
const transpose = (matrix) => {
    return matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));
};

async function parseToDataFrame(workbooks) {
    const sheets = getSheets(workbooks);
    const dataFrames = await getDataFrames(sheets);
    const transposedDFs = transpose(dataFrames);

    return transposedDFs;
};

module.exports = { parseToDataFrame };