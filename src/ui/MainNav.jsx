import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { LinksArray } from "../utils/dataEstatica";
import { useUser } from "../features/authentication/useUser";
import * as Tooltip from "@radix-ui/react-tooltip";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  color: var(--color-grey-600);
  font-size: 1.6rem;
  font-weight: 500;
  padding: 1.2rem 2.4rem;
  transition: all 0.3s;
  border-radius: var(--border-radius-sm);

  &:hover,
  &.active {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &.active svg {
    color: var(--color-brand-600);
  }
`;

const Label = styled.span`
  display: ${(props) => (props.collapsed ? "none" : "inline")};
`;

function MainNav({ collapsed }) {
  const { user } = useUser();
  const { rol } = user.user_metadata;

  const filteredLinks = LinksArray.filter(
    (opt) => opt.nivel === "privado" || rol === "administrador"
  );

  return (
    <nav>
      <NavList>
        {filteredLinks.map(({ icon, label, to }) => (
          <li key={label}>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <StyledNavLink to={to}>
                    {icon}
                    <Label collapsed={collapsed}>{label}</Label>
                  </StyledNavLink>
                </Tooltip.Trigger>

                <Tooltip.Portal>
                  <Tooltip.Content
                    side="right"
                    sideOffset={8}
                    style={{
                      backgroundColor: "var(--color-grey-900)",
                      color: "red",
                      padding: "0.6rem 1.2rem",
                      borderRadius: "4px",
                      fontSize: "1.2rem",
                      boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                      zIndex: 9999,
                      display: collapsed ? "block" : "none",
                    }}
                  >
                    {label}
                    <Tooltip.Arrow
                      style={{ fill: "var(--color-grey-900)" }}
                    />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
          </li>
        ))}
      </NavList>
    </nav>
  );
}

export default MainNav;
