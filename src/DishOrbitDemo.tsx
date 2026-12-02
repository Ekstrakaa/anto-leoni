import DishOrbitCarousel, { type Dish } from './DishOrbitCarousel'

const dishes: Dish[] = [
  { title: 'Comida de', subtitle: 'verdad', label: 'Comida de verdad', image: '/media/plato-comida-unificado.png', alt: 'Ilustración de pollo con verduras inspirada en una comida de Anto', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Nutrición · hábitos · acompañamiento', description: 'Comidas reales y opciones que encajen con tus gustos y tu vida cotidiana.', ingredients: ['Comidas posibles', 'Tus gustos', 'Tu rutina'], accent: '#c4aaff' },
  { title: 'Organizá', subtitle: 'tu semana', label: 'Organizá tu semana', image: '/media/plato-desayuno-ia.png', alt: 'Ilustración de avena con banana y huevo inspirada en una comida de Anto', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Guías para tu día a día', description: 'Ideas y pasos para planificar tus comidas y organizarte con más tranquilidad.', ingredients: ['Planificación', 'Lista de compras', 'Preparaciones'], accent: '#d8b8da' },
  { title: 'Cociná', subtitle: 'a tu gusto', label: 'Cociná a tu gusto', image: '/media/plato-avena-unificado.png', alt: 'Ilustración de una preparación de avena y manzana inspirada en la cocina de Anto', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Recetas y hábitos sostenibles', description: 'Aprendé a preparar opciones que disfrutes y convertí el cuidado en un hábito.', ingredients: ['Recetas', 'Organización', 'Hábitos'], accent: '#d1b3ed' },
  { title: 'Menús', subtitle: 'para vos', label: 'Menús para vos', image: '/media/plato-ensalada-unificado.png', alt: 'Ilustración de una ensalada con pollo y verduras', rating: 0, likes: 0, chef: 'Anto Leoni', kitchen: 'Una propuesta a tu medida', description: 'Conversá con Anto sobre tus gustos y encontrá una manera de organizar tu alimentación.', ingredients: ['Acompañamiento', 'Tus preferencias', 'Tu día a día'], accent: '#bda3e1' },
]
export default function Demo() {
  return <DishOrbitCarousel dishes={dishes} backdrop="/media/fondo-estudio-nutricion.png" loop={false} />
}
