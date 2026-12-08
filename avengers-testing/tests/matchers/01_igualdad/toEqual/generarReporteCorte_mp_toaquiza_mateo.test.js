const { generarReporteCorte } = require('../../../../src/matchers/01_igualdad/toEqual/generarReporteCorte_mp_toaquiza_mateo');

describe('Generar reporte de corte', () => {
    test('calcular madera desperdiciada y restante', () => {
        const maderaInicial = 200;
        const porcentajeDesperdicio = 15;
        const resultado = generarReporteCorte(maderaInicial, porcentajeDesperdicio);
        expect(resultado).toEqual({
            maderaInicial,
            porcentajeDesperdicio,
            maderaDesperdiciada: 30,
            maderaRestante: 170
        });
    });
});