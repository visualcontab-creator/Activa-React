import { getToday } from "../utils/helpers";
import supabase, { supabaseUrl } from "./supabase";
import { PAGE_SIZE } from "../utils/constants";


export async function getBills({ filter2, filter, sortBy, page }) {
  let query = supabase
    .from("bills_view")
    .select("*",{ count: "exact" } ).eq("status", "Pendiente");

    
  // FILTER
  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);
  if (filter2) query = query[filter2.method || "eq"](filter2.field, filter2.value); 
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
    throw new Error("Bills could not be loaded");
  }

  return { data, count };
}

export async function getBill(id) {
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



export async function createEditBill(newBill, id) {

    // 1. Create/edit usuario
    let query = supabase.from("bills");

    // B) EDIT
  if (id){
    if (id) query = query.update({ ...newBill}).eq("id", id);

    const { data, error } = await query.select().single();
  
    if (error) {
      console.error(error);
      throw new Error("No se pudo actualizar la factura");
    }
    return data;
  }  
    

  if (!id){
    const hasImagePath = newBill.image_url?.startsWith?.(supabaseUrl);

    const imageName = `${Math.random()}-${newBill.image_url.name}`.replaceAll(
      "/",
      ""  
    );
  
      const imagePath = hasImagePath
      ? newBill.image_url
      : `${supabaseUrl}/storage/v1/object/public/avatars/${imageName}`;
    
   
    if (!id) query = query.insert([{ ...newBill, image_url: imagePath  }]);
      // 2. Upload image
      const { data, error } = await query.select().single();

      if (error) {
        console.error(error);
        throw new Error("No se pudo actualizar la factura");
      }
      
      if (hasImagePath) return data;
  
      const { error: storageError } = await supabase.storage
        .from("avatars")
        .upload(imageName, newBill.image_url);
    
      // 3. Delete the cabin IF there was an error uplaoding image
      if (storageError) {
        await supabase.from("bills").delete().eq("id", data.id);
        throw new Error(
          "No se pudo cargar la imagen de la factura y no se creó la factura."
        );
      }
      return data;
  }  

  
}

export async function deleteUser(id) {
  const { data, error } = await supabase.from("bills").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Usuario could not be deleted");
  }

  return data;
}

////// desde aqui 



// Returns all BOOKINGS that are were created after the given date. Useful to get bills created in the last 30 days, for example.
// Devuelve todas las RESERVAS que se crearon después de la fecha indicada. Útil para obtener reservas creadas en los últimos 30 días, por ejemplo.
// date: ISOString
// fecha: cadenaISO
export async function getBillsAfterDate(date) {
  const { data, error } = await supabase
    .from("bills")
    .select("created_at, totalPrice, extrasPrice")
    .gte("created_at", date)
    .lte("created_at", getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error("Bills could not get loaded");
  }

  return data;
}

// Returns all STAYS that are were created after the given date
// Devuelve todas las ESTANCIAS que se crearon después de la fecha indicada
export async function getStaysAfterDate(date) {
  const { data, error } = await supabase
    .from("bills")
    .select("*, clientes(name)")
    .gte("startDate", date)
    .lte("startDate", getToday());

  if (error) {
    console.error(error);
    throw new Error("Bills could not get loaded");
  }

  return data;
}

// Activity means that there is a check in or a check out today
// Actividad significa que hoy hay un check in o check out
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("bills")
    .select("*, guests(fullName, nationality, countryFlag)")
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`
    )
    .order("created_at");

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bills ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  // Equivalente a esto. Pero al consultar esto, solo descargamos los datos que realmente necesitamos; de lo contrario, necesitaríamos TODAS las reservas jamás creadas.
   // (stay.status === 'no confirmado' && isToday(new Date(stay.startDate))) ||
   // (stay.status === 'check-in' && isToday(nueva fecha(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error("Bills could not get loaded");
  }
  return data;
}

export async function updateBill(id, obj) {
  const { data, error } = await supabase
    .from("bills")
    .update(obj)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Bill could not be updated");
  }
  return data;
}

export async function deleteBill(id) {
  // REMEMBER RLS POLICIES
  const { data, error } = await supabase.from("bills").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Bill could not be deleted");
  }
  return data;
}
