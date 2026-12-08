const { calcularMaderaRestante } = require("../src/madera_mp_toaquiza_mateo");
const { reponerMadera } = require("../src/reponerMadera_mp_toaquiza_mateo");
const { costoTotalBarniz } = require("./costoTotalBarniz_mp_toaquiza_mateo");

test ('CalcularMaderaRestante' , () => {
    const resultado = calcularMaderaRestante(200,8,15)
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


test ('Reponer madera restante', () =>{
    const resultado = reponerMadera(80,30);
    expect(resultado).toBe(110)
})


test ('Reponer madera restante', () =>{
    const resultado = reponerMadera(60,35);
    expect(resultado).toBe(95)
})


test ('Calcular costo de barniz', () =>{
    const resultado = costoTotalBarniz(8,25,0.15);
    expect(resultado).toBe(230)
})
