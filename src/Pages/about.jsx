import React, { useEffect, useRef, useState } from "react";
import Navbar from "../Component/Navbar/navbar";
import CTAAndFooter from "../Component/footer/footer";
import productImage from "../assets/Images/bck2.png";
import styled, { keyframes, css } from "styled-components";

/* ─────────────────────────────────────────────────────────────
   KEYFRAME ANIMATIONS
───────────────────────────────────────────────────────────── */

export const slideUp = keyframes`
  0%   { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0%);   opacity: 1; }
`;

export const fadeIn = keyframes`
  0%   { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0);    }
`;

export const slideInRight = keyframes`
  0%   { opacity: 0; transform: translateX(40px); }
  100% { opacity: 1; transform: translateX(0);    }
`;

export const imageReveal = keyframes`
  0%   { opacity: 0; transform: scale(0.92) translateY(24px); }
  100% { opacity: 1; transform: scale(1)    translateY(0);    }
`;

export const lineExpand = keyframes`
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
`;

export const countUp = keyframes`
  0%   { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0);    }
`;

/* ─────────────────────────────────────────────────────────────
   PAGE WRAPPER
───────────────────────────────────────────────────────────── */

export const PageWrapper = styled.div`
  background-color: #000;
  min-height: 100vh;
  font-family: "DM Sans", sans-serif;
  overflow-x: hidden;
`;

/* ─────────────────────────────────────────────────────────────
   ABOUT SECTION
───────────────────────────────────────────────────────────── */

export const AboutWrapper = styled.section`
  position: relative;
  // display: grid;
  // grid-template-columns: 1fr 500px;
  min-height: 100vh;
  background: #fff;
  padding-top: 90px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-top: 80px;
  }
`;

/* ─────────────────────────────────────────────────────────────
   LEFT MAIN CONTENT
───────────────────────────────────────────────────────────── */

export const MainContent = styled.div`
  position: relative;
  padding: 0 0 80px 48px;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    padding: 0 20px 60px;
  }
`;

/* ─────────────────────────────────────────────────────────────
   GIANT HEADING AREA
───────────────────────────────────────────────────────────── */

export const HeadingArea = styled.div`
  position: relative;
  line-height: 1;
  overflow: hidden;
  margin-top: 48px;
`;

export const HeadingInner = styled.div`
  display: flex;
  align-items: flex-end;
  overflow: hidden;
`;

/* Each word gets its own overflow:hidden clip container */
export const WordClip = styled.div`
  overflow: hidden;
  display: inline-block;

  &:not(:last-child) {
    margin-right: 0.18em;
  }
`;

export const HeadingWord = styled.span`
  display: block;
  font-size: 40px;
font-weight: 600;
color: #00000;
  
  color: #0d1b3e;
  line-height: 0.92;
  // text-transform: uppercase;
  transform: translateY(110%);
  opacity: 0;

  ${({ $delay }) => css`
    animation: ${slideUp} 1s cubic-bezier(0.16, 1, 0.3, 1) ${$delay}s forwards;
  `}

  @media (max-width: 768px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

/* ─────────────────────────────────────────────────────────────
   PRODUCT IMAGE (robotic arm)  — overlaps heading
───────────────────────────────────────────────────────────── */

export const ProductImage = styled.div`
  position: absolute;
  right: 100px;
  bottom: 0px;
  width: clamp(460px, 22vw, 500px);
  z-index: 10;
  opacity: 0;
  animation: ${imageReveal} 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards;
  pointer-events: none;

  img {
    width: 100%;
    height: auto;
    object-fit: contain;
    display: block;
    /* Subtle drop shadow to lift off background */
    filter: drop-shadow(0 24px 40px rgba(0, 0, 0, 0.45));
  }

  @media (max-width: 768px) {
    right: 10px;
    bottom: -20px;
    width: clamp(120px, 35vw, 180px);
  }
