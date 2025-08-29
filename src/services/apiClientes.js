import supabase from "./supabase";

export async function getClientes() {

  const { data, error } = await supabase.from("clientes_view").select("*").order('name', { ascending: true });

  if (error) {
    console.error(error);
    throw new Error("No se pudieron cargar los clientes");
  }

  return data;
}

export async function getClientesCB() {

  const { data, error } = await supabase.from("clientes_view").select("*").order('name', { ascending: true });

  if (error) {
    console.error(error);
    throw new Error("No se pudieron cargar los clientes");
  }

  return data;
}

export async function createEditCliente(newCliente, id) {


  // 1. Create/edit cliente
  let query = supabase.from("clientes");

  // A) CREATE
  if (!id) query = query.insert([{ ...newCliente }]);

  // B) EDIT
  console.log(newCliente);
  if (id) query = query.update({ ...newCliente }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("No se actualizo el cliente");
  }
  return data;
}

export async function deleteCliente(id) {
  const { data, error } = await supabase.from("clientes").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cliente could not be deleted");
  }

  return data;
}
