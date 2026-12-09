const { calcularPoderMjolnir, calcularProduccionEnergetica, procesarLecturaEnergetica } =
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

describe ('Produccion energètica',()=>{

    test('Cercano',()=>{

        const resultado = calcularProduccionEnergetica(
            0.1,0.2,0.3);

        expect(resultado).toBeCloseTo(0.6,5);

    });
});


describe ('Procesar lectura Energetica',()=>{

    test('Recibir numero',()=>{

        const resultado = procesarLecturaEnergetica(
            "20.5");
            expect(resultado).toBe(20.5)

    });

    test ('Recibir NaN',()=>{
        const resultado= procesarLecturaEnergetica(
            'ERROR_SENSOR');
            expect(resultado).toBeNaN()
    });
});