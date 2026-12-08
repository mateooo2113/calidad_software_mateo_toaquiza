function calcularMueblesFabricables(maderaDisponible, consumoPorMueble) {
    const reserva = 15;
    if (maderaDisponible <= reserva) {
        return 0;
    }
    const maderaUtilizable = maderaDisponible - reserva;

    return Math.floor(maderaUtilizable / consumoPorMueble);
}

module.exports = { calcularMueblesFabricables };