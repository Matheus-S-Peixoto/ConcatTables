async function joinTables(matrix) {
    const aq = await import('arquero');
    
    //gira cada dataframe para poder concatenar corretamente
    let foldedDFs = matrix.map(group => group.map(item => ({
        dataframe: item.dataframe.fold(aq.not('Município')),
        name: item.name
    })));
    
    //concatena
    let joinedSheets = foldedDFs.map(gp => {
        const firstDF = gp[0].dataframe;
        const otherDFs = gp.slice(1).map(obj => obj.dataframe);

        return {
            dataframe: firstDF.concat(otherDFs),
            name: gp[0].name
        }
    });

    //desvira a matriz
    let pivotedSheets = joinedSheets.map(obj => ({
        dataframe: obj.dataframe.groupby('Município').pivot('key', 'value', { sort: false }),
        name: obj.name  
    }));

    return pivotedSheets;
};

module.exports = { joinTables };