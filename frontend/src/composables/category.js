import axiosClient from '@/api/axiosClient'

export function useCategory() {
  async function getAllCategories(){
    try {
          const res = await axiosClient.get('/admin/categories')
            console.log("Categories récupérées:", res.data);
          return res.data
    } catch (error) {
        console.error("Erreur lors de la récupération des catégories :", error.message);
    }
      
    }

    async function createCategory(data){
        try {
              const res = await axiosClient.post('/admin/categories',data)
              console.log(res.data);
              
              if(res.data){
                return res.data
              }
        } catch (error) {
            console.error("Erreur lors de la création d'un categories");
            
        }
    }

    async function updateCategory(data){
        try {
              const res = await axiosClient.put(`/admin/categories`,data)
              if(res.data){
                    return res.data}
          
            }catch (error) {
                console.error("Erreur lors de la mise à jour d'une catégorie");
            }
    }

    async function categoryDelet(id){
        try {
              const res = await axiosClient.delete(`/admin/categories/${id}`)
             

              }catch (error) {
                  console.error("Erreur lors de la suppression d'une catégorie");
              }
            }

    return{
        getAllCategories,
        createCategory,
        updateCategory,
       categoryDelet
    }
}