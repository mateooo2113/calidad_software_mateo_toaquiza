function generarReporteCorte(
    maderaInicial,
    porcentajeDesperdicio
) {
    const maderaDesperdiciada = maderaInicial * (porcentajeDesperdicio / 100);
    const maderaRestante = maderaInicial - maderaDesperdiciada;
    return {
        maderaInicial,
        porcentajeDesperdicio,
        maderaDesperdiciada,
        maderaRestante
    };
}

module.exports = { generarReporteCorte };