export interface Rhyme {
  id: string;
  title: string;
  emoji: string;
  color: string;
  text: string[];
  icon: string;
}

export const RHYMES: Rhyme[] = [
  {
    id: 'watermelon',
    title: 'Wobbly Watermelon',
    emoji: '🍉',
    color: 'bg-bento-card-red',
    icon: 'Citrus',
    text: [
      "A big green watermelon, round and sweet,",
      "The best kind of treat that you can eat!",
      "It wobbles on the table, it wobbles on the floor,",
      "Give me a slice, and then give me some more!",
      "Crunch, crunch, munch, crunch,",
      "Wobbly watermelon for my lunch!"
    ]
  },
  {
    id: 'dinosaur',
    title: 'Dino the Dancer',
    emoji: '🦖',
    color: 'bg-bento-card-green',
    icon: 'Trees',
    text: [
      "Dino the Dinosaur, big and strong,",
      "He loves to dance all day long!",
      "Stomp your feet and wag your tail,",
      "Across the hills and through the vale.",
      "T-Rex, Stego, and Triceratops,",
      "Dancing until the music stops!"
    ]
  },
  {
    id: 'jcb',
    title: 'Jumping JCBs',
    emoji: '🚜',
    color: 'bg-bento-card-yellow',
    icon: 'Shovel',
    text: [
      "Yellow JCBs in a row,",
      "Scooping dirt wherever they go!",
      "Digging deep and lifting high,",
      "Pointing buckets to the sky.",
      "Vroom vroom, beep beep, working hard,",
      "Building a village in our yard!"
    ]
  },
  {
    id: 'sheep',
    title: 'The Sleepy Sheep',
    emoji: '🐑',
    color: 'bg-white',
    icon: 'Cloud',
    text: [
      "One little sheep with wool so white,",
      "Going to sleep in the starry night.",
      "Baa baa, soft and deep,",
      "Close your eyes and go to sleep.",
      "Counting sheep over the wall,",
      "The sweetest dreams for one and all."
    ]
  },
  {
    id: 'animals',
    title: 'Animal Parade',
    emoji: '🦁',
    color: 'bg-bento-card-blue',
    icon: 'PawPrint',
    text: [
      "The lion says roar, the elephant says phew,",
      "The monkey says ooh-ooh, the cow says moo!",
      "They all join together in a happy line,",
      "Walking along and looking so fine.",
      "Big and small, short and tall,",
      "We love animals, one and all!"
    ]
  },
  {
    id: 'village',
    title: 'Little Village',
    emoji: '🏡',
    color: 'bg-bento-card-purple',
    icon: 'Home',
    text: [
      "A little village with houses so blue,",
      "A place for me and a place for you.",
      "Flowers in the garden, trees in the park,",
      "Smiling faces from dawn until dark.",
      "Hand in hand, let's play along,",
      "In our village where we belong!"
    ]
  }
];
