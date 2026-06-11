import React from "react";
import styled, { keyframes } from "styled-components";
import image1 from "../../assets/Images/bck1.png";
import image2 from "../../assets/Images/bck2.png";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

// ── Keyframes ────────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const spinSlowReverse = keyframes`
  from { transform: rotate(360deg); }
  to   { transform: rotate(0deg); }
`;

// ── Styled Components ────────────────────────────────────────────────────────
const Section = styled.section`
  width: 100%;
  background: #f4f6fa;
  padding: 72px 24px 280px;
  box-sizing: border-box;
  font-family: "Segoe UI", system-ui, sans-serif;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 60px 20px 240px;
  }

  @media (max-width: 480px) {
    padding: 48px 16px 200px;
  }
`;

/* ── Decorative gear wrappers ── */
const GearDecorLeft = styled.div`
  position: absolute;
  left: -100px;
  top: 5%;
  transform: translateY(-50%);
  opacity: 0.07;
  pointer-events: none;
  animation: ${spinSlow} 30s linear infinite;
  z-index: 0;

  @media (max-width: 768px) {
    left: -140px;
    opacity: 0.05;
  }

  @media (max-width: 480px) {
    left: -180px;
    opacity: 0.03;
  }

  svg {
    width: 350px;
    height: 350px;
    // min-width: 200px;
  }
`;

const GearDecorRight = styled.div`
  position: absolute;
  right: -100px;
  top: 60%;
  transform: translateY(-50%);
  opacity: 0.07;
  pointer-events: none;
  animation: ${spinSlowReverse} 36s linear infinite;
  z-index: 0;

  @media (max-width: 768px) {
    right: -140px;
    opacity: 0.05;
    top: 50%;
  }

  @media (max-width: 480px) {
    right: -180px;
    opacity: 0.03;
    top: 70%;
  }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 56px;
`;

const Badge = styled.span`
  display: inline-block;
  padding: 6px 18px;
  border-radius: 999px;
  border: 1px solid #c8d3e8;
  background: #eef1f9;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #3d5a9e;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-size: clamp(1.9rem, 4vw, 2.75rem);
  font-weight: 600;
  color: #0d1b3e;
  letter-spacing: -0.5px;
  line-height: 1.15;
`;

const Subtitle = styled.p`
  margin: 0 auto;
  max-width: 560px;
  font-size: 1rem;
  color: #6b7a9d;
  line-height: 1.7;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 36px;
  border: 1px solid #e4e8f0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  animation: ${fadeUp} 0.55s ease both;
  animation-delay: ${({ $index }) => $index * 0.12}s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 40px rgba(30, 58, 138, 0.1);
    border-color: #b8c8e8;
  }
`;

const ImageArea = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #f0f2f7;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    height: 80%;
    width: 80%;
    object-fit: cover;
    color: #b8c4d8;

    
  }
`;

const Body = styled.div`
  padding: 22px 24px 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Tag = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid #dde3f0;
  font-size: 0.75rem;
  font-weight: 500;
  color: #4a5568;
  background: #f8f9fc;
  margin-bottom: 14px;
  width: fit-content;
`;

const ProductName = styled.h3`
  margin: 0 0 10px;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0d1b3e;
  line-height: 1.3;
`;

const Description = styled.p`
  margin: 0 0 20px;
  font-size: 0.875rem;
  color: #6b7a9d;
  line-height: 1.65;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ViewLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e3a8a;
  text-decoration: none;
  transition: gap 0.2s ease, color 0.2s ease;

  ${Card}:hover & {
    color: #2d5bd8;
    gap: 10px;
  }
`;

// ── Data ──────────────────────────────────────────────────────────────────────
const products = [
  {
    tag: "Gear Pump",
    name: "S.S Gear Pump",
    image: image2,
    description: "Model HRS — Stainless Steel Rotary Gear Pump.",
  },
  {
    tag: "Gear Pump",
    name: "HR Series Gear Pump",
    image: image1,
    description: "Model HR — Cast Iron Rotary Gear Pump.",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function FeaturedProducts() {
  const navigate = useNavigate();

  return (
    <Section>
      {/* Decorative background gears */}
      <GearDecorLeft>
        <Icon icon="bi:gear-fill" width="480" height="480" color="#1452A3" />
      </GearDecorLeft>

      <GearDecorRight>
        <Icon icon="bi:gear-fill" width="480" height="480" color="#1452A3" />
      </GearDecorRight>

      <Inner>
        <Header>
          <div>
            <Badge>Our Products</Badge>
          </div>
          <Title>Featured Pump Solutions</Title>
          <Subtitle>
            Explore our range of precision-engineered pumps designed for optimal
            performance across industries.
          </Subtitle>
        </Header>

        <Grid>
          {products.map(({ tag, name, description, image }, i) => (
            <Card key={name} $index={i} onClick={() => navigate(`/products`)}>
              <ImageArea>
                <img src={image} alt={name} />
              </ImageArea>
              <Body>
                <Tag>{tag}</Tag>
                <ProductName>{name}</ProductName>
                <Description>{description}</Description>
                <ViewLink>
                  View Details{" "}
                  <Icon icon="icon-park-outline:right" width="16" height="16" />
                </ViewLink>
              </Body>
            </Card>
          ))}
        </Grid>
      </Inner>
    </Section>
  );
}