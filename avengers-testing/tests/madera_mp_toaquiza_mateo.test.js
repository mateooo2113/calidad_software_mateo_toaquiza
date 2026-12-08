const {calcularMaderaRestante}
    = require('../src/madera_mp_toaquiza_mateo');
test('calcularMaderaRestante',() => {
    const resultado =
        calcularMaderaRestante(200, 8, 15);
    expect(resultado).toBe(80);

});

test('Calcula la madera restante de un pedido normal',() => {
    const resultado =
        calcularMaderaRestante(150, 4, 20);
    expect(resultado).toBe(70);

});

test('Calcula la madera restante de un pedido a medida',() => {
    const resultado =
        calcularMaderaRestante(90, 3, 12);
    expect(resultado).toBe(54);

});