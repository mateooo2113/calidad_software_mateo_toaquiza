const { autorizarCapitanAmerica } = require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorizar misión de capitan America', () => {
    test('Autoriza la misión si hulk tene suficiente energía y control emocional', () => {
        const energia = 60;
        const escudo = 40;

        const resultado = autorizarCapitanAmerica(energia, escudo);
        expect(resultado).toBeFalsy();
    });
});

