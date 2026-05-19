import React from "react";
import background2 from "../assets/Images/herobackd.png"; 
import {
  HeroSection,
  HeroContent,
  Title,
  Subtitle,
  ButtonGroup,
  PrimaryBtn,
  SecondaryBtn,
  SmallTitle,
  ImageSecttion,
  Image,
  Layer,
  ClipOuter,
  ClipInner
} from "./Herostyle";
 import background from "../assets/Images/bck1.png";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

 const Wrap = styled.div`
 display: flex;
 height: 100vh;
 align-items: center;
 padding: 0 50px 0 50px; 
 background-image: url(${background2});
 background-size: cover;
 background-repeat: no-repeat;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  @media (max-width: 480px) {
    padding:  0px 20px 150px 20px;
  }
 `;

const TitleWords = ["Precision", "Engineered" , "Pumps"]
// const Title2Words = ["", ""]

const Hero = () => {
  const navigate = useNavigate()

  return (
    <Layer>
      
    <HeroSection>
      <Wrap>
      <HeroContent>
        <SmallTitle>Trusted Industrial Pump Manufacturer</SmallTitle>
        <Title>
       
       {TitleWords.map((word, index) => (
         <ClipOuter key={index}>
           <ClipInner $delay={`${index * 0.6}s`}>{word}</ClipInner>
         </ClipOuter>
       ))}
        </Title>
        <Subtitle>
       Reliable, high-performance pumping solutions built for demanding industrial environments.
        </Subtitle>

        <ButtonGroup>
          <PrimaryBtn onClick={() => navigate("/products")}>View Products</PrimaryBtn>
          <SecondaryBtn onClick={() => navigate("/contact")}>Contact Us</SecondaryBtn>
        </ButtonGroup>
      </HeroContent>
    <Title  style={{ maxWidth: "450px"}}>
      {/* {Title2Words.map((word, index) => (
        <ClipOuter key={index}>
          <ClipInner $delay={`${index * 0.6}s`}>{word}</ClipInner>
        </ClipOuter>
      ))} */}
    </Title>
    
    
      <ImageSecttion>
        <Image src={background}/>
      </ImageSecttion>

      
      </Wrap>
      
    </HeroSection>
    
    </Layer>
  );
};

export default Hero;