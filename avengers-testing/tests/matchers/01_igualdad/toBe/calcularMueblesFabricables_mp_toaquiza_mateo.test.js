const {calcularMueblesFabricables} = 
    require('../../../../src/matchers/01_igualdad/toBe/calcularMueblesFabricables_mp_toaquiza_mateo');
    describe('Muebles fabricables', () => {

test('Calculo de los muebles que se pueden fabricar', () => {
    const madera = 120;
    const consumo = 8;
    const resultado = calcularMueblesFabricables(madera, consumo);
    expect(resultado).toBe(13);
});
test('Calculo de los muebles que se pueden fabricar con reserva', () => {
    const resultado=
    calcularMueblesFabricables(30, 6);
    expect(resultado).toBe(2);
});



});