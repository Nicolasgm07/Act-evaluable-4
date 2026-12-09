class Convenio{
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas){
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }

    num_sesiones(){
        const inicio = new Date(this.fecha_inicio);
        const fin = new Date(this.fecha_fin);
        let contador = 0;
        for(let i = inicio; i < fin; i.setDate(i.getDate() + 1)){
            if(i.getDay() != 0 && i.getDay() != 6){
            contador++;
        }
        }
        return contador;
    }

    es_finde(fecha_fin, fecha_inicio){
        const inicio = new Date(fecha_inicio);
        const fin = new Date(fecha_fin);
        let esFinde = false;
        for(let i = inicio; i < fin; i.setDate(i.getDate() + 1)){
            if(i.getDay() != 0 && i.getDay() != 6){
                esFinde = false;
            }
            else{
                esFinde = true;
            }
        }
    }
}