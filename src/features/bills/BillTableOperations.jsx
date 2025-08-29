import SortBy from "../../ui/SortBy";
//import Filter from "../../ui/Filter";
import SelectBuscar from "../../ui/SelectBuscar";
import TableOperations from "../../ui/TableOperations";

import { useClientesCb } from "../clientes/useClientesCb";
import Spinner from "../../ui/Spinner";




function BillTableOperations() {
  const { isLoading, clientes } = useClientesCb();
  if (isLoading) return <Spinner />;

  return (      
    
    <TableOperations>
          <SelectBuscar
              options={ clientes.map(sup => ({ label: sup.name + "  " + sup.ruc, value: sup.id }))}
          />  
      <SortBy
           options={[
            { value: "name-asc", label: "Sort by name (A-Z)" },
            { value: "name-desc", label: "Sort by name (Z-A)" },
            { value: "date_bill-desc", label: "Ordenar por fecha (reciente primero)" },
            { value: "date_bill-asc", label: "Ordenar por fecha (anterior primero)" },
          ]}
      />
    </TableOperations>
  );
}

export default BillTableOperations;
