const { calcularPoderMjolnir } =
    require('../../../src/matchers/04_numericos/calcularPoderMjolnir');
describe('Prueba de mayor del Poder de Mjolnir', () => {

    test('Prueba Mayor que', () => {
        const resultado = calcularPoderMjolnir(
            100,4,true);
        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);


    });   

    test('Prueba Mayor que', () => {
        const resultado = calcularPoderMjolnir(
            20,4,true);
        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000)

    }); 
});