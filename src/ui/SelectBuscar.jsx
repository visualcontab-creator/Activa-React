import { useSearchParams } from "react-router-dom";
import Select from "react-select";

function SelectBuscar({ options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleChange({ value }) {
    searchParams.set("selectBuscar", value);
    setSearchParams(searchParams);
  }

  return (
    <Select
      styles={{
        control: (baseStyles, state) => ({
          ...baseStyles,
          width: "380px", // 👈 ancho fijo
          minHeight: "38px",
          borderColor: state.isFocused ? "#cbe2ee" : "rgb(203, 226, 238)",
          backgroundColor: "rgb(203, 226, 238)",
          boxShadow: state.isFocused ? "0 0 0 1px #90c8e0" : "none",
          cursor: "pointer",
        }),
        singleValue: (base) => ({
          ...base,
          color: "#000203", // color del texto seleccionado
        }),
        placeholder: (base) => ({
          ...base,
          color: "#666", // color del placeholder
        }),
        option: (baseStyles, state) => ({
          ...baseStyles,
          backgroundColor: state.isFocused
            ? "#b9d9e6"
            : "rgb(203, 226, 238)",
          color: "#000203",
          cursor: "pointer",
        }),
        menu: (base) => ({
          ...base,
          zIndex: 10,
        }),
      }}
      options={options}
      defaultValue={{ label: "Seleccionar Cliente", value: " " }}
      onChange={handleChange}
      isSearchable
      placeholder="Seleccionar Cliente"
    />
  );
}

export default SelectBuscar;
