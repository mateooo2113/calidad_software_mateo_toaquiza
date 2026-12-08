function registrarPedidos(nombre, complejidad, descripcion) {
    return {
        nombre: nombre,
        complejidad: complejidad,
        descripcion: descripcion,
        entregado: false,
        precio: complejidad *100
    };
}
module.exports = { registrarPedidos };