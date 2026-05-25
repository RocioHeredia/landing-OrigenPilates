export interface PrecioRow {
  label: string;
  valor: string;
}

export interface Modalidad {
  id: string;
  nombre: string;
  capacidad: string;
  descripcion: string;
  detalle: string;
  ideal: string;
  precios: PrecioRow[];
  icono: string;
}

export const modalidades: Modalidad[] = [
  {
    id: 'wall-unit',
    nombre: 'Wall Unit',
    capacidad: '4 personas',
    descripcion: 'Clases grupales en Wall Unit y Mat con la progresión del método clásico.',
    detalle:
      'Cada alumno tiene su propio espacio y accesorios, con seguimiento personalizado durante toda la clase. Se trabaja respetando la progresión del método Pilates Clásico, combinando Wall Unit y Mat.',
    ideal:
      'Personas activas, sin lesiones ni patologías de columna, que buscan mejorar flexibilidad, fuerza, resistencia, equilibrio y coordinación.',
    icono: '◈',
    precios: [
      { label: '1 clase', valor: '$12.000' },
      { label: '4 clases', valor: '$55.000' },
      { label: '8 clases', valor: '$95.000' },
      { label: '12 clases', valor: '$192.500' },
    ],
  },
  {
    id: 'pilates-studio',
    nombre: 'Pilates Studio',
    capacidad: '2 personas',
    descripcion: 'Trabajo individual en Reformer, Chair y equipos con acompañamiento constante.',
    detalle:
      'La clase es compartida, pero el trabajo es completamente individual: cada alumno recibe correcciones, ajustes y seguimiento constante. Se trabaja en el sistema completo — Reformer, Chair y demás equipos — respetando la progresión del método.',
    ideal:
      'Quienes buscan un acompañamiento más cercano y un trabajo técnico con mayor nivel de personalización.',
    icono: '◇',
    precios: [
      { label: '1 clase', valor: '$15.000' },
      { label: '4 clases', valor: '$70.000' },
      { label: '8 clases', valor: '$120.000' },
      { label: '12 clases', valor: '$180.000' },
    ],
  },
  {
    id: 'personalizadas',
    nombre: 'Personalizadas',
    capacidad: '1 persona',
    descripcion: 'La experiencia más exclusiva: una clase diseñada específicamente para vos.',
    detalle:
      'Un entrenamiento progresivo con objetivos precisos, diseñado a partir de tu evaluación inicial. Todo el foco y la atención de la profesora en una sola persona, adaptando cada ejercicio a tu cuerpo y necesidades.',
    ideal:
      'Personas con lesiones o patologías de columna, adultos mayores, embarazadas e instructores que buscan entrenarse y perfeccionarse.',
    icono: '○',
    precios: [
      { label: '1 clase', valor: '$27.500' },
      { label: '4 clases', valor: '$110.000' },
      { label: '8 clases', valor: '$220.000' },
      { label: '12 clases', valor: '$330.000' },
    ],
  },
];

export const comboPrice = {
  label: 'Combo 4 Wall Unit + 4 Pilates Studio',
  valor: '$110.000',
};

export const clasePrueba = {
  label: 'Clase de prueba y evaluación inicial',
  valor: '$20.000',
};

export const matricula = {
  label: 'Matrícula anual',
  valor: '30% del valor de la modalidad elegida',
};
