import supabase from "./supabase";

export async function getProgramas() {
  let query = supabase
  .from("programas")
  .select("*");

  // FILTER

 // if (filter) query = query[filter.method || "eq"](filter.field, filter.value);

  const { data, error } = await query;

  if (error) {
    console.error(error);
    throw new Error("User could not be loaded");
  }

  return { data };
}


