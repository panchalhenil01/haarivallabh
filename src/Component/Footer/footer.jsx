import React from "react";
import styled, { keyframes } from "styled-components";
import logo from "../../assets/Images/logo.png"
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

// ── Keyframes ─────────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.35; transform: scale(1); }
  50%       { opacity: 0.55; transform: scale(1.06); }
`;

const spinSlowReverse = keyframes`
  from { transform: rotate(360deg); }
  to   { transform: rotate(0deg); }
`;

// ─────────────────────────────────────────────────────────────────────────────
// CTA SECTION
// ─────────────────────────────────────────────────────────────────────────────
const CTASection = styled.section`
  position: relative;
  width: 100%;
  background: #fff;
  padding: 88px 24px;
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
  font-family: "DM Sans", sans-serif;

  /* subtle radial glow */
  &::before {
    content: "";
    position: absolute;
    inset: 0;

    pointer-events: none;
  }

  @media (max-width: 768px) { padding: 68px 24px; }
  @media (max-width: 480px) { padding: 56px 16px; }
`;

const CTAInner = styled.div`
  position: relative;
  max-width: 640px;
  margin: 0 auto;
  animation: ${fadeUp} 0.6s ease both;
`;

const CTATitle = styled.h2`
  margin: 0 0 16px;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 600;
  color: #0d1b3e;
  letter-spacing: -0.4px;
  line-height: 1.2;
`;

const CTASubtitle = styled.p`
  margin: 0 0 36px;
  font-size: 1rem;
  color: #0f1729;
  line-height: 1.75;

  @media (max-width: 480px) { font-size: 0.9rem; }
`;

const CTAButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const BtnPrimary = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 8px;
  background: #1a3399;
  color: #e8edff;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
  cursor: pointer;

  &:hover {
    background: ;
    border-color: rgba(255,255,255,0.75);
    transform: translateY(-2px);
  }

  @media (max-width: 480px) { width: 100%; justify-content: center; }
`;

const BtnSecondary = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 8px;
  background: #e8edff;
  // border: 1.5px solid #0f1729;
  color: #1a3399;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.22s ease, transform 0.22s ease;
  cursor: pointer;

  &:hover {
    background: #e8edff;
    border-color: rgba(255,255,255,0.75);
    transform: translateY(-2px);
  }

  @media (max-width: 480px) { width: 100%; justify-content: center; }
`;

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────
const FooterWrapper = styled.footer`
  position: relative;
  width: 100%;
  background: #1a3399;
  overflow: hidden;
  font-family: DM Sans, sans-serif;

  /* ── Premium layered background ── */

  /* 1. Deep mesh gradient */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background:#1452A3;

  /* 2. Subtle dot-grid texture */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
  }
`;

/* Decorative glowing orbs */
const Orb = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(72px);
  pointer-events: none;
  animation: ${pulse} ${({ $dur }) => $dur || "6s"} ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay || "0s"};

  &.orb-a {
    width: 320px; height: 320px;
    background: rgba(41,82,255,0.12);
    top: -80px; left: -60px;
  }
  &.orb-b {
    width: 260px; height: 260px;
    background: rgba(29,55,180,0.1);
    bottom: 40px; right: -40px;
  }
  &.orb-c {
    width: 180px; height: 180px;
    background: rgba(99,130,255,0.08);
    top: 50%; left: 50%;
    transform: translate(-50%,-50%);
  }
`;

const FooterTop = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 64px 32px 48px;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1.4fr 1.4fr;
  gap: 48px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 40px 32px;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 48px 20px 36px;
  }
`;

/* Brand column */
const BrandCol = styled.div`

gap: 24px;
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
`;

const LogoBox = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 12px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(38,69,204,0.45);

  img {
    width: 200%;
    height: 200%;
  }
`;

const BrandName = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.2px;
`;

const BrandDesc = styled.p`
  font-size: 0.845rem;
  color:#fff;
  line-height: 1.75;
  margin: 0;
  max-width: 600px;
`;

/* Column headings */
const ColHeading = styled.h4`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  
  color: #fff;
  margin: 0 0 22px;
`;

/* Link list */
const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
`;

const LinkItem = styled.li`
  a {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.6);
    text-decoration: none;
    transition: color 0.2s ease, padding-left 0.2s ease;
    display: inline-block;

    &:hover {
      color: #fff;
      padding-left: 4px;
    }
  }
`;

