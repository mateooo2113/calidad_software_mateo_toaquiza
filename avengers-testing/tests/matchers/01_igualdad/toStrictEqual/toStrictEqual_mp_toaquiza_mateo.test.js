const { registrarPedidos } = require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarPedidos_mp_toaquiza_mateo');
describe('Registrar pedidos', () => {
    test('Se registra un pedido nuevo con los datos proporcionados', () => {
        const nombre = 'Mesa de comedor';
        const complejidad = 8;
        const descripcion = 'Mesa de roble para seis personas';
        const resultado = registrarPedidos(nombre, complejidad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Mesa de comedor',
            complejidad: 8,
            descripcion: 'Mesa de roble para seis personas',
            entregado: false,
            precio: 800
        });
    });
});