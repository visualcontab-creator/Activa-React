import styled from "styled-components";
import { useDarkMode } from "../context/DarkModeContext";

const StyledLogo = styled.div`
  text-align: center;
`;

const Img = styled.img`
  height: ${(props) => (props.$collapsed ? "4rem" : "9.6rem")};
  width: ${(props) => (props.$collapsed ? "190%" : "auto")};

  transition: all 0.7s ease;
`;


function Logo({ collapsed }) {
  const { isDarkMode } = useDarkMode();
  const src = isDarkMode
    ? collapsed ? "/main_icon.png" : "/logo-rojo.png"
    : collapsed ? "/main_icon.png" : "/logo-rojo.png";

  return (
    <StyledLogo>
      <Img src={src} alt="Logo" $collapsed={collapsed} />
    </StyledLogo>
  );
}


export default Logo;
