import React from "react";
import styled, { keyframes } from "styled-components";

// ── Icons ────────────────────────────────────────────────────────────────────
const AwardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
  </svg>
);

const ProductIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <polyline points="8 21 12 17 16 21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <polyline points="6 8 10 12 14 8 18 12" />
  </svg>
);

const ClientsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const SatisfactionIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="9 11 12 14 22 4" />
  </svg>
);

// ── Keyframes ────────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const iconPop = keyframes`
  0%   { transform: scale(0.7); opacity: 0; }
  70%  { transform: scale(1.1); }
  100% { transform: scale(1);   opacity: 1; }
`;

// ── Styled Components ────────────────────────────────────────────────────────
const Section = styled.section`
  width: 100%;
  background: #fff;
  padding: 28px;
  font-family: "DM Sans", sans-serif;
  box-sizing: border-box;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid #e4e8f0;
  border-bottom: 1px solid #e4e8f0;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  position: relative;
  background: #ffffff;
  animation: ${fadeUp} 0.55s ease both;
  animation-delay: ${({ $index }) => $index * 0.1}s;
  transition: background 0.2s ease, transform 0.2s ease;

  /* vertical dividers between cards */
  &:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 20%;
    height: 60%;
    width: 1px;
    background: #e4e8f0;

    @media (max-width: 900px) {
      /* hide right divider on 2nd col items */
    }
  }

  /* row dividers for 2-col layout */
  @media (max-width: 900px) {
    &:nth-child(2)::after,
    &:nth-child(4)::after {
      display: none;
    }
    &:nth-child(1),
    &:nth-child(2) {
      border-bottom: 1px solid #e4e8f0;
    }
  }

  @media (max-width: 480px) {
    &::after {
      display: none;
    }
    &:not(:last-child) {
      border-bottom: 1px solid #e4e8f0;
    }
    padding: 36px 24px;
  }

  &:hover {
    background: #f4f7fd;
    transform: translateY(-2px);
    z-index: 1;
  }
`;

const IconWrapper = styled.div`
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  color: #1e3a8a;
  animation: ${iconPop} 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: ${({ $index }) => 0.15 + $index * 0.1}s;

  svg {
    width: 36px;
    height: 36px;
    color: #1e3a8a;
    transition: transform 0.25s ease;
  }

  ${Card}:hover & svg {
    transform: scale(1.15) rotate(-4deg);
  }

  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
    margin-bottom: 14px;

    svg {
      width: 30px;
      height: 30px;
    }
  }
`;

const Value = styled.p`
  margin: 0 0 6px;
  font-size: 2.4rem;
  font-weight: 600;
  color: #0f1f4b;
  letter-spacing: -0.5px;
  line-height: 1;


  @media (max-width: 1024px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.75rem;
  }
`;

const Label = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #6b7a9d;
  font-weight: 400;
  letter-spacing: 0.2px;
  font-family: "Segoe UI", system-ui, sans-serif;

  @media (max-width: 480px) {
    font-size: 0.82rem;
  }
`;


const Heading = styled.h2`
  text-align: center;
  font-size: 2.4rem;
  font-weight: 600;
  padding-top: 48px;
  color: #0f1f4b;
  letter-spacing: -0.5px;
  line-height: 1.2;
  margin: 0 0 14px;


  @media (max-width: 1024px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.75rem;
  }

`;

const Description = styled.p` 
  font-size: 1rem;
  max-width: 600px;
  font-weight: 400;
    text-align: center;
  color: #6b7a9d;
  letter-spacing: 0.2px;
  line-height: 1.6;
  margin: 0 0 48px;
  font-family: "Segoe UI", system-ui, sans-serif;

  @media (max-width: 1024px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }

`;

// ── Data ─────────────────────────────────────────────────────────────────────
const stats = [
  { icon: <AwardIcon />,       value: "27+",  label: "Years of Experience"  },
  { icon: <ProductIcon />,     value: "400+", label: "Products Delivered"   },
  { icon: <ClientsIcon />,     value: "200+", label: "Clients Worldwide"    },
  { icon: <SatisfactionIcon />,value: "99%",  label: "Client Satisfaction"  },
];

// ── Component ────────────────────────────────────────────────────────────────
export default function StatsSection() {
  return (
    <Section>
      <Heading>
  Engineering Excellence Backed by Results
</Heading>
<div style={{ display:"flex" ,alignItems:"center", justifyContent:"center"}}>
<Description>
  Delivering reliable industrial pumping solutions with decades
  of expertise, global client trust, and proven manufacturing performance.
</Description>
</div>
      <Grid>
        {stats.map(({ icon, value, label }, i) => (
          <Card key={label} $index={i}>
            <IconWrapper $index={i}>{icon}</IconWrapper>
            <Value>{value}</Value>
            <Label>{label}</Label>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}