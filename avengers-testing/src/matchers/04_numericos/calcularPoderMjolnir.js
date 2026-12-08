function calcularPoderMjolnir(
    energiaBase, cantidadRayos, hayTormenta){
        let poder = energiaBase+cantidadRayos*25;
        if(hayTormenta){
            poder *= 1.5
        }

        return poder;
    }

    module.exports ={calcularPoderMjolnir};