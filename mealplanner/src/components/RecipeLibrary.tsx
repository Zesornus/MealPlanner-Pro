import React, { useState } from 'react';
import { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';
import { RecipeForm } from './RecipeForm'; 
import { Search, Filter, Plus, Grid, List } from 'lucide-react';  //icons

interface RecipeLibraryProps {
  recipes: Recipe[];     //all recipes available 
  onRecipeAdd: (recipe: Omit<Recipe, 'id'>) => void;  // create new recipe
  onRecipeEdit: (recipe: Recipe) => void; // update existing recipe 
  onRecipeDelete: (recipeId: string) => void; //remove a recipe
  onRecipe?: (recipe: Recipe) => void; // optional thing where is selecting for planner
  showSelectMode?: boolean; // if true hide edit or delete it 
}

export function RecipeLibrary({ 
  recipes, 
  onRecipeAdd, 
  onRecipeEdit, 
  onRecipeDelete, 
  onRecipeSelect,
  showSelectMode = false 
}: RecipeLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');    //text filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all'); // category filter
  const [showForm, setShowForm] = useState(false);  // show,hide , create or edit form
  const [editingRecipe, setEditingRecipe] = useState<Recipe | undefined>(); // which recipe is being edited
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid'); // card layout vs list layout

  // available categories to filter
  const categories = ['all', 'breaksfast', 'lunch', 'dinner', 'snack'];

  //apply search + category filters
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // save handler for form decides add vs edit 
  const handleSaveRecipe = (recipeData: Omit<Recipe, 'id'>) => {
    if (editingRecipe) {
      onRecipeEdit({ ...recipeData, id: editingRecipe.id }); // editing keep the same 
    } else {
      onRecipeAdd(recipeData);
    }
    setShowForm(false);
    setEditingRecipe(undefined);
  };

  //Open form in edit mode with selected recipe
  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  //Close the form without saving
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingRecipe(undefined);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recipe Library</h1>
          <p className="text-gray-600 mt-1">Manage your collection of recipes</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add Recipe</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Recipe Grid/List */}
      {filteredRecipes.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }>
          {filteredRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onEdit={handleEditRecipe}
              onDelete={onRecipeDelete}
              onSelect={showSelectMode ? onRecipeSelect : undefined}
              showActions={true}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🍽️</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No recipes found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Start building your recipe collection'
              }
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium"
            >
              <Plus className="h-4 w-4" />
              <span>Add Your First Recipe</span>
            </button>
          </div>
        </div>
      )}

      {/* Recipe Form Modal */}
      {showForm && (
        <RecipeForm
          recipe={editingRecipe}
          onSave={handleSaveRecipe}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}