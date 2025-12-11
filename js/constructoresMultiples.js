class Persona {

    static porObjeto({nombre, apellido, pais}) {
        return new Persona(nombre, apellido, pais);
    }

    constructor(nombre, apellido, pais) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.pais = pais;
    }

    getInfo() {
        console.log(`info: ${this.nombre}, ${this.apellido}, ${this.pais}`);
    }

}

const madel = {
    nombre: 'María',
    apellido: 'Delgado',
    pais: 'España'
}

const nombre1 = 'José',
    apellido1 = 'Martínez',
    pais1 = 'España';

const persona1 = new Persona(nombre1, apellido1, pais1);
const persona2 = Persona.porObjeto(madel);

persona1.getInfo();
persona2.getInfo();
