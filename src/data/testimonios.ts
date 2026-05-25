export interface Testimonio {
  id: string;
  nombre: string;
  texto: string;
}

export const testimonios: Testimonio[] = [
  {
    id: 'silvia',
    nombre: 'Silvia Podestá',
    texto:
      'Hace más de tres años que hago pilates en Origen. Tengo más de 60 años y mi columna se ha rejuvenecido. Tengo más fuerza y equilibrio, y el pilates mejoró notablemente mi técnica en natación. Las profesoras saben un montón: la dedicación y atención que dan a cada alumno hacen que clase a clase avancemos. Eso es muy motivador.',
  },
  {
    id: 'gustavo',
    nombre: 'Gustavo Salomón',
    texto:
      'Un equipo muy bueno de profes que logran sacar lo mejor de cada uno, en un ambiente ideal para la actividad física. Totalmente recomendable.',
  },
  {
    id: 'gabriela',
    nombre: 'Gabriela del Campo',
    texto:
      'El método es excelente y los resultados se ven con el trabajo. No es solo una clase de gimnasio: es un trabajo integral para mejorar la postura, la fuerza, la coordinación y la concentración. Muy recomendable.',
  },
  {
    id: 'paula',
    nombre: 'N. Paula Facchin',
    texto:
      'Las profes son unas genias. Me encanta ir: van exigiendo progresivamente y corrigen todo el tiempo. Una se siente segura con ellas. Muy recomendable la experiencia y el lugar, siempre limpio y con los equipos en perfecto estado.',
  },
  {
    id: 'edgardo',
    nombre: 'Edgardo Gargiulo',
    texto:
      'En 4 meses de pilates en Origen revertí casi todos los problemas del avance de los años, recuperando flexibilidad, postura y conocimiento de mi cuerpo. Este año voy por el cambio total.',
  },
];
