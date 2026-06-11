import styled from "styled-components";
import { Link } from "react-router-dom";

export const Nav = styled.div`
  position: absolute;
  // top: 20px;
  left: 50%;
  transform: translateX(-50%);  /* perfect centering */
  width: 100%;
  max-width: 1300px;
  font-family: "DM Sans", sans-serif;
  z-index: 1000;

`;

export const Container = styled.div`
  // max-width: 1300px;
  margin: 0 auto;
  padding: 0px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  // border-radius: 100px;
  //  background: rgba(255, 255, 255, 0.1);
  // backdrop-filter: blur(8px);
  // -webkit-backdrop-filter: blur(8px);
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
`;

export const LogoImag = styled.img`
  height: 80px;
  width: auto;
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;

  @media (max-width: 768px) {
    position: fixed;        /* ← change absolute → fixed */
    top: 80px;
    left: 0;
    height: 80vh;
    width: 100%;
    background: #fff;
    flex-direction: column;
    padding: 30px 0;
    gap: 20px;
    transform: ${({ $open }) => $open ? "translateX(0)" : "translateX(100%)"};
    transition: transform 0.3s ease;   /* ← smoother, only transition transform */
    z-index: 999;
  }
`;

export const StyledLink = styled(Link)`
  text-decoration: none;
   position: relative;
  color: #148;
  font-size: 14px;
  padding: 4px 18px;
  font-weight: 600;
  // text-transform: uppercase;
  transition: 0.3s;
  &:hover {
    color: #2563eb; /* nice modern blue */
  }

  &::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0%;
  height: 2px;
  background: #2563eb;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

  &:hover::after {
    width: 60%;
  }

  &:active {
    color: #2563eb;
  }
`;

export const QuoteButton = styled.button`

   background: #1a3399;
  color: #fff;
  border: none;
  font-size: 14px;
  font-weight: 500;
   position: relative;
  display: inline-block;
   text-align: center;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  transition: ease-out 0.5s;
  border: 2px solid #1a3399;
  border-radius: 10px;
  box-shadow: inset 0 0 0 0 #1a3399;
  &:hover {
  color: #1a3399;
  box-shadow: inset 0 -100px 0 0 #fff;
}

  ${({ $mobile }) => $mobile && `
    display: none;
    @media (max-width: 768px) { 
    display: block;
    }
  `}
`;

export const MenuIcon = styled.div`
  display: none;
  font-size: 26px;
  cursor: pointer;
  color: #1a3399;

  @media (max-width: 768px) {
    display: block;
  }
`;