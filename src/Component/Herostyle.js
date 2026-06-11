import styled, { keyframes } from "styled-components";
import background from "../assets/Images/herobackd.png";  


const clipUp = keyframes`
  to { transform: translateY(0); }
`;

export const ClipOuter = styled.span`
  overflow: hidden;
  display: inline-block;
  margin-right: 16px;

  @media (max-width: 768px) {
    margin-right: 8px;
  }

  @media (max-width: 480px) {
    margin-right: 4px;
  }
`;

export const ClipInner = styled.span`
  display: inline-block;
  transform: translateY(110%);
  animation: ${clipUp} 1s cubic-bezier(0.76, 0, 0.24, 1) forwards;
  // animation-delay: ${({ $delay }) => $delay || "0s"};
`;


export const Layer = styled.div`
  top: 0;
  left: 0;
  width: 100%;
  background-color: rgba(0, 0, 0, 1);
 font-family: "DM Sans", sans-serif;


`;

const zoomBlur = keyframes`
  to { filter: blur(0px); transform: scale(1); }
`;

export const HeroSection = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0px;
  padding-top: 80px;
  background-color:#f4f6fa;
  padding-bottom:20px;
  color: white;
  font-family: "DM Sans", sans-serif;
  overflow: hidden;
  position: relative;
 

  @media (max-width: 768px) {
   
  }
`;

export const HeroContent = styled.div`
  // max-width: 600px;
  width: 100%;
  gap: 20px;
 
`;

export const Title = styled.h1`
  font-size: 56px;
  line-height: 1;
  font-weight: 500;
  padding-left: 20px;
  color: #0d1b3e;

  @media (max-width: 768px) {
    font-size: 36px;
    padding-left: 0px;
    padding-top: 20px;
  }

  @media (max-width: 480px) {
    font-size: 36px;
    padding-left: 0px;
    line-height: 1;
    max-width: 300px;
  }

`;

export const Subtitle = styled.p`
  margin: 0px 20px;
  font-size: 18px;
  max-width: 400px;
  opacity: 0.9;
  color: #666;

  @media (max-width: 768px) {
    font-size: 16px;
    max-width: 300px;
    margin: 0px 0px;
  }

  @media (max-width: 480px) {
    max-width: 500px;
    font-size: 14px;
    letter-spacing: 0.5px;
    margin-top: 10px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
 

  @media (max-width: 768px) {
    // margin-top: 20px;
  }



`;


export const PrimaryBtn = styled.button`
  background: #1a3399;
   font-family: "DM Sans", sans-serif;
  color: white;
  font-size: 16px;
  border: none;
  margin-left: 20px;
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  
  transition: 0.3s;
  
  &:hover {
    background: #DCE5FF;
    color: #1a3399;
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    width: 100%;
    margin-left: 0px;
    padding: 12px 24px;
  }

  @media (max-width: 768px) {
    // width: 100%;
    margin-left: 0px;
    padding: 12px 24px;
  }

  @media (max-width: 480px) {
    width: 100%;
    margin-left: 0px;
    font-size: 14px;
    padding: 12px 24px;
  }
`;

export const SecondaryBtn = styled.button`
  background: #e8edff;
   font-family: "DM Sans", sans-serif;
  font-size: 16px;
  border:2px solid #1a3399;
  padding: 14px 28px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;
 color: #1a3399;
  &:hover {
 background: #1a3399;
 color: #e8edff;
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    width: 100%;
    margin-left: 0px;
    font-size: 14px;
    padding: 12px 24px;
  }

  
`;

export const SmallTitle = styled.p`
  display: inline-block;
  padding: 6px 18px;
  border-radius: 999px;
  border: 1px solid #c8d3e8;
  background: #eef1f9;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #3d5a9e;
  margin-bottom: 20px;
  margin-left: 20px;

  @media (max-width: 768px) {
    margin-left: 0px;
    margin-bottom: 10px;
    max-width: 200px;
    padding: 4px 12px;
    display: block;
    margin-top: 80px;
  }

  @media (max-width: 480px) {
    margin-left: 0px;
    display: block;
    padding: 4px 12px;
    font-size: 0.6rem;
  }
`;

export const ImageSecttion = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

`;

export const Image = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 20px;
   transform: scale(1.15);
    animation: ${zoomBlur} 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
     filter: blur(20px);
  background-repeat: no-repeat;
    
    z-index: 0;
  & > * { position: relative; z-index: 1; }
`;