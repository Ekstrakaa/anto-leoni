import DishOrbitCarousel, { type Dish } from './DishOrbitCarousel'

const dishes: Dish[] = [
  { title: 'Comida de', subtitle: 'verdad', label: 'Comida de verdad', image: '/media/plato-comida-ia.png', alt: 'Plato de comida preparado por Anto', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Nutrición · hábitos · acompañamiento', description: 'Comidas reales y opciones que encajen con tus gustos y tu vida cotidiana.', ingredients: ['Comidas posibles', 'Tus gustos', 'Tu rutina'], accent: '#c4aaff' },
  { title: 'Organizá', subtitle: 'tu semana', label: 'Organizá tu semana', image: '/media/plato-desayuno-ia.png', alt: 'Comida preparada por Anto para su día a día', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Guías para tu día a día', description: 'Ideas y pasos para planificar tus comidas y organizarte con más tranquilidad.', ingredients: ['Planificación', 'Lista de compras', 'Preparaciones'], accent: '#d8b8da' },
  { title: 'Cociná', subtitle: 'a tu gusto', label: 'Cociná a tu gusto', image: '/media/plato-avena-ia.png', alt: 'Preparación de una receta en la cocina de Anto', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Recetas y hábitos sostenibles', description: 'Aprendé a preparar opciones que disfrutes y convertí el cuidado en un hábito.', ingredients: ['Recetas', 'Organización', 'Hábitos'], accent: '#d1b3ed' },
]
export default function Demo() {
  return <DishOrbitCarousel dishes={dishes} backdrop="/media/fondo-estudio-nutricion.png" loop={false} />
}
