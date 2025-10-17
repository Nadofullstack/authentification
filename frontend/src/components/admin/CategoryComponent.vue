<script setup>
import { ref, onMounted } from 'vue'

import { useCategory } from '@/composables/category.js'

const {createCategory,getAllCategories,updateCategory,categoryDelet} = useCategory()

const Categories = ref([])
const form = ref({ id: null, title: '', description: '' })

// Charger les catégories
const fetchCategories = async () => {
  console.log('Récup des données... !!')
  const data = await getAllCategories();
  Categories.value = data.categories;

  console.log('Données récupérées :', Categories.value)
}

// Sauvegarder ou modifier
const saveCategory = async () => {
  if (form.value.id) {
    console.log('form id',form.value.id);
    // Modification
    const update = await updateCategory(form.value);
    console.log('update',update);
    if(update.success){
      fetchCategories();
      resetForm()
    }
  }else{

    const categoryData = await createCategory(form.value);
    console.log( "categoryData",categoryData);
    if(categoryData.success){
     fetchCategories();
      resetForm()
  }
   }
}

// Supprimer
const deleteCategory = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
    return;
  }
//récupère l'id pour la suppression
  console.log('Suppression de la catégorie avec l\'ID :', id);
  const categoryDelete = await categoryDelet(id);


   fetchCategories();


   
    }
  



// Éditer
const editCategory = (cat) => {
  form.value ={id:cat._id, title:cat.title, description:cat.description}


}


// Réinitialiser le formulaire
const resetForm = () => {
  form.value = { id: null, title: '', description: '' }
}

onMounted(fetchCategories)
</script>


<template>
  <div class="p-6 max-w-3xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Gestion des Catégories</h1>


    <form @submit.prevent="saveCategory" class="space-y-3 mb-6">
      <div>
        <label class="block font-semibold mb-1">Titre</label>
        <input
          v-model="form.title"
          type="text"
          placeholder="Nom de la catégorie"
          class="border rounded w-full p-2"
          required
        />
      </div>

      <div>
        <label class="block font-semibold mb-1">Description</label>
        <textarea
          v-model="form.description"
          placeholder="Brève description"
          class="border rounded w-full p-2"
        ></textarea>
      </div>

      <button
        type="submit"
        class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {{ form.id ? 'Modifier' : 'Ajouter' }}
      </button>
      <button
        v-if="form.id"
        @click="resetForm"
        type="button"
        class="ml-2 bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
      >
        Annuler
      </button>
    </form>

    <!-- ✅ Tableau des catégories -->
    <table class="w-full border">
      <thead class="bg-gray-100">
        <tr>
          <th class="border p-2 text-left">Titre</th>
          <th class="border p-2 text-left">Description</th>
          <th class="border p-2 text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cat in Categories" :key="cat._id" class="hover:bg-gray-50">
          <td class="border p-2">{{ cat.title }}</td>
          <td class="border p-2">{{ cat.description }}</td>
          <td class="border p-2 text-center">
            <button
              @click="editCategory(cat)"
              class="text-blue-600 hover:underline mr-3 cursor-pointer"
            >
              Modifier
            </button>
            <button
              @click="deleteCategory(cat._id)"
              class="text-red-600 hover:underline cursor-pointer"
            >
              Supprimer
            </button>
          </td>
        </tr>
        <tr v-if="!Categories.length">
          <td colspan="3" class="p-4 text-center text-gray-500">
            Aucune catégorie trouvée.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

