function calcularMaderaRestante(
    maderaInicial,
    cantidadMuebles,
    consumoPorMueble) {
    const maderaConsumida = cantidadMuebles * consumoPorMueble;
    const maderaRestante = maderaInicial - maderaConsumida;
    return maderaRestante;
}

module.exports = { calcularMaderaRestante };