function calcularAntiguedadMueble(
    anioFabricacion,
    anioActual){
        const antiguedad = anioActual - anioFabricacion;
        return antiguedad;
}

module.exports = {calcularAntiguedadMueble}