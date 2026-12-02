function calcularAutonomiaVuelo(energiaDIsponible, consumoPorMinuto) {
    const reserva = 15;
    if (energiaDIsponible <= reserva) {
        return 0;
    }
    const energiaUtilizable = energiaDIsponible - reserva;

    return Math.floor(energiaUtilizable / consumoPorMinuto);
}

module.exports = { calcularAutonomiaVuelo };