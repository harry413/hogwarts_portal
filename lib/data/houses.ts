import { House } from '@/types'

export const houses: House[] = [
  {
    id: 'gryffindor',
    name: 'Gryffindor',
    colors: ['#740001', '#D3A625'],
    traits: ['Bravery', 'Courage', 'Chivalry', 'Determination'],
    founder: 'Godric Gryffindor',
    animal: 'Lion',
    element: 'Fire',
    description: 'Where dwell the brave at heart. Their daring, nerve, and chivalry set Gryffindors apart.',
  },
  {
    id: 'slytherin',
    name: 'Slytherin',
    colors: ['#1A472A', '#AAAAAA'],
    traits: ['Ambition', 'Cunning', 'Leadership', 'Resourcefulness'],
    founder: 'Salazar Slytherin',
    animal: 'Serpent',
    element: 'Water',
    description: 'Those cunning folk use any means to achieve their ends. Slytherins are known for their ambition and determination.',
  },
  {
    id: 'ravenclaw',
    name: 'Ravenclaw',
    colors: ['#0E1A40', '#946B2D'],
    traits: ['Intelligence', 'Wit', 'Wisdom', 'Creativity'],
    founder: 'Rowena Ravenclaw',
    animal: 'Eagle',
    element: 'Air',
    description: "Wit beyond measure is man's greatest treasure. Ravenclaws value learning, wisdom, and intellectual curiosity.",
  },
  {
    id: 'hufflepuff',
    name: 'Hufflepuff',
    colors: ['#ECB939', '#111111'],
    traits: ['Loyalty', 'Patience', 'Fairness', 'Hard Work'],
    founder: 'Helga Hufflepuff',
    animal: 'Badger',
    element: 'Earth',
    description: 'Those patient Hufflepuffs are true and unafraid of toil. They value hard work, patience, and loyalty above all.',
  },
]