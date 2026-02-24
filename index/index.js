//esta es la definicion de una funcion tradicional

function hello(name){
    return `hello, ${name}! welcome to this class`;
};

//funcion para calcular el promedio
//acc es = a una variable para calcular el promedio de una suma 
function calcularAverage(grades){
    const sum = grades.reduce((acc, cal) => acc + cal, 0);
    return sum / grades.length;
};

//ARROW FUNCTION

const obtenerCalificacion = (promedio) => {
    if(promedio <= 60){
        return "Reprobado";
    }
    else if(promedio <= 85){
        return "Aceptable";
    }
    else {
        return "Excelente";
    }
};

const mostrarReporte = (estudiante) => {
    const promedio = calcularAverage(estudiante.calificaciones);
    const estado = obtenerCalificacion(promedio);

    console.log(`El estado de ${estudiante.nombre} es ${estado}`);  
    console.log(`Su promedio es ${promedio}`);
    console.log(`Su calificación es ${estado}`);
};

const estudiante = [
{nombre: "Laura", calificaciones: [3,4,3,2,4], asignatura:
"Movil"},
{nombre: "Lina", calificaciones: [2,5,3,2, 4], asignatura:
"MATEMATICAS"},
{nombre: "Luis", calificaciones: [3,5,2,2,3], asignatura:
"Desarrollo Web"},
];