`;

/* Placeholder when no image provided */
export const ImagePlaceholder = styled.div`
  width: 100%;
  aspect-ratio: 0.75;
  border: 1.5px dashed rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(0, 0, 0, 0.2);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 500;
`;

/* ─────────────────────────────────────────────────────────────
   DIVIDER LINE under heading
───────────────────────────────────────────────────────────── */

export const DividerLine = styled.div`
  width: 100%;
  height: 1px;
  background: rgba(0, 0, 0, 0.15);
  margin: 28px 0 32px;
  transform-origin: left;
  transform: scaleX(0);
  animation: ${lineExpand} 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards;
`;

/* ─────────────────────────────────────────────────────────────
   TEXT COLUMNS
───────────────────────────────────────────────────────────── */

export const TextColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  max-width: 720px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

export const TextBlock = styled.div`
  opacity: 0;

  ${({ $delay }) => css`
    animation: ${fadeIn} 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${$delay}s forwards;
  `}
`;

export const TextParagraph = styled.p`
  font-size: 16px;
  line-height: 1.75;
  color: #444;
  font-weight: 400;
  letter-spacing: 0.005em;

  @media (max-width: 600px) {
    font-size: 15px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

/* ─────────────────────────────────────────────────────────────
   BOTTOM LABEL ROW
───────────────────────────────────────────────────────────── */

export const BottomRow = styled.div`
  margin-top: 48px;
  display: flex;
  align-items: center;
  gap: 20px;
  opacity: 0;
  animation: ${fadeIn} 0.85s cubic-bezier(0.16, 1, 0.3, 1) 1.1s forwards;
`;

export const BottomLabel = styled.span`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(0, 0, 0, 0.35);
`;

export const BottomDot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.3);
  display: inline-block;
`;

export const BottomYear = styled.span`
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: rgba(0, 0, 0, 0.3);
`;

/* ─────────────────────────────────────────────────────────────
   RIGHT STATS SIDEBAR
───────────────────────────────────────────────────────────── */

export const StatsSidebar = styled.aside`
  border-left: 1px solid rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  padding-top: 40px;

  @media (max-width: 768px) {
    border-left: none;
    border-top: 1px solid rgba(0, 0, 0, 0.12);
    flex-direction: row;
    flex-wrap: wrap;
    padding: 24px 20px;
    gap: 0;
  }
`;

export const StatItem = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff; 
  justify-content: center;
  padding: 0 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  min-height: 100px;
  opacity: 0;

  ${({ $delay }) => css`
    animation: ${countUp} 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${$delay}s forwards;
  `}

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    width: 50%;
    border-bottom: none;
    border-right: 1px solid rgba(0, 0, 0, 0.1);
    min-height: 80px;
    padding: 16px;

    &:nth-child(2n) {
      border-right: none;
    }
  }
`;

export const StatNumber = styled.span`
  font-size: clamp(22px, 2.8vw, 32px);
  font-weight: 800;
  color: #0d0d0d;
  letter-spacing: -0.04em;
  line-height: 1;

  display: block;
  margin-bottom: 6px;
`;

export const StatLabel = styled.span`
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(0, 0, 0, 0.35);
  text-align: center;
  display: block;
  line-height: 1.5;
`;

/* ─────────────────────────────────────────────────────────────
   ANIMATED COUNTER HOOK
   Counts from 0 → target over `duration` ms, starts when
   the element enters the viewport.
───────────────────────────────────────────────────────────── */
const useCountUp = (target, duration = 1600, startDelay = 0) => {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  /* Intersection Observer — start counting when visible */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  /* RAF-based counter */
  useEffect(() => {
    if (!started) return;
    let timeout = setTimeout(() => {
      let start = null;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out-quart
        const eased = 1 - Math.pow(1 - progress, 4);
        setValue(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(step);
        else setValue(target);
      };
      requestAnimationFrame(step);
    }, startDelay);

    return () => clearTimeout(timeout);
  }, [started, target, duration, startDelay]);

  return { value, ref };
};

