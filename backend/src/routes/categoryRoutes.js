const express = require('express');
const router= express.Router();
const { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');

//Route pour récupérer toutes les catégories
router.get('/', getAllCategories);

//Route pour récupérer une catégorie par son id
router.get('/:id', getCategoryById);

//Route pour créer une nouvelle catégorie
router.post('/', createCategory);

//Route pour mettre à jour une catégorie existante
router.put('/', updateCategory);

//Route pour supprimer une catégorie
router.delete('/:id', deleteCategory);

module.exports = router;