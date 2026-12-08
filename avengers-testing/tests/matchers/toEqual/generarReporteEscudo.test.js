const {generarReporteEscudo} = require('../../../src/matchers/toEqual/generarReporteEscudo');

describe('Generar reporte de escudo', () => {
    test('calcular daño absorbido y restante', () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 50;
        const resultado = generarReporteEscudo(danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido: 50,
            danioRestante: 50
        });
    });
});