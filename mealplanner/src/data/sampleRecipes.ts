import { Recipe } from '../types';

export const sampleRecipes: Recipe[] = [
  // Breakfast Recipes
  {
    id: '1',
    name: 'Avocado Toast',
    description: 'Creamy avocado on toasted sourdough with a sprinkle of everything seasoning',
    category: 'breakfast',
    prepTime: 5,
    cookTime: 2,
    servings: 2,
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '1', name: 'sourdough bread', amount: 2, unit: 'slices', category: 'bakery' },
      { id: '2', name: 'avocado', amount: 1, unit: 'large', category: 'produce' },
      { id: '3', name: 'everything seasoning', amount: 1, unit: 'tsp', category: 'pantry' },
      { id: '4', name: 'lime juice', amount: 1, unit: 'tbsp', category: 'produce' }
    ],
    instructions: [
      'Toast bread slices until golden brown',
      'Mash avocado with lime juice and salt',
      'Spread avocado mixture on toast',
      'Sprinkle with everything seasoning'
    ],
    nutrition: { calories: 280, protein: 8, carbs: 32, fat: 16 }
  },
  {
    id: '2',
    name: 'Fluffy Pancakes',
    description: 'Light and fluffy buttermilk pancakes with maple syrup',
    category: 'breakfast',
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    image: 'https://images.pexels.com/photos/1776618/pexels-photo-1776618.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '5', name: 'all-purpose flour', amount: 2, unit: 'cups', category: 'pantry' },
      { id: '6', name: 'buttermilk', amount: 1.5, unit: 'cups', category: 'dairy' },
      { id: '7', name: 'eggs', amount: 2, unit: 'large', category: 'dairy' },
      { id: '8', name: 'baking powder', amount: 2, unit: 'tsp', category: 'pantry' },
      { id: '9', name: 'sugar', amount: 2, unit: 'tbsp', category: 'pantry' },
      { id: '10', name: 'butter', amount: 3, unit: 'tbsp', category: 'dairy' }
    ],
    instructions: [
      'Mix dry ingredients in a large bowl',
      'Whisk together wet ingredients separately',
      'Combine wet and dry ingredients until just mixed',
      'Cook on griddle until bubbles form, then flip',
      'Serve hot with maple syrup'
    ],
    nutrition: { calories: 320, protein: 12, carbs: 45, fat: 10 }
  },
  {
    id: '3',
    name: 'Greek Yogurt Parfait',
    description: 'Layered Greek yogurt with fresh berries and granola',
    category: 'breakfast',
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    image: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '11', name: 'Greek yogurt', amount: 1, unit: 'cup', category: 'dairy' },
      { id: '12', name: 'mixed berries', amount: 0.5, unit: 'cup', category: 'produce' },
      { id: '13', name: 'granola', amount: 0.25, unit: 'cup', category: 'pantry' },
      { id: '14', name: 'honey', amount: 1, unit: 'tbsp', category: 'pantry' }
    ],
    instructions: [
      'Layer half the yogurt in a glass',
      'Add half the berries and granola',
      'Repeat layers',
      'Drizzle with honey on top'
    ],
    nutrition: { calories: 250, protein: 20, carbs: 35, fat: 6 }
  },

  // Lunch Recipes
  {
    id: '4',
    name: 'Chicken Caesar Salad',
    description: 'Fresh romaine lettuce with grilled chicken, parmesan, and caesar dressing',
    category: 'lunch',
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '15', name: 'chicken breast', amount: 2, unit: 'large', category: 'meat' },
      { id: '16', name: 'romaine lettuce', amount: 1, unit: 'head', category: 'produce' },
      { id: '17', name: 'parmesan cheese', amount: 0.5, unit: 'cup', category: 'dairy' },
      { id: '18', name: 'caesar dressing', amount: 0.25, unit: 'cup', category: 'pantry' },
      { id: '19', name: 'croutons', amount: 1, unit: 'cup', category: 'pantry' }
    ],
    instructions: [
      'Season and grill chicken breast until cooked through',
      'Let chicken rest, then slice',
      'Chop romaine lettuce and place in large bowl',
      'Add sliced chicken, croutons, and parmesan',
      'Toss with caesar dressing and serve'
    ],
    nutrition: { calories: 420, protein: 35, carbs: 12, fat: 26 }
  },
  {
    id: '5',
    name: 'Turkey Club Sandwich',
    description: 'Classic triple-decker sandwich with turkey, bacon, lettuce, and tomato',
    category: 'lunch',
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    image: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '20', name: 'white bread', amount: 6, unit: 'slices', category: 'bakery' },
      { id: '21', name: 'turkey breast', amount: 8, unit: 'oz', category: 'meat' },
      { id: '22', name: 'bacon', amount: 6, unit: 'strips', category: 'meat' },
      { id: '23', name: 'lettuce', amount: 4, unit: 'leaves', category: 'produce' },
      { id: '24', name: 'tomato', amount: 1, unit: 'large', category: 'produce' },
      { id: '25', name: 'mayonnaise', amount: 3, unit: 'tbsp', category: 'pantry' }
    ],
    instructions: [
      'Toast bread slices until golden',
      'Cook bacon until crispy',
      'Slice tomato into thick slices',
      'Spread mayo on toast',
      'Layer turkey, bacon, lettuce, and tomato',
      'Stack into triple-decker and secure with toothpicks'
    ],
    nutrition: { calories: 520, protein: 32, carbs: 38, fat: 28 }
  },
  {
    id: '6',
    name: 'Quinoa Buddha Bowl',
    description: 'Nutritious bowl with quinoa, roasted vegetables, and tahini dressing',
    category: 'lunch',
    prepTime: 20,
    cookTime: 25,
    servings: 2,
    image: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '26', name: 'quinoa', amount: 1, unit: 'cup', category: 'pantry' },
      { id: '27', name: 'sweet potato', amount: 1, unit: 'medium', category: 'produce' },
      { id: '28', name: 'broccoli', amount: 1, unit: 'head', category: 'produce' },
      { id: '29', name: 'chickpeas', amount: 1, unit: 'can', category: 'pantry' },
      { id: '30', name: 'tahini', amount: 3, unit: 'tbsp', category: 'pantry' },
      { id: '31', name: 'lemon juice', amount: 2, unit: 'tbsp', category: 'produce' }
    ],
    instructions: [
      'Cook quinoa according to package directions',
      'Roast diced sweet potato and broccoli at 400°F for 20 minutes',
      'Drain and rinse chickpeas',
      'Make tahini dressing with tahini, lemon juice, and water',
      'Assemble bowls with quinoa, vegetables, and chickpeas',
      'Drizzle with tahini dressing'
    ],
    nutrition: { calories: 480, protein: 18, carbs: 65, fat: 16 }
  },

  // Dinner Recipes
  {
    id: '7',
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta with eggs, cheese, pancetta, and black pepper',
    category: 'dinner',
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '32', name: 'spaghetti', amount: 400, unit: 'g', category: 'pantry' },
      { id: '33', name: 'eggs', amount: 3, unit: 'large', category: 'dairy' },
      { id: '34', name: 'pecorino romano', amount: 1, unit: 'cup', category: 'dairy' },
      { id: '35', name: 'pancetta', amount: 150, unit: 'g', category: 'meat' },
      { id: '36', name: 'black pepper', amount: 1, unit: 'tsp', category: 'pantry' }
    ],
    instructions: [
      'Cook spaghetti in salted boiling water until al dente',
      'Dice and cook pancetta until crispy',
      'Whisk eggs with grated cheese and black pepper',
      'Drain pasta, reserving pasta water',
      'Toss hot pasta with pancetta and egg mixture',
      'Add pasta water as needed for creamy consistency'
    ],
    nutrition: { calories: 580, protein: 28, carbs: 72, fat: 18 }
  },
  {
    id: '8',
    name: 'Grilled Salmon with Asparagus',
    description: 'Fresh Atlantic salmon with roasted asparagus and lemon butter',
    category: 'dinner',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    image: 'https://images.pexels.com/photos/1409050/pexels-photo-1409050.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '37', name: 'salmon fillets', amount: 4, unit: 'pieces', category: 'meat' },
      { id: '38', name: 'asparagus', amount: 1, unit: 'lb', category: 'produce' },
      { id: '39', name: 'lemon', amount: 2, unit: 'medium', category: 'produce' },
      { id: '40', name: 'butter', amount: 4, unit: 'tbsp', category: 'dairy' },
      { id: '41', name: 'garlic', amount: 3, unit: 'cloves', category: 'produce' },
      { id: '42', name: 'olive oil', amount: 2, unit: 'tbsp', category: 'pantry' }
    ],
    instructions: [
      'Preheat grill to medium-high heat',
      'Season salmon with salt, pepper, and lemon juice',
      'Toss asparagus with olive oil, salt, and pepper',
      'Grill salmon 4-5 minutes per side',
      'Roast asparagus at 400°F for 12-15 minutes',
      'Make lemon butter with garlic and serve over salmon'
    ],
    nutrition: { calories: 380, protein: 35, carbs: 8, fat: 22 }
  },
  {
    id: '9',
    name: 'Beef Stir Fry',
    description: 'Tender beef strips with mixed vegetables in savory sauce',
    category: 'dinner',
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '43', name: 'beef sirloin', amount: 1, unit: 'lb', category: 'meat' },
      { id: '44', name: 'bell peppers', amount: 2, unit: 'medium', category: 'produce' },
      { id: '45', name: 'broccoli', amount: 1, unit: 'head', category: 'produce' },
      { id: '46', name: 'soy sauce', amount: 3, unit: 'tbsp', category: 'pantry' },
      { id: '47', name: 'ginger', amount: 1, unit: 'tbsp', category: 'produce' },
      { id: '48', name: 'garlic', amount: 3, unit: 'cloves', category: 'produce' },
      { id: '49', name: 'sesame oil', amount: 1, unit: 'tbsp', category: 'pantry' }
    ],
    instructions: [
      'Slice beef into thin strips',
      'Cut vegetables into bite-sized pieces',
      'Heat oil in wok or large skillet over high heat',
      'Stir-fry beef until browned, remove from pan',
      'Stir-fry vegetables until crisp-tender',
      'Return beef to pan, add sauce, and toss to combine'
    ],
    nutrition: { calories: 320, protein: 28, carbs: 15, fat: 16 }
  },
  {
    id: '10',
    name: 'Chicken Tikka Masala',
    description: 'Creamy tomato-based curry with tender chicken pieces',
    category: 'dinner',
    prepTime: 30,
    cookTime: 25,
    servings: 6,
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '50', name: 'chicken breast', amount: 2, unit: 'lbs', category: 'meat' },
      { id: '51', name: 'yogurt', amount: 1, unit: 'cup', category: 'dairy' },
      { id: '52', name: 'tomato sauce', amount: 1, unit: 'can', category: 'pantry' },
      { id: '53', name: 'heavy cream', amount: 0.5, unit: 'cup', category: 'dairy' },
      { id: '54', name: 'garam masala', amount: 2, unit: 'tsp', category: 'pantry' },
      { id: '55', name: 'onion', amount: 1, unit: 'large', category: 'produce' },
      { id: '56', name: 'ginger', amount: 1, unit: 'tbsp', category: 'produce' }
    ],
    instructions: [
      'Marinate chicken in yogurt and spices for 30 minutes',
      'Cook chicken pieces until golden, set aside',
      'Sauté onions until soft and golden',
      'Add ginger, garlic, and spices, cook 1 minute',
      'Add tomato sauce and simmer 10 minutes',
      'Stir in cream and chicken, simmer until heated through'
    ],
    nutrition: { calories: 420, protein: 32, carbs: 12, fat: 26 }
  },

  // Snack Recipes
  {
    id: '11',
    name: 'Trail Mix',
    description: 'Healthy mix of nuts, dried fruits, and dark chocolate',
    category: 'snack',
    prepTime: 5,
    cookTime: 0,
    servings: 8,
    image: 'https://images.pexels.com/photos/1295571/pexels-photo-1295571.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '57', name: 'almonds', amount: 1, unit: 'cup', category: 'pantry' },
      { id: '58', name: 'cashews', amount: 0.5, unit: 'cup', category: 'pantry' },
      { id: '59', name: 'dried cranberries', amount: 0.5, unit: 'cup', category: 'pantry' },
      { id: '60', name: 'dark chocolate chips', amount: 0.25, unit: 'cup', category: 'pantry' },
      { id: '61', name: 'pumpkin seeds', amount: 0.25, unit: 'cup', category: 'pantry' }
    ],
    instructions: [
      'Combine all ingredients in a large bowl',
      'Mix well to distribute evenly',
      'Store in airtight container',
      'Portion into small bags for easy snacking'
    ],
    nutrition: { calories: 180, protein: 6, carbs: 12, fat: 14 }
  },
  {
    id: '12',
    name: 'Hummus with Vegetables',
    description: 'Creamy homemade hummus with fresh vegetable sticks',
    category: 'snack',
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '62', name: 'chickpeas', amount: 1, unit: 'can', category: 'pantry' },
      { id: '63', name: 'tahini', amount: 2, unit: 'tbsp', category: 'pantry' },
      { id: '64', name: 'lemon juice', amount: 2, unit: 'tbsp', category: 'produce' },
      { id: '65', name: 'garlic', amount: 2, unit: 'cloves', category: 'produce' },
      { id: '66', name: 'carrots', amount: 2, unit: 'large', category: 'produce' },
      { id: '67', name: 'cucumber', amount: 1, unit: 'medium', category: 'produce' },
      { id: '68', name: 'bell pepper', amount: 1, unit: 'medium', category: 'produce' }
    ],
    instructions: [
      'Drain and rinse chickpeas',
      'Blend chickpeas, tahini, lemon juice, and garlic until smooth',
      'Add water as needed for desired consistency',
      'Cut vegetables into sticks',
      'Serve hummus with vegetable sticks'
    ],
    nutrition: { calories: 150, protein: 8, carbs: 18, fat: 6 }
  },
  {
    id: '13',
    name: 'Apple Slices with Peanut Butter',
    description: 'Crisp apple slices with natural peanut butter',
    category: 'snack',
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '69', name: 'apples', amount: 2, unit: 'medium', category: 'produce' },
      { id: '70', name: 'peanut butter', amount: 3, unit: 'tbsp', category: 'pantry' },
      { id: '71', name: 'cinnamon', amount: 0.25, unit: 'tsp', category: 'pantry' }
    ],
    instructions: [
      'Wash and core apples',
      'Slice apples into wedges',
      'Arrange on plate',
      'Serve with peanut butter for dipping',
      'Sprinkle with cinnamon if desired'
    ],
    nutrition: { calories: 220, protein: 8, carbs: 28, fat: 12 }
  },
  {
    id: '14',
    name: 'Energy Balls',
    description: 'No-bake energy balls with oats, dates, and almond butter',
    category: 'snack',
    prepTime: 15,
    cookTime: 0,
    servings: 12,
    image: 'https://images.pexels.com/photos/1028599/pexels-photo-1028599.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: [
      { id: '72', name: 'rolled oats', amount: 1, unit: 'cup', category: 'pantry' },
      { id: '73', name: 'dates', amount: 10, unit: 'pieces', category: 'pantry' },
      { id: '74', name: 'almond butter', amount: 3, unit: 'tbsp', category: 'pantry' },
      { id: '75', name: 'chia seeds', amount: 1, unit: 'tbsp', category: 'pantry' },
      { id: '76', name: 'vanilla extract', amount: 0.5, unit: 'tsp', category: 'pantry' }
    ],
    instructions: [
      'Soak dates in warm water for 10 minutes',
      'Drain dates and blend until smooth',
      'Mix oats, date paste, almond butter, and vanilla',
      'Add chia seeds and mix well',
      'Roll mixture into 12 balls',
      'Refrigerate for 30 minutes before serving'
    ],
    nutrition: { calories: 95, protein: 3, carbs: 14, fat: 4 }
  }
];