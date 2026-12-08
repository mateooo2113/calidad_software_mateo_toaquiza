const { registrarMisiones } = require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones');
describe('Registrar misiones', () => {
    test('Se registra una mision nueva con los datos proporcionados', () => {
        const nombre = 'Mision de prueba';
        const dificultad = 5;
        const descripcion = 'Descripcion de prueba';
        const resultado = registrarMisiones(nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Mision de prueba',
            dificultad: 5,
            descripcion: 'Descripcion de prueba',
            completada: false,
            recompensa: 500
        });
    });
});