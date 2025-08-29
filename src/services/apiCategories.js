import supabase from "./supabase";

export async function getCategories() {
  const { data, error } = await supabase.from("category").select("*");

  if (error) {
    console.error(error);
    throw new Error("Categories could not be loaded");
  }

  return data;
}

export async function getCategoriesCb() {
  const { data, error } = await supabase.from("category").select("*");

  if (error) {
    console.error(error);
    throw new Error("Categories could not be loaded");
  }

  return data;
}

export async function createEditCategory(newCategory, id) {
  // 1. Create/edit Category
  let query = supabase.from("category");

  // A) CREATE
  if (!id) query = query.insert([{ ...newCategory }]);

  // B) EDIT
  if (id) query = query.update({ ...newCategory }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Category could not be created");
  }
  // 2. Upload image
  // 3. Delete the Category IF there was an error uplaoding image
  return data;
}

export async function deleteCategory(id) {
  const { data, error } = await supabase.from("category").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Category could not be deleted");
  }

  return data;
}
