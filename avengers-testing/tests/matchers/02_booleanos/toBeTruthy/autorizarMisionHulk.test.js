const { autorizarMisionHulk } = require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionHulk');
describe('Autorizar misión Hulk', () => {
    test('Autoriza la misión si hulk tene suficiente energía y control emocional', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});

