
import supabase from "./supabase";
import { PAGE_SIZE } from "../utils/constants";

export async function getFacturas({ filters, sortBy, page }) {
  let query = supabase
    .from("bills_view")
    .select("*",{ count: "exact" } );

  // FILTERS
  if (filters) {
    filters.forEach(filter => {
      if (filter.value && filter.value !== 'all') {
        query = query[filter.method || "eq"](filter.field, filter.value);
      }
    });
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
    console.error(error);
    throw new Error("Facturas could not be loaded");
  }

  return { data, count };
}

export async function getFactura(id) {
  const { data, error } = await supabase
    .from("bills")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Factura no se encuentra");
  }

  return data;
}



export async function createEditFactura(newFactura, id) {

  // 1. Create/edit usuario
  let query = supabase.from("bills");

  if (id) query = query.update({ ...newFactura}).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("No se pudo actualizar la factura");
  }

  return data;
}

export async function deleteFactura(id) {

  const { data, error } = await supabase.from("bills").delete().eq("id", id);
  

  if (error) {
    console.error("Error al eliminar la factura:",error.message);
    throw new Error("No se pudo eliminar la factura");
  } 
  
  return data;
}