/* ─────────────────────────────────────────────────────────────
   STAT COUNTER COMPONENT
───────────────────────────────────────────────────────────── */
const Counter = ({ value, label, suffix = "", delay }) => {
  const { value: animated, ref } = useCountUp(value, 1400, delay * 1000);
  return (
    <StatItem ref={ref} $delay={0.75 + delay * 0.15}>
      <StatNumber>
        {animated}
        {suffix}
      </StatNumber>
      <StatLabel>{label}</StatLabel>
    </StatItem>
  );
};

/* ─────────────────────────────────────────────────────────────
   ABOUT PAGE
   ─────────────────────────────────────────────────────
   Pass a product image via:
     <AboutPage productImage="/images/robot-arm.png" />
   or leave empty to show placeholder.
───────────────────────────────────────────────────────────── */
const About = () => {
  const STATS = [
    { value: 20, suffix: "", label: "Years of Experience" },
    { value: 15, suffix: "+", label: "Industry Certifications" },
    { value: 3,  suffix: "K+", label: "Units Delivered" },
    { value: 12, suffix: "+", label: "Countries Served" },
  ];

  return (
    <PageWrapper>
      <Navbar />

      <AboutWrapper>
        
        {/* ════════════════════════════════════════════
            LEFT — Main content
        ════════════════════════════════════════════ */}
        <MainContent>
          
          {/* ── Giant Heading ── */}
          <HeadingArea>
            
            <HeadingInner>
              {/* "ABOUT" word */}
              <WordClip>
                <HeadingWord $delay={0.05}>About</HeadingWord>
              </WordClip>
              {/* " US" word */}
              <WordClip>
                <HeadingWord $delay={0.15}>Us</HeadingWord>
              </WordClip>
            </HeadingInner>

            {/* ── Robotic arm / product image overlapping heading ── */}
           
          </HeadingArea>

          {/* ── Divider ── */}
          <DividerLine />

          {/* ── Two-column text ── */}
          <TextColumns>
            <TextBlock $delay={0.85}>
              <TextParagraph>
                HRI Pumps, a brand of Harivallabh Roto Industries, is one of
                the leading manufacturers and suppliers of various series of
                Rotary Gear Pumps, SS Gear Pumps, and Flange Type Gear Pumps
                since 1999 in India. Our pumps are widely used in chemical
                plants and other industries where viscous and semi-liquid
                materials are handled.
              </TextParagraph>
            </TextBlock>

            <TextBlock $delay={0.95}>
              <TextParagraph>
                With over two decades of experience, HRI Pumps has built a
                strong reputation for delivering high-quality, reliable, and
                efficient pumping solutions. We have a skilled &amp; dedicated
                team for design and development who are innovative and
                conscious to understand and fulfill the market requirement.
              </TextParagraph>
            </TextBlock>
          </TextColumns>
          <ProductImage>
                <img src={productImage} alt="Product" />
                {/* <ImagePlaceholder>
                  Product<br />Image
                </ImagePlaceholder> */}
              
            </ProductImage>
          {/* ── Bottom label row ── */}
          <BottomRow>
            <BottomLabel>HRI Pumps</BottomLabel>
            <BottomDot />
            <BottomLabel>Harivallabh Roto Industries</BottomLabel>
            <BottomDot />
            <BottomYear>Est. 1999</BottomYear>
          </BottomRow>
        </MainContent>

        {/* ════════════════════════════════════════════
            RIGHT — Stats sidebar
        ════════════════════════════════════════════ */}
        {/* <StatsSidebar>
          {STATS.map((stat, i) => (
            <Counter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={i}
            />
          ))}
        </StatsSidebar> */}
      </AboutWrapper>

      <CTAAndFooter />
    </PageWrapper>
  );
};

export default About;