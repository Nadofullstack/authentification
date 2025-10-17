//importation du model Category
const { Categories } = require("../models/categoryModel");

//Méthode pour récupérer toutes les catégories
const getAllCategories = async (req, res) => {

    try{
        const categories = await Categories.find().sort({createdAt:-1});
        res.status(200).json({categories});
    }catch(error){
        res.status(500).json({message:"Erreur serveur lors de la récupération des catégories", error:error.message});
    }  
 
};

//Méthode pour récupérer une catégorie par son id

const getCategoryById = async (req, res) => {
  const { id } = req.params;
  res.json({ message: `Récupération de la catégorie avec l'id ${id}` });
};

//Méthode pour créer une nouvelle catégorie

const createCategory = async (req, res) => {
  try {
    console.log("'body", req.body);
    //on récupère les données du corps de la requête
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "Le titre est requis" });
    
    // Vérifier que si une categories avec le même titre  existe déjà
    const exist = await Categories.findOne({ title: title });
    if (exist)
        return res.status(400).json({ message: "Cette catégorie existe déjà" });
    

    const newCategory = await Categories.create({
      title,
      description,
    });
    res.json({
      message: `Création de la catégorie avec le titre ${title} et la description ${description}`,success:true
    });
  } catch (error) {
    res.status(500).json({message:"Erreur serveur lors de la création:", error:error.message});
  }
};

//Méthode pour mettre à jour une catégorie existante

const updateCategory = async (req, res) => {

  try {
    const {id, title, description } = req.body;
      if (!title) return res.status(400).json({ message: "Le titre est requis" });
  const updatedCategory = await Categories.findByIdAndUpdate(
    {_id: id},
    { title, description },
   
  );
  res.status(200).json({
    message: `Mise à jour de la catégorie le titre ${title} et la description ${description}`,success:true
  });
  } catch (error) {
        res.status(500).json({message:"Erreur serveur lors de la misr en jour:", error:error.message});
  }
  
};

//Méthode pour supprimer une catégorie
const deleteCategory = async (req, res) => {
try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "L'id est requis" });
  const deletedCategory = await Categories.findByIdAndDelete({ _id: id });
  res.status(200).json({ message: `Suppression de la catégorie avec l'id ${id}`,success:true });
} catch (error) {
    res.status(500).json({message:"Erreur serveur lors de la suppression:", error:error.message});
}
};

module.exports = {
  //exportation des méthodes
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};
