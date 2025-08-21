import React, { useState, useEffect } from 'react'; //import react and hooks
import { GroceryItem, MealPlan, Recipe } from '../types'; //Import app data
import { ShoppingCart, Check, Plus, Trash2, Download, Share } from 'lucide-react'; //import icons from lucid react used in buttons
import { generateGroceryList } from '../utils/groceryUtils'; //import utitliy function to generate grocery items

//Define props for this component
interface GroceryListProps {
  mealPlans: MealPlan[]; //list 
  recipes: Recipe[];
}

//Main grocery list component 
export function GroceryList({ mealPlans, recipes }: GroceryListProps) {
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>([]); // state to track items automatically generated 
  const [customItems, setCustomItems] = useState<GroceryItem[]>([]); //State to track user added customer grocery 
  const [newItemName, setNewItemName] = useState(''); //Input box value for adding a new custom item
  const [selectedWeek, setSelectedWeek] = useState(() => {  //Selected week
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    return startOfWeek.toISOString().split('T')[0];
  });

  // re generate grocery list whenever meals or recipes changes
  useEffect(() => {
    const weekStart = new Date(selectedWeek);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6); //one week range

    //filters meal plans by week
    const weekMealPlans = mealPlans.filter(plan => {
      const planDate = new Date(plan.date);
      return planDate >= weekStart && planDate <= weekEnd;
    });

    //Generates grocery list items from these meal plans and recipes
    const generatedItems = generateGroceryList(weekMealPlans, recipes);
    setGroceryItems(generatedItems);
  }, [mealPlans, recipes, selectedWeek]);

  //combine generated and custom lines
  const allItems = [...groceryItems, ...customItems];
  const completedItems = allItems.filter(item => item.completed); // split into completed vs pending items
  const pendingItems = allItems.filter(item => !item.completed);

  //Toggle completion of any item if it is done or not
  const toggleItemComplete = (itemId: string) => {
    const updateItems = (items: GroceryItem[]) =>
      items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      );

    setGroceryItems(updateItems); // Updating both lists
    setCustomItems(updateItems);
  };

  //Adds new custom item
  const addCustomItem = () => {
    if (!newItemName.trim()) return; // it will ignore blank inputs

    const newItem: GroceryItem = {
      id: `custom-${Date.now()}`,  // Unique ID
      name: newItemName.trim(),
      amount: 1,
      unit: 'item',
      category: 'other',
      completed: false,
    };

    setCustomItems([...customItems, newItem]);
    setNewItemName(''); //reset input
  };

  //removes the item ID
  const removeCustomItem = (itemId: string) => {
    setCustomItems(customItems.filter(item => item.id !== itemId));
  };

  //export list as text file
  const exportList = () => {
    const listText = allItems
      .map(item => `${item.completed ? '✓' : '☐'} ${item.amount} ${item.unit} ${item.name}`)
      .join('\n');

    const blob = new Blob([listText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grocery=list-${selectedWeek}.txt`; //file name
    a.click();
    URL.revokeObjectURL(url);
  };

  //Share list using browsers native 
  const shareList = async () => {
    const listText = allItems
      .map(item => `${item.completed ? '✓' : '☐'} ${item.amount} ${item.unit} ${item.name}`)
      .join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Grocery List',
          text: listText,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(listText);
      alert('Grocery list copied to clipboard!');
    }
  };

  // categories grouped by
  const categories = ['produces', 'meat', 'dairy', 'pantry', 'bakery', 'other'];
  const groupedItems = categories.reduce((acc, category) => {
    acc[category] = pendingItems.filter(item => item.category === category);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  // progress percentage
  const progress = allItems.length > 0 ? (completedItems.length / allItems.length) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <ShoppingCart className="h-8 w-8 text-blue-500" />
            <span>Grocery List</span>
          </h1>
          <p className="text-gray-600 mt-1">Generated from your meal plans</p>
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={exportList}
            className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button
            onClick={shareList}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Share className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Shopping Progress</h2>
          <span className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="h-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>{completedItems.length} completed</span>
          <span>{pendingItems.length} remaining</span>
        </div>
      </div>

      {/* Add Custom Item */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Custom Item</h3>
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCustomItem()}
            placeholder="Add custom grocery item..."
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={addCustomItem}
            className="flex items-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Grocery Items by Category */}
      <div className="space-y-6">
        {categories.map(category => {
          const categoryItems = groupedItems[category];
          if (categoryItems.length === 0) return null;

          return (
            <div key={category} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize flex items-center space-x-2">
                <span className="text-2xl">
                  {category === 'produce' && '🥬'}
                  {category === 'meat' && '🥩'}
                  {category === 'dairy' && '🥛'}
                  {category === 'pantry' && '🥫'}
                  {category === 'bakery' && '🍞'}
                  {category === 'other' && '🛒'}
                </span>
                <span>{category}</span>
                <span className="text-sm text-gray-500">({categoryItems.length})</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {categoryItems.map(item => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                      item.completed
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleItemComplete(item.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          item.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        {item.completed && <Check className="h-3 w-3" />}
                      </button>
                      <div className={item.completed ? 'line-through' : ''}>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-gray-500">
                          {item.amount} {item.unit}
                          {item.recipeSource && (
                            <span className="ml-2 text-blue-500">• {item.recipeSource}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {item.id.startsWith('custom-') && (
                      <button
                        onClick={() => removeCustomItem(item.id)}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completed Items */}
      {completedItems.length > 0 && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Check className="h-5 w-5 text-green-500" />
            <span>Completed Items ({completedItems.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {completedItems.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg bg-green-50 border border-green-200"
              >
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleItemComplete(item.id)}
                    className="w-6 h-6 rounded-full bg-green-500 border-green-500 text-white flex items-center justify-center"
                  >
                    <Check className="h-3 w-3" />
                  </button>
                  <div className="line-through text-green-800">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-green-600">
                      {item.amount} {item.unit}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {allItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No grocery items</h3>
            <p className="text-gray-500">
              Plan some meals to generate your grocery list automatically
            </p>
          </div>
        </div>
      )}
    </div>
  );
}