
import { Recipe } from '../types';

export const recipes: Recipe[] = [
  {
    id: '1',
    slug: 'classic-white-bread',
    title: 'Artisanal Classic White Bread',
    description: 'A foolproof recipe for soft, fluffy white bread with a golden, buttery crust. Perfect for sandwiches or simply toasted with a thick layer of jam.',
    category: 'Breads',
    prepTime: '20 mins',
    cookTime: '30 mins',
    servings: 12,
    image: 'https://picsum.photos/seed/bread/1200/800',
    rating: 4.8,
    reviewsCount: 124,
    featured: true,
    ingredients: [
      { amount: '3 cups', item: 'All-purpose flour' },
      { amount: '1/4 cup', item: 'Granulated sugar' },
      { amount: '1 packet', item: 'Active dry yeast' },
      { amount: '1 tsp', item: 'Salt' },
      { amount: '1 cup', item: 'Warm water (110°F)' },
      { amount: '1/4 cup', item: 'Melted butter' }
    ],
    instructions: [
      { number: 1, instruction: 'In a large bowl, dissolve sugar in warm water and sprinkle yeast over top. Let sit for 10 minutes until foamy.' },
      { number: 2, instruction: 'Stir in melted butter, salt, and flour one cup at a time until a dough forms.' },
      { number: 3, instruction: 'Knead dough on a floured surface for 8-10 minutes until smooth and elastic.' },
      { number: 4, instruction: 'Place in a greased bowl, cover, and let rise in a warm place for 1 hour or until doubled.' },
      { number: 5, instruction: 'Punch down dough and shape into a loaf. Place in a greased 9x5 inch loaf pan.' },
      { number: 6, instruction: 'Let rise again for 30 minutes. Bake at 375°F (190°C) for 30 minutes or until golden brown.' }
    ],
    comments: [
      { id: 'c1', author: 'Sarah J.', date: '2 days ago', rating: 5, text: 'This bread is amazing! My house smells like a bakery.' },
      { id: 'c2', author: 'Mike T.', date: '1 week ago', rating: 4, text: 'Great texture, but I might add a bit more salt next time.' }
    ]
  },
  {
    id: '2',
    slug: 'chocolate-chip-cookies',
    title: 'The Ultimate Chocolate Chip Cookies',
    description: 'Crispy edges, chewy centers, and pools of melted dark chocolate. These are the last chocolate chip cookie recipe you will ever need.',
    category: 'Desserts',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 24,
    image: 'https://picsum.photos/seed/cookies/1200/800',
    rating: 4.9,
    reviewsCount: 342,
    ingredients: [
      { amount: '1 cup', item: 'Unsalted butter, softened' },
      { amount: '3/4 cup', item: 'Brown sugar, packed' },
      { amount: '3/4 cup', item: 'Granulated sugar' },
      { amount: '2', item: 'Large eggs' },
      { amount: '2 tsp', item: 'Vanilla extract' },
      { amount: '2 1/4 cups', item: 'All-purpose flour' },
      { amount: '1 tsp', item: 'Baking soda' },
      { amount: '1/2 tsp', item: 'Sea salt' },
      { amount: '2 cups', item: 'Semi-sweet chocolate chips' }
    ],
    instructions: [
      { number: 1, instruction: 'Preheat oven to 375°F (190°C). Line baking sheets with parchment paper.' },
      { number: 2, instruction: 'Cream together butter and sugars until light and fluffy.' },
      { number: 3, instruction: 'Beat in eggs one at a time, then stir in the vanilla.' },
      { number: 4, instruction: 'Combine flour, baking soda, and salt; gradually blend into the creamed mixture.' },
      { number: 5, instruction: 'Fold in the chocolate chips by hand.' },
      { number: 6, instruction: 'Drop by rounded tablespoons onto prepared sheets. Bake for 8 to 10 minutes.' }
    ],
    comments: []
  },
  {
    id: '3',
    slug: 'banana-nut-bread',
    title: 'Moist Banana Nut Bread',
    description: 'A classic comfort food. This recipe uses overripe bananas for maximum sweetness and toasted walnuts for a satisfying crunch.',
    category: 'Breakfast',
    prepTime: '15 mins',
    cookTime: '60 mins',
    servings: 10,
    image: 'https://picsum.photos/seed/banana/1200/800',
    rating: 4.7,
    reviewsCount: 89,
    ingredients: [
      { amount: '3', item: 'Ripe bananas, mashed' },
      { amount: '1/3 cup', item: 'Melted butter' },
      { amount: '3/4 cup', item: 'Sugar' },
      { amount: '1', item: 'Egg, beaten' },
      { amount: '1 tsp', item: 'Vanilla extract' },
      { amount: '1 tsp', item: 'Baking soda' },
      { amount: 'Pinch', item: 'Salt' },
      { amount: '1 1/2 cups', item: 'All-purpose flour' },
      { amount: '1/2 cup', item: 'Chopped walnuts' }
    ],
    instructions: [
      { number: 1, instruction: 'Preheat oven to 350°F (175°C). Butter a 4x8 inch loaf pan.' },
      { number: 2, instruction: 'In a large bowl, mash the ripe bananas with a fork until smooth.' },
      { number: 3, instruction: 'Stir the melted butter into the mashed bananas.' },
      { number: 4, instruction: 'Mix in the sugar, egg, and vanilla extract. Sprinkle the baking soda and salt over the mixture and mix in.' },
      { number: 5, instruction: 'Add the flour last, mix until just combined. Fold in the walnuts.' },
      { number: 6, instruction: 'Pour batter into pan and bake for 1 hour. Cool before slicing.' }
    ],
    comments: []
  }
];
