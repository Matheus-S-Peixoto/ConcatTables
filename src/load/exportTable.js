const XLSX = require('xlsx');

const workbook = XLSX.utils.book_new();

const exportTable = (array, fileName) => {
    array.forEach(df => {
        let aoo = df.dataframe.objects();
        let worksheet = XLSX.utils.json_to_sheet(aoo);

        XLSX.utils.book_append_sheet(workbook, worksheet, df.name);
    });

    XLSX.writeFile(workbook, fileName)
};

module.exports = { exportTable };