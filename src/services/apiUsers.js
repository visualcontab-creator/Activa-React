import supabase from "./supabase";
import { PAGE_SIZE } from "../utils/constants";

export async function getUsers({ filter, sortBy, page }) {
  let query = supabase
    .from("usuarios_avatar_view")
      .select("*",
      { count: "exact" }
    );  

  // FILTER
  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);

  // SORT
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error("User could not be loaded");
  }

  return { data, count };
}

export async function getUser(id) {
  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("User not found");
  }

  return data;
}

export async function getUsuario(id) {
  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("User not found");
  }

  return data;
}

export async function createEditUser(newUser, id) {


  // 1. Create/edit usuario
  let query = supabase.from("usuarios");

  if (id) query = query.update({ ...newUser }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("No se pudo editar el usuario");
  }


  return data;
}

export async function deleteUser(id) {
  console.log(id);
  const { data, error } = await supabase.from("usuarios").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Usuario could not be deleted");
  }

  return data;
}
