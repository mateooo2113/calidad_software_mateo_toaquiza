const { calcularEnergiaRestante } = require("../src/energia");
const { recargarEnergia } = require("../src/recargarEnergia");
const { costoTotalCombustible } = require("./costoTotalCombustible");

test ('CalcularEnergiaREstante' , () => {
    const resultado = calcularEnergiaRestante(100,5,10)
    expect(resultado).toBe(50);
});

test('Calcula la energía de una misión normal',() => {
    const resultado =
        calcularEnergiaRestante(100, 3, 15);
    expect(resultado).toBe(55);

});

test('Calcula la energía de una misión de reconocimiento',() => {
    const resultado =
        calcularEnergiaRestante(80, 2, 10);
    expect(resultado).toBe(60);

});


test ('Recargar energia restante', () =>{
    const resultado = recargarEnergia(50,25);
    expect(resultado).toBe(75)
})


test ('Recargar energia restante', () =>{
    const resultado = recargarEnergia(40,20);
    expect(resultado).toBe(60)
})


test ('Calcular costo de combustible', () =>{
    const resultado = costoTotalCombustible(5,10,0.10);
    expect(resultado).toBe(55)
})
