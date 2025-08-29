import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";

import SelectBuscar from "../../ui/SelectBuscar";
import { useClientesCb } from "../clientes/useClientesCb";
import Spinner from "../../ui/Spinner";
import DownloadFacturas from "./DownloadFacturas";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Row from "../../ui/Row";

const FilterGroup = styled.div`
  display: flex;
  gap: 1.6rem;
  align-items: center;
`;

const Input = styled.input`
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  padding: 0.4rem 0.6rem;
  box-shadow: var(--shadow-sm);
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;


function FacturaTableOperations() {
  const { isLoading, clientes } = useClientesCb();
  const [searchParams, setSearchParams] = useSearchParams();

  if (isLoading) return <Spinner />;

  function handleDateChange(e) {
    searchParams.set(e.target.name, e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <Row type="vertical" style={{alignItems: 'flex-end'}}>
      <FilterGroup>
        <SelectBuscar
                options={ clientes.map(sup => ({ label: sup.name+ '  ' + sup.ruc, value: sup.id }))}
            />  
        <Filter
          filterField="status"
          options={[
            { value: "all", label: "Todos" },
            { value: "Procesado", label: "Procesado" },
            { value: "Pendiente", label: "Pendiente" },
            { value: "Rechazado", label: "Rechazado" },
          ]}
        />
        <SortBy
            options={[
              { value: "name-asc", label: "Sort by name (A-Z)" },
              { value: "name-desc", label: "Sort by name (Z-A)" },
              { value: "date_bill-desc", label: "Ordenar por fecha (reciente primero)" },
              { value: "date_bill-asc", label: "Ordenar por fecha (anterior primero)" },
            ]}
        />
      </FilterGroup>

      <FilterGroup>
        <Container>
          <label htmlFor="startDate">Desde:</label>
          <Input type="date" id="startDate" name="startDate" onChange={handleDateChange} />
        </Container>
        <Container>
          <label htmlFor="endDate">Hasta:</label>
          <Input type="date" id="endDate" name="endDate" onChange={handleDateChange} />
        </Container>
        <DownloadFacturas />
      </FilterGroup>
  </Row>
  );
}

export default FacturaTableOperations;

