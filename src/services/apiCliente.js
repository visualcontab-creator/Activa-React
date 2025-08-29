
import supabase from "./supabase";
import { PAGE_SIZE } from "../utils/constants";

export async function getCliente({ filter, sortBy, page  }) {
  let query = supabase
  .from("clientes_view")
    .select("*",
    { count: "exact" }
  );  
 
  // FILTER

  if (filter === "asignado"){
    query = query.not("id_usuario", "is", null); // clientes con id_usuario asignado
  } else   if (filter === "no-asignado"){
    query = query.is("id_usuario", null); // clientes con id_usuario asignado
  }
 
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
    console.error("Clientes al obtener clientes",error.message);
    return { data:[], count: 0}
  } 

  

  return { data, count };
}

export async function getClientes(id) {
  const { data, error } = await supabase
    .from("clientes_view")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Factura no se encuentra");
  }

  return data;
}

