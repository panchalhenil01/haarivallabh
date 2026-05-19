import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../../assets/Images/logo.png";
import { Nav, Container, LogoSection, LogoImag, NavLinks, StyledLink, QuoteButton, MenuIcon } from "./Navbarstyle.js";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  // console.log("NAVBAR TEST 123")
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/contact");
  };

  return (
    <Nav>
      <Container>
        <LogoSection>
          <LogoImag src={Logo} />
        </LogoSection>

        <NavLinks $open={open}>
          <StyledLink to="/">Home</StyledLink>
          <StyledLink to="/about">About</StyledLink>
          <StyledLink to="/products">Products</StyledLink>
          <StyledLink to="/contact">Contact</StyledLink>
          <QuoteButton $mobile> Get Started</QuoteButton>
        </NavLinks>
       
        <QuoteButton onClick={handleClick}>Get Started</QuoteButton>

        <MenuIcon onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </MenuIcon>
      </Container>
    </Nav>
  );
};

export default Navbar;