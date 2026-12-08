function autorizarFabricacionMueble(
    maderaDisponible, calidadMadera, maquinaAveriada) {
        return maderaDisponible >= 50 &&
            calidadMadera >= 50 &&
            !maquinaAveriada;
    }
module.exports = { autorizarFabricacionMueble };