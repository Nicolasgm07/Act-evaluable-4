let alumno = new Alumno("Francisco", "Perez Ruiz", "2000-01-01", "hola@gmail.com", 7);
let alumnos = [];
alumnos.push(alumno);
let convenio = new Convenio("2026-12-09", "2027-03-03", alumnos, 300);
let convenios = [];
convenios.push(convenio);
let empresa = new Empresa("HP", 400, convenios);
console.log(JSON.stringify(empresa));
