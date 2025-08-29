import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);
  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: ${(props) => (props.collapsed ? "center" : "flex-start")};
  transition: all 0.3s ease;
  gap: 3.2rem;
  position: relative;
`;

const ToggleButton = styled.button`
  position: absolute;
  top: 1.6rem;
  right: -1.2rem;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 50%;
  padding: 0.6rem;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: var(--color-grey-100);
  }
`;

function Sidebar({ collapsed, setCollapsed }) {
  return (
    <StyledSidebar collapsed={collapsed}>
      {/* Botón para colapsar / expandir */}
      <ToggleButton onClick={() => setCollapsed((prev) => !prev)}>
        {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
      </ToggleButton>

      {/* Logo opcionalmente colapsable */}
      <Logo collapsed={collapsed} />
     
      {/* Menú de navegación */}
      <MainNav collapsed={collapsed} />
    </StyledSidebar>
  );
}

export default Sidebar;