/* Contact rows */
const ContactList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ContactItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.855rem;
  color: rgba(255,255,255,0.6);
  line-height: 1.55;

  svg {
    width: 16px;
    height: 16px;
    min-width: 16px;
    margin-top: 2px;
    stroke: rgba(99,130,255,0.85);
    fill: none;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;

/* Divider */
const Divider = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 80%, transparent 100%);
  mx: 32px;
`;

/* Footer bottom bar */
const FooterBottom = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 32px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 560px) {
    padding: 18px 20px;
    flex-direction: column;
    gap: 6px;
  }
`;

const Copyright = styled.p`
  font-size: 0.8rem;
  color: rgba(255,255,255,0.3);
  margin: 0;
  text-align: center;
`;

const NamePlate = styled.span`
  font-weight: 600;
  font-size: 8rem;
  line-height: 1;
  letter-spacing: -2px;
  color: #ffffff;

  @media (max-width: 560px) {
    font-size: 6rem;
  }

  @media (max-width: 360px) {
    font-size: 4rem;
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


// ── Icons ─────────────────────────────────────────────────────────────────────
const DropletIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
);

// ── Component ─────────────────────────────────────────────────────────────────
export default function CTAAndFooter() {

  const navigate = useNavigate();

  return (
    <>
      {/* ── CTA ── */}
      <CTASection>
        <CTAInner>
          <CTATitle>Ready to Find the Right Pump?</CTATitle>
          <CTASubtitle>
            Our engineering team is ready to help you select the perfect pump
            solution for your application. Get in touch today.
          </CTASubtitle>
          <CTAButtons>
            <BtnPrimary onClick={() => navigate('/contact')}>Request a Quote &nbsp;→</BtnPrimary>
            <BtnSecondary onClick={() => navigate('/products')}>Browse Products</BtnSecondary>
          </CTAButtons>
        </CTAInner>
      </CTASection>

      {/* ── Footer ── */}
      <FooterWrapper>
        {/* Decorative orbs */}
        <Orb className="orb-a" $dur="7s" $delay="0s" />
        <Orb className="orb-b" $dur="9s" $delay="1.5s" />
        <Orb className="orb-c" $dur="11s" $delay="3s" />

        <FooterTop>
          {/* Brand */}
          <BrandCol>
            <LogoRow>
              <LogoBox><img src={logo}/></LogoBox>
              {/* <BrandName>HRI Pumps</BrandName> */}
            </LogoRow>
            <BrandDesc>
              Precision-engineered gear and rotary pumps for diverse industrial
              applications. Trusted by industries worldwide since 1990.
            </BrandDesc>
          </BrandCol>

          {/* Quick Links */}
          <div>
            <ColHeading>Quick Links</ColHeading>
            <LinkList>
            
                <LinkItem><a href="/">Home</a></LinkItem>
                <LinkItem><a href="/about">About</a></LinkItem>
                <LinkItem><a href="/products">Products</a></LinkItem>
                <LinkItem><a href="/contact">Contact</a></LinkItem>
              {/* ))} */}
            </LinkList>
          </div>

          {/* Products */}
          <div>
            <ColHeading>Products</ColHeading>
            <LinkList>
              {[
                "S.S Gear Pump",
                "HR Series Gear Pump",
              ].map((item) => (
                <LinkItem key={item} onClick={() => navigate(`/products`)}><a href="#">{item}</a></LinkItem>
              ))}
            </LinkList>
          </div>
          <GearDecorRight>
        <Icon icon="bi:gear-fill" width="480" height="480" color="#fff" />
      </GearDecorRight>
          {/* Contact */}
          <div>
            <ColHeading>Contact Us</ColHeading>
            <ContactList>
              <ContactItem>
                <MapPinIcon />
                <span>B/14, Dev I Land Industrial Estate,Nr. Zaveri Estate
                Kathwada, Ahmedabad (Gujarat).382430</span>
              </ContactItem>
              <ContactItem>
                <PhoneIcon />
                <span>+91 90233 85371</span>
              </ContactItem>
              <ContactItem>
                <MailIcon />
                <span>harivallabhrotoindustries@gmail.com</span>
              </ContactItem>
            </ContactList>
          </div>
        </FooterTop>
       
        <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
     <NamePlate>HRI GEAR PUMPS</NamePlate>
     </div>
        <Divider />

        <FooterBottom>
          <Copyright>© 2026 HRI Pumps. All rights reserved.</Copyright>
        </FooterBottom>
      </FooterWrapper>
    </>
  );
}