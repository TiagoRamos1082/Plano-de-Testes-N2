import Category from "./category/categoryModel.js";
import Comment from "./comment/commentModel.js";
import Favorite from "./favorite/favoriteModel.js";
import Ingredient from "./ingredient/ingredientModel.js";
import Like from "./like/likeModels.js";
import Recipe from "./recipe/recipeModel.js";
import RecipeCategory from "./recipeCategory/recipeCategoryModel.js";
import RecipeImage from "./recipeImage/recipeImage.js";
import RecipeIngredient from "./recipeIngredient/recipeIngredient.js";
import User from "./user/userModel.js";

// Category
// Comment
// Favorite
// Ingredient
// Like
// Recipe
// RecipeCategory
// RecipeImage
// RecipeIngredients
// User

// USER 1: N RECIPE
User.hasMany(Recipe, { foreignKey: 'user_id' });

// USER 1:N FAVORITE
User.belongsToMany(Recipe, { through: Favorite, foreignKey: 'user_id', otherKey: 'recipe_id' });

// USER 1:N COMMENT
User.hasMany(Comment, { foreignKey: 'user_id' });

//USER 1:N LIKE 
User.belongsToMany(Recipe, { through: Like, foreignKey: 'user_id', otherKey: 'recipe_id' });

// RECIPE N:1 USER
Recipe.belongsTo(User, { foreignKey: 'user_id' });

// RECIPE 1:N FAVORITE
Recipe.belongsToMany(User, { through: Favorite, foreignKey: 'recipe_id', otherKey: 'user_id' });

// RECIPE 1:N COMMENT
Recipe.hasMany(Comment, { foreignKey: 'recipe_id' });

// RECIPE 1:N LIKE
Recipe.belongsToMany(User, { through: Like, foreignKey: 'recipe_id', otherKey: 'user_id' });

// RECIPE 1:N RECIPE_IMAGE
Recipe.hasMany(RecipeImage, { foreignKey: 'recipe_id' });

//RECIPE 1:N RECIPE_INGREDIENT
Recipe.hasMany(RecipeIngredient, { foreignKey: 'recipe_id' });

//RECIPE 1:N RECIPE_CATEGORY
Recipe.belongsToMany(Category, { through: RecipeCategory, foreignKey: 'recipe_id', otherKey: 'category_id' });

//RECIPE_IMAGE N:1 RECIPE
RecipeImage.belongsTo(Recipe, { foreignKey: 'recipe_id' });

//INGREDIENT 1:N RECIPE_INGREDIENT
Ingredient.hasMany(RecipeIngredient, { foreignKey: 'ingredient_id' });

// CATEGORY 1:N RECIPE_CATEGORY
Category.belongsToMany(Recipe, { through: RecipeCategory, foreignKey: 'category_id', otherKey: 'recipe_id' });

//COMMENT N:1 USER
Comment.belongsTo(User, { foreignKey: 'user_id' });

//COMMENT N:1 RECIPE
Comment.belongsTo(Recipe, { foreignKey: 'recipe_id' });

//RECIPE_INGREDIENT N:1 RECIPE
RecipeIngredient.belongsTo(Recipe, { foreignKey: 'recipe_id' });

//RECIPE_INGREDIENT N:1 INGREDIENT
RecipeIngredient.belongsTo(Ingredient, { foreignKey: 'ingredient_id' });