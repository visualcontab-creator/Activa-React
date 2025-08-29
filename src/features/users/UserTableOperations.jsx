import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";

function BookingTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="rol"
        options={[
          { value: "all", label: "Todos" },
          { value: "operador", label: "operador" },
          { value: "administrador", label: "administrador" },
        ]}
      />

<SortBy
          options={[
            { value: "name-asc", label: "Sort by name (A-Z)" },
            { value: "name-desc", label: "Sort by name (Z-A)" },
          ]}
      />
    </TableOperations>
  );
}

export default BookingTableOperations;
