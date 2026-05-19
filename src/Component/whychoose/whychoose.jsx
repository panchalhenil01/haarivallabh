import React from "react";
import styled, { keyframes } from "styled-components";

// ── Keyframes ────────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const iconBounce = keyframes`
  0%   { transform: scale(0.6) rotate(-8deg); opacity: 0; }
  65%  { transform: scale(1.08) rotate(3deg); opacity: 1; }
  100% { transform: scale(1)   rotate(0deg); opacity: 1; }
`;

// ── Section Wrapper ───────────────────────────────────────────────────────────
const Section = styled.section`
  width: 100%;
  background: #f4f6fa;
  padding: 80px 24px 88px;
  box-sizing: border-box;
  font-family: "Segoe UI", system-ui, sans-serif;

  @media (max-width: 768px) {
    padding: 60px 20px 68px;
  }

  @media (max-width: 480px) {
    padding: 48px 16px 56px;
  }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

// ── Header ────────────────────────────────────────────────────────────────────
const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;
  animation: ${fadeUp} 0.5s ease both;

  @media (max-width: 768px) {
    margin-bottom: 44px;
  }

  @media (max-width: 480px) {
    margin-bottom: 36px;
  }
`;

const Badge = styled.span`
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

  @media (max-width: 480px) {
    font-size: 0.65rem;
    letter-spacing: 1.2px;
    padding: 5px 14px;
    margin-bottom: 16px;
  }
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-size: clamp(1.75rem, 4vw, 2.6rem);
  font-weight: 600;
  color: #0d1b3e;
  letter-spacing: -0.5px;
  line-height: 1.15;

  @media (max-width: 480px) {
    font-size: 1.6rem;
    letter-spacing: -0.3px;
    margin-bottom: 12px;
  }
`;

const Subtitle = styled.p`
  margin: 0 auto;
  max-width: 560px;
  font-size: 1rem;
  color: #6b7a9d;
  line-height: 1.75;

  @media (max-width: 768px) {
    max-width: 460px;
    font-size: 0.95rem;
  }

  @media (max-width: 480px) {
    font-size: 0.875rem;
    max-width: 100%;
    line-height: 1.65;
  }
`;

// ── Cards Grid ────────────────────────────────────────────────────────────────
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

// ── Feature Card ──────────────────────────────────────────────────────────────
const Card = styled.div`
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #e8ecf5;
  padding: 36px 28px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  animation: ${fadeUp} 0.55s ease both;
  animation-delay: ${({ $index }) => 0.1 + $index * 0.1}s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 14px 36px rgba(30, 58, 138, 0.09);
    border-color: #c2d0ed;
  }

  /* Mobile: switch to horizontal layout for a richer UX */
  @media (max-width: 480px) {
    flex-direction: row;
    align-items: flex-start;
    text-align: left;
    padding: 20px 20px;
    gap: 16px;
    border-radius: 14px;

    &:hover {
      transform: translateY(-2px);
    }
  }
`;

// ── Icon Wrapper ──────────────────────────────────────────────────────────────
const IconWrap = styled.div`
  width: 60px;
  height: 60px;
  min-width: 60px;
  border-radius: 14px;
  background: #eef1f9;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  animation: ${iconBounce} 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: ${({ $index }) => 0.2 + $index * 0.1}s;
  transition: background 0.25s ease;

  svg {
    width: 26px;
    height: 26px;
    stroke: #2d4e9e;
    fill: none;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.3s ease;
  }

  ${Card}:hover & {
    background: #dce4f5;
  }

  ${Card}:hover & svg {
    transform: scale(1.15) rotate(-6deg);
  }

  /* Mobile: no bottom margin since layout is row */
  @media (max-width: 480px) {
    margin-bottom: 0;
    width: 52px;
    height: 52px;
    min-width: 52px;
    border-radius: 12px;

    svg {
      width: 22px;
      height: 22px;
    }
  }
`;

// ── Text Block (wraps title + desc on mobile row layout) ──────────────────────
const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 1.02rem;
  font-weight: 700;
  color: #0d1b3e;
  line-height: 1.3;

  @media (max-width: 480px) {
    font-size: 0.97rem;
    margin-bottom: 6px;
  }
`;

const CardDesc = styled.p`
  margin: 0;
  font-size: 0.855rem;
  color: #6b7a9d;
  line-height: 1.7;

  @media (max-width: 480px) {
    font-size: 0.82rem;
    line-height: 1.6;
  }
`;

// ── Icons ─────────────────────────────────────────────────────────────────────
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const GearIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const PerformanceIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    <circle cx="12" cy="12" r="1" fill="#2d4e9e" stroke="none" />
  </svg>
);

const HeadsetIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

// ── Data ──────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: <ShieldIcon />,
    title: "Unmatched Quality",
    desc: "ISO 9001 certified manufacturing with rigorous quality checks at every stage of production.",
  },
  {
    icon: <GearIcon />,
    title: "Custom Engineering",
    desc: "Tailored pump solutions designed to meet your exact specifications and operational requirements.",
  },
  {
    icon: <PerformanceIcon />,
    title: "Reliable Performance",
    desc: "Engineered for longevity with premium materials that withstand the toughest industrial conditions.",
  },
  {
    icon: <HeadsetIcon />,
    title: "Dedicated Support",
    desc: "Comprehensive after-sales service with rapid response times and expert technical guidance.",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function WhyHRIPumps() {
  return (
    <Section>
      <Inner>
        <Header>
          <div>
            <Badge>Why HRI Pumps</Badge>
          </div>
          <Title>Built on Trust, Driven by Excellence</Title>
          <Subtitle>
            For over 18 years, industries worldwide have trusted HRI Pumps for
            quality, reliability, and unmatched technical expertise.
          </Subtitle>
        </Header>

        <Grid>
          {features.map(({ icon, title, desc }, i) => (
            <Card key={title} $index={i}>
              <IconWrap $index={i}>{icon}</IconWrap>
              <TextBlock>
                <CardTitle>{title}</CardTitle>
                <CardDesc>{desc}</CardDesc>
              </TextBlock>
            </Card>
          ))}
        </Grid>
      </Inner>
    </Section>
  );
}