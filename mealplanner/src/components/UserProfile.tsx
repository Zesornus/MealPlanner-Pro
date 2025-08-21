import React, { useState } from 'react';
import { UserProfile as UserProfileType, UserPreferences } from '../types';
import { User, Settings, Award, TrendingUp, Calendar, Star, Edit, Save, X } from 'lucide-react';

interface UserProfileProps {
  profile: UserProfileType;  //Current user profile name goal and etc
  preferences: UserPreferences; // Current preferences  diet allergies cuisines
  onProfileUpdate: (profile: UserProfileType) => void; // callback to persist profile changes
  onPreferencesUpdate: (preferences: UserPreferences) => void; // callback to persist preferences
}

export function UserProfile({ profile, preferences, onProfileUpdate, onPreferencesUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false); // toggle between view and edit modes
  const [editedProfile, setEditedProfile] = useState(profile); // local editable copies we only push to parent on save
  const [editedPreferences, setEditedPreferences] = useState(preferences);

  //save push local state up via callbacks then exit edit mode
  const handleSave = () => {
    onProfileUpdate(editedProfile);
    onPreferencesUpdate(editedPreferences);
    setIsEditing(false);
  };

  //Cancel discard local edits by resetting from props
  const handleCancel = () => {
    setEditedProfile(profile);
    setEditedPreferences(preferences);
    setIsEditing(false);
  };

  //Preferences helpers
  const addDietaryRestriction = (restriction: string) => {
    if (!editedPreferences.dietaryRestrictions.includes(restriction)) {
      setEditedPreferences({
        ...editedPreferences,
        dietaryRestrictions: [...editedPreferences.dietaryRestrictions, restriction]
      });
    }
  };

  const removeDietaryRestriction = (restriction: string) => {
    setEditedPreferences({
      ...editedPreferences,
      dietaryRestrictions: editedPreferences.dietaryRestrictions.filter(r => r !== restriction)
    });
  };

  const addAllergy = (allergy: string) => {
    if (!editedPreferences.allergies.includes(allergy)) {
      setEditedPreferences({
        ...editedPreferences,
        allergies: [...editedPreferences.allergies, allergy]
      });
    }
  };

  const removeAllergy = (allergy: string) => {
    setEditedPreferences({
      ...editedPreferences,
      allergies: editedPreferences.allergies.filter(a => a !== allergy)
    });
  };

  const addCuisinePreference = (cuisine: string) => {
    if (!editedPreferences.cuisinePreferences.includes(cuisine)) {
      setEditedPreferences({
        ...editedPreferences,
        cuisinePreferences: [...editedPreferences.cuisinePreferences, cuisine]
      });
    }
  };

  const removeCuisinePreference = (cuisine: string) => {
    setEditedPreferences({
      ...editedPreferences,
      cuisinePreferences: editedPreferences.cuisinePreferences.filter(c => c !== cuisine)
    });
  };

  //common quick pick lists for chips 
  const commonDietaryRestrictions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Low-Carb'];
  const commonAllergies = ['Nuts', 'Shellfish', 'Eggs', 'Soy', 'Fish', 'Wheat', 'Sesame'];
  const commonCuisines = ['Italian', 'Mexican', 'Asian', 'American', 'Mediterranean', 'Indian', 'French', 'Thai'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account and preferences</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Edit className="h-4 w-4" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCancel}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Save</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <User className="h-12 w-12 text-white" />
                )}
              </div>
              
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
                    placeholder="Your name"
                  />
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
                    placeholder="Your email"
                  />
                  <input
                    type="url"
                    value={editedProfile.avatar || ''}
                    onChange={(e) => setEditedProfile({ ...editedProfile, avatar: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
                    placeholder="Avatar URL (optional)"
                  />
                </div>
              ) : (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{profile.name}</h2>
                  <p className="text-gray-600">{profile.email}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Member since {new Date(profile.joinDate).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{profile.totalRecipes}</div>
                <div className="text-sm text-gray-600">Recipes</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{profile.totalMealsPlanned}</div>
                <div className="text-sm text-gray-600">Meals Planned</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{profile.cookingStreak}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{profile.achievements.length}</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
            </div>

            {/* Achievements */}
            {profile.achievements.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span>Achievements</span>
                </h3>
                <div className="space-y-2">
                  {profile.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-yellow-50 rounded-lg">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm text-gray-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preferences */}
        <div className="lg:col-span-2 space-y-6">
          {/* Dietary Restrictions */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Dietary Restrictions</h3>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {editedPreferences.dietaryRestrictions.map(restriction => (
                  <span
                    key={restriction}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                  >
                    <span>{restriction}</span>
                    {isEditing && (
                      <button
                        onClick={() => removeDietaryRestriction(restriction)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <div className="flex flex-wrap gap-2">
                  {commonDietaryRestrictions
                    .filter(restriction => !editedPreferences.dietaryRestrictions.includes(restriction))
                    .map(restriction => (
                      <button
                        key={restriction}
                        onClick={() => addDietaryRestriction(restriction)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + {restriction}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Allergies */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Allergies</h3>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {editedPreferences.allergies.map(allergy => (
                  <span
                    key={allergy}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                  >
                    <span>{allergy}</span>
                    {isEditing && (
                      <button
                        onClick={() => removeAllergy(allergy)}
                        className="text-orange-500 hover:text-orange-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <div className="flex flex-wrap gap-2">
                  {commonAllergies
                    .filter(allergy => !editedPreferences.allergies.includes(allergy))
                    .map(allergy => (
                      <button
                        key={allergy}
                        onClick={() => addAllergy(allergy)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + {allergy}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Cuisine Preferences */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cuisine Preferences</h3>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {editedPreferences.cuisinePreferences.map(cuisine => (
                  <span
                    key={cuisine}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    <span>{cuisine}</span>
                    {isEditing && (
                      <button
                        onClick={() => removeCuisinePreference(cuisine)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <div className="flex flex-wrap gap-2">
                  {commonCuisines
                    .filter(cuisine => !editedPreferences.cuisinePreferences.includes(cuisine))
                    .map(cuisine => (
                      <button
                        key={cuisine}
                        onClick={() => addCuisinePreference(cuisine)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + {cuisine}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Other Preferences */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cooking Preferences</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cooking Time</label>
                {isEditing ? (
                  <select
                    value={editedPreferences.cookingTime}
                    onChange={(e) => setEditedPreferences({ 
                      ...editedPreferences, 
                      cookingTime: e.target.value as UserPreferences['cookingTime']
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="quick">Quick (&lt; 30 min)</option>
                    <option value="medium">Medium (30-60 min)</option>
                    <option value="long">Long (&gt; 60 min)</option>
                  </select>
                ) : (
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-700 capitalize">
                    {preferences.cookingTime}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Skill Level</label>
                {isEditing ? (
                  <select
                    value={editedPreferences.skillLevel}
                    onChange={(e) => setEditedPreferences({ 
                      ...editedPreferences, 
                      skillLevel: e.target.value as UserPreferences['skillLevel']
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                ) : (
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-700 capitalize">
                    {preferences.skillLevel}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Serving Size</label>
                {isEditing ? (
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={editedPreferences.servingSize}
                    onChange={(e) => setEditedPreferences({ 
                      ...editedPreferences, 
                      servingSize: parseInt(e.target.value) || 1
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-700">
                    {preferences.servingSize} people
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}