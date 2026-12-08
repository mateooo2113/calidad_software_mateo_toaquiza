const { autorizarFabricacionMueble } = require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarFabricacionMueble_mp_toaquiza_mateo');

describe('Autorizar fabricación de mueble', () => {
    test('Autoriza la fabricación si DecoWood tiene suficiente madera y calidad de madera', () => {
        const maderaDisponible = 80;
        const calidadMadera = 75;
        const maquinaAveriada = false;
        const resultado = autorizarFabricacionMueble(maderaDisponible, calidadMadera, maquinaAveriada);
        expect(resultado).toBeTruthy();
    });
});

