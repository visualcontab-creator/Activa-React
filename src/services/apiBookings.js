import { getToday } from "../utils/helpers";
import supabase from "./supabase";
import { PAGE_SIZE } from "../utils/constants";

export async function getBookings({ filter, sortBy, page }) {
  let query = supabase
    .from("bills")
    .select(
      "id, created_at, startDate, endDate, numNights, numGuests, status, totalPrice, cabins(name), guests(fullName, email)",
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
    throw new Error("Bookings could not be loaded");
  }

  return { data, count };
}

export async function getBooking(id) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, cabins(*), guests(*)")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking not found");
  }

  return data;
}

// Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
// date: ISOString
export async function getBookingsAfterDate(date) {


  const { data, error } = await supabase
  .from("bills")
  .select("*") // o solo "create_at" si eso es lo único que necesitas
  .gte("create_at", date)
  .lte("create_at", getToday({ end: true }))
 .limit(2000); 
  

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// Returns all STAYS that are were created after the given date
//
export async function getStaysAfterDate(startDate) {
  const endDate = getToday(); // por ejemplo, retorna la fecha de hoy en formato ISO

  const { data, error } = await supabase
    .from("bills")
    .select("*")
    .gte("create_at", startDate)
    .lte("create_at", endDate)
    .order("create_at", { ascending: false });

  if (error) {
    console.error(error);
    throw new Error("No se pudieron cargar las facturas");
  }

  return data;
}

// Activity means that there is a check in or a check out today
// Actividad significa que hoy hay una entrada o una salida.
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("bills")
    .select("*, guests(fullName, nationality, countryFlag)")
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`
    )
    .order("created_at");

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  // Equivalente a esto. Pero al consultar esto, solo descargamos los datos que realmente necesitamos; de lo contrario, necesitaríamos TODAS las reservas creadas.
// (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
// (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }
  return data;
}




