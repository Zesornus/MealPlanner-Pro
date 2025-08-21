import { GroceryItem, MealPlan, Recipe, Ingredient } from '../types';

export function generateGroceryList(mealPlans: MealPlan[], recipes: Recipe[]): GroceryItem[] {
  const ingredientMap = new Map<string, GroceryItem>();

  mealPlans.forEach(plan => {
    Object.values(plan.meals).forEach(meal => {
      if (meal) {
        const recipe = recipes.find(r => r.id === meal.id) || meal;
        
        recipe.ingredients.forEach(ingredient => {
          const key = `${ingredient.name.toLowerCase()}-${ingredient.unit}`;
          
          if (ingredientMap.has(key)) {
            const existing = ingredientMap.get(key)!;
            existing.amount += ingredient.amount;
            if (existing.recipeSource && !existing.recipeSource.includes(recipe.name)) {
              existing.recipeSource += `, ${recipe.name}`;
            }
          } else {
            ingredientMap.set(key, {
              id: `grocery-${Date.now()}-${Math.random()}`,
              name: ingredient.name,
              amount: ingredient.amount,
              unit: ingredient.unit,
              category: ingredient.category,
              completed: false,
              recipeSource: recipe.name
            });
          }
        });
      }
    });
  });

  return Array.from(ingredientMap.values()).sort((a, b) => {
    // Sort by category first, then by name
    if (a.category !== b.category) {
      const categoryOrder = ['produce', 'meat', 'dairy', 'pantry', 'bakery', 'other'];
      return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    }
    return a.name.localeCompare(b.name);
  });
}

export function consolidateIngredients(ingredients: Ingredient[]): Ingredient[] {
  const consolidated = new Map<string, Ingredient>();

  ingredients.forEach(ingredient => {
    const key = `${ingredient.name.toLowerCase()}-${ingredient.unit}`;
    
    if (consolidated.has(key)) {
      const existing = consolidated.get(key)!;
      existing.amount += ingredient.amount;
    } else {
      consolidated.set(key, { ...ingredient });
    }
  });

  return Array.from(consolidated.values());
}

export function categoriseIngredient(ingredientName: string): string {
  const name = ingredientName.toLowerCase();
  
  // Produce
  if (name.includes('lettuce') || name.includes('tomato') || name.includes('onion') || 
      name.includes('garlic') || name.includes('pepper') || name.includes('carrot') ||
      name.includes('celery') || name.includes('spinach') || name.includes('broccoli') ||
      name.includes('cucumber') || name.includes('avocado') || name.includes('apple') ||
      name.includes('banana') || name.includes('lemon') || name.includes('lime') ||
      name.includes('herb') || name.includes('basil') || name.includes('parsley')) {
    return 'produce';
  }
  
  // Meat
  if (name.includes('chicken') || name.includes('beef') || name.includes('pork') ||
      name.includes('fish') || name.includes('salmon') || name.includes('turkey') ||
      name.includes('bacon') || name.includes('sausage') || name.includes('ham')) {
    return 'meat';
  }
  
  // Dairy
  if (name.includes('milk') || name.includes('cheese') || name.includes('butter') ||
      name.includes('cream') || name.includes('yogurt') || name.includes('egg')) {
    return 'dairy';
  }
  
  // Bakery
  if (name.includes('bread') || name.includes('roll') || name.includes('bagel') ||
      name.includes('tortilla') || name.includes('bun')) {
    return 'bakery';
  }
  
  // Default to pantry
  return 'pantry';
}

export function formatGroceryAmount(amount: number, unit: string): string {
  if (amount === Math.floor(amount)) {
    return `${amount} ${unit}${amount !== 1 ? 's' : ''}`;
  }
  
  // Handle fractions
  if (amount < 1) {
    const fraction = amount;
    if (fraction === 0.25) return `1/4 ${unit}`;
    if (fraction === 0.33) return `1/3 ${unit}`;
    if (fraction === 0.5) return `1/2 ${unit}`;
    if (fraction === 0.67) return `2/3 ${unit}`;
    if (fraction === 0.75) return `3/4 ${unit}`;
  }
  
  return `${amount} ${unit}${amount !== 1 ? 's' : ''}`;
}

export function exportGroceryList(items: GroceryItem[], format: 'text' | 'json' = 'text'): string {
  if (format === 'json') {
    return JSON.stringify(items, null, 2);
  }
  
  const categories = ['produce', 'meat', 'dairy', 'pantry', 'bakery', 'other'];
  let output = 'GROCERY LIST\n\n';
  
  categories.forEach(category => {
    const categoryItems = items.filter(item => item.category === category);
    if (categoryItems.length > 0) {
      output += `${category.toUpperCase()}\n`;
      categoryItems.forEach(item => {
        const status = item.completed ? '✓' : '☐';
        output += `${status} ${formatGroceryAmount(item.amount, item.unit)} ${item.name}\n`;
      });
      output += '\n';
    }
  });
  
  return output;
}

export function importGroceryList(text: string): GroceryItem[] {
  const lines = text.split('\n').filter(line => line.trim());
  const items: GroceryItem[] = [];
  let currentCategory = 'other';
  
  lines.forEach(line => {
    const trimmed = line.trim();
    
    // Check if it's a category header
    if (trimmed.toUpperCase() === trimmed && !trimmed.includes('☐') && !trimmed.includes('✓')) {
      currentCategory = trimmed.toLowerCase();
      return;
    }
    
    // Parse item line
    const completed = trimmed.startsWith('✓');
    const itemText = trimmed.replace(/^[☐✓]\s*/, '');
    
    if (itemText) {
      // Try to parse amount and unit
      const match = itemText.match(/^(\d+(?:\.\d+)?|\d+\/\d+)\s+(\w+)\s+(.+)$/);
      
      if (match) {
        const [, amountStr, unit, name] = match;
        let amount = parseFloat(amountStr);
        
        // Handle fractions
        if (amountStr.includes('/')) {
          const [num, den] = amountStr.split('/').map(Number);
          amount = num / den;
        }
        
        items.push({
          id: `imported-${Date.now()}-${Math.random()}`,
          name: name.trim(),
          amount,
          unit: unit.replace(/s$/, ''), // Remove plural
          category: currentCategory,
          completed
        });
      } else {
        // Fallback for items without clear amount/unit
        items.push({
          id: `imported-${Date.now()}-${Math.random()}`,
          name: itemText,
          amount: 1,
          unit: 'item',
          category: currentCategory,
          completed
        });
      }
    }
  });
  
  return items;
}