import supabase, { supabaseUrl } from "./supabase";

export async function getUsuarios() {
  const { data, error } = await supabase.from("usuarios_avatar_view").select("*");

  if (error) {
    console.error(error);
    throw new Error("Usuarios could not be loaded");
  }

  return data;
}

export async function createEditUsuario(newUsuario, id) {
  const hasImagePath = newUsuario.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newUsuario.image.name}`.replaceAll(
    "/",
    ""
  );
  const imagePath = hasImagePath
    ? newUsuario.image
    : `${supabaseUrl}/storage/v1/object/public/avatars/${imageName}`;

  // 1. Create/edit usuario
  let query = supabase.from("usuarios");

  if (id) query = query.update({ ...newUsuario, image: imagePath, avatar:imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("No se pudo editar el usuario");
  }

  // 2. Upload image
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(imageName, newUsuario.image);

  // 3. Delete the usuario IF there was an error uplaoding image
  if (storageError) {
    await supabase.from("usuarios").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "Usuario image could not be uploaded and the usuario was not created"
    );
  }

  return data;
}

export async function deleteUsuario(id) {
  const { data, error } = await supabase.from("usuarios").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Usuario could not be deleted");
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
    throw new Error("Usuario no encontrado");
  }

  return data;
}
