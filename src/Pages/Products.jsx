import React, { useState } from "react";
import styled, { css, keyframes } from "styled-components";

import HrGearPump from "../assets/Images/bck1.png";
import GearPUMP from "../assets/Images/bck2.png";
import CTAAndFooter from "../Component/Footer/footer";
import Navbar from "../Component/Navbar/Navbar";

/* ─── Animations ─────────────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const slideUp = keyframes`
  0%   { transform: translateY(110%); opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
`;

/* ─── Page Shell ─────────────────────────────────────────── */
const Page = styled.div`
  padding: 100px 40px 0px 40px;
  background: #fff;
  font-family: "DM Sans", sans-serif;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 80px 16px 60px;
  }
`;

/* ─── Heading ────────────────────────────────────────────── */
const HeadingArea = styled.div`
  margin-bottom: 56px;
  margin-top: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const HeadingInner = styled.div`
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  gap: 0.18em;
`;

const WordClip = styled.div`
  overflow: hidden;
  display: inline-block;
`;

const HeadingWord = styled.span`
  display: block;
   font-size: 40px;
  font-weight: 600;
  text-align: center;
  color: #000;
  line-height: 0.92;
  transform: translateY(110%);
  opacity: 0;
  ${({ $delay }) => css`
    animation: ${slideUp} 0.9s cubic-bezier(0.16, 1, 0.5, 1) ${$delay}s forwards;
  `}

  @media (max-width: 600px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }

`;

const Subtitle = styled.p`
  margin-top: 16px;
  font-size: 20px;
font-weight: 400;
color: #999;
  animation: ${fadeUp} 0.8s ease 0.4s both;

  @media (max-width: 600px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    text-align: center;
  }
`;

/* ─── Product Grid ───────────────────────────────────────── */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(480px, 1fr));
  gap: 32px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

/* ─── Card ───────────────────────────────────────────────── */
const Card = styled.div`
  background: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  animation: ${fadeUp} 0.7s ease ${({ $delay }) => $delay || "0s"} both;
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

/* ─── Card Header ────────────────────────────────────────── */
const CardHeader = styled.div`
  background: linear-gradient(135deg, #0d1b3e 0%, #1a3a7c 100%);
  padding: 28px 28px 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    right: -40px;
    top: -40px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.04);
  }
`;

const ProductBadge = styled.span`
  display: inline-block;
  background: rgba(255, 255, 255, 0.12);
  color: #93c5fd;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 20px;
  margin-bottom: 10px;
`;

const ProductName = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 6px;
  letter-spacing: -0.3px;
`;

const ProductModel = styled.p`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0 0 20px;
`;

const ProductImage = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: 200px;
  position: relative;
  z-index: 1;

  img {
    max-height: 190px;
    max-width: 100%;
    object-fit: contain;
    filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.4));
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.04) translateY(-4px);
  }
`;

/* ─── Stat Bar ───────────────────────────────────────────── */
const StatBar = styled.div`
  display: flex;
  gap: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const Stat = styled.div`
  flex: 1;
  padding: 14px 12px;
  text-align: center;
  border-right: 1px solid rgba(255, 255, 255, 0.08);

  &:last-child {
    border-right: none;
  }
`;

const StatValue = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
`;

const StatLabel = styled.div`
  font-size: 10px;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-top: 2px;
`;

/* ─── Tabs ───────────────────────────────────────────────── */
const TabBar = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 20px;
  gap: 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Tab = styled.button`
  background: none;
  border: none;
  padding: 14px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "#0d1b3e" : "#9ca3af")};
  border-bottom: 2px solid
    ${({ $active }) => ($active ? "#1a3a7c" : "transparent")};
  transition: all 0.2s ease;
  white-space: nowrap;
  font-family: "DM Sans", sans-serif;

  &:hover {
    color: #0d1b3e;
  }
`;

/* ─── Tab Content ────────────────────────────────────────── */
const TabContent = styled.div`
  padding: 24px;
  flex: 1;
`;

/* ─── Overview Tab ───────────────────────────────────────── */
const DescriptionPara = styled.p`
  font-size: 14px;
  color: #374151;
  line-height: 1.75;
  margin: 0 0 12px;

  &:last-child {
    margin-bottom: 0;
  }
`;

/* ─── Specs Table ────────────────────────────────────────── */
const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
`;

const Thead = styled.thead`
  background: #0d1b3e;
  color: #fff;

  th {
    padding: 10px 14px;
    text-align: left;
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
`;

const Tbody = styled.tbody`
  tr:nth-child(even) {
    background: #f9fafb;
  }

  tr:hover {
    background: #eff6ff;
  }

  td {
    padding: 9px 14px;
    border-bottom: 1px solid #f3f4f6;
    color: #374151;
    white-space: nowrap;
  }
`;

const SectionTitle = styled.h3`
  font-size: 13px;
  font-weight: 700;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 0 0 12px;
`;

/* ─── Features & Applications ────────────────────────────── */
const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureBox = styled.div`
  background: #f8faff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e0e9ff;
`;

const FeatureTitle = styled.h4`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #1a3a7c;
  margin: 0 0 10px;
`;

const FeatureList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const FeatureItem = styled.li`
  font-size: 13px;
  color: #374151;
  padding: 5px 0;
  border-bottom: 1px solid #e0e9ff;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.4;

  &:last-child {
    border-bottom: none;
  }

  &::before {
    content: "";
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #1a3a7c;
    flex-shrink: 0;
    margin-top: 5px;
  }
`;

/* ─── Materials Tab ──────────────────────────────────────── */
const MaterialRow = styled.tr`
  td:first-child {
    font-weight: 600;
    color: #0d1b3e;
    width: 45%;
  }
`;

/* ─── Data ───────────────────────────────────────────────── */
const products = [
  {
    id: 1,
    name: "S.S Gear Pump",
    badge: "HRS Series",
    model: "Model HRS — Stainless Steel Rotary Gear Pump",
    image: GearPUMP,
    stats: [
      { value: "SS-316", label: "Material" },
      { value: "350 LPM", label: "Max Flow" },
      { value: "200°C", label: "Max Temp" },
      { value: "10 kg/cm²", label: "Max Press" },
    ],
    description: [
      "Our range of products includes stainless steel gear pump, S.S 316 gear pump, stainless steel dairy pump, and S.S rotary gear pump.",
      "HRI PUMPS is a leading quality Manufacturer and Supplier of Stainless Steel Gear Pump, SS 316 Gear Pump, and SS Rotary Gear Pump in India. Widely used for transfer of corrosive chemicals & viscous liquids in pharmaceutical and chemical industries.",
      "Model HRS features all SS-316 three-piece construction with investment cast, making it easily cleanable and maintainable — ideal for food industries. Equipped with PTFE coated DU bushes and a specially designed wear-plate in gunmetal or Teflon. Sealing via GFO pack sealant and viton oil seal ensures leak-free operation.",
    ],
    sizeTable: {
      headers: ["Model", "Suction & Delivery", "LPM", "US GPM", "M³/hr"],
      rows: [
        ["HRS-025", '1/4" × 1/4"', "8", "2.1", "0.5"],
        ["HRS-040", '3/8" × 3/8"', "15", "3.9", "0.9"],
        ["HRS-050", '1/2" × 1/2"', "25", "6.6", "1.5"],
        ["HRS-075", '3/4" × 3/4"', "30", "7.9", "1.8"],
        ["HRS-100", '1" × 1"', "50", "13.2", "3.0"],
        ["HRS-125", '1¼" × 1¼"', "83", "21.9", "4.98"],
        ["HRS-150", '1½" × 1½"', "125", "33.0", "7.5"],
        ["HRS-200", '2" × 2"', "200", "52.8", "12.0"],
        ["HRS-250", '2½" × 2½"', "350", "79.2", "18.0"],
      ],
    },
    features: [
      "Three-piece construction — easily cleanable & maintainable",
      "PTFE coated DU bush for smooth, dry bearing running",
      "Self priming pump",
      "Single helical gear design",
      "Bi-directional positive displacement",
      "Corrosion resistant construction",
    ],
    applications: [
      "Food products: Ghee, Butter, Pulp, Vegetable sauce",
      "Pharmaceutical industries",
      "Filling machines",
      "Cosmetic industries",
      "Dyes and Resins",
      "Chemical industries for corrosive viscous chemicals",
      "Dyeing and Printing house",
      "Special chemical and Acid industries",
    ],
    materials: [
      ["Pump Body", "CF8M [SS-316]"],
      ["Front Cover", "CF8M [SS-316]"],
      ["Back Cover", "CF8M [SS-316]"],
      ["Gland Cover", "SS-316"],
      ["Packing", "Teflon Sheet"],
      ["Sealing", '"GFO" Pack Teflon / Mech. Seal / Viton oil seal'],
      ["Bush Bearings", "PTFE Coated DU Bush, Bronze Wear Plate"],
      ["Mounting Bracket", "C.I. Gr.-20 IS 210"],
      ["HEX Nut & LN Key Nut", "AISI [SS-316]"],
      ["Rotor / Stator Shaft", "AISI [SS-316]"],
      ["R.H. & L.H. Gear", "AISI [SS-316]"],
      ["Key for Coupling", "SS-304"],
    ],
  },
  {
    id: 2,
    name: "HR Series Gear Pump",
    badge: "HR Series",
    model: "Model FM — Cast Iron Rotary Gear Pump",
    image: HrGearPump,
    stats: [
      { value: "Cast Iron", label: "Material" },
      { value: "500 LPM", label: "Max Flow" },
      { value: "200°C", label: "Max Temp" },
      { value: "10 kg/cm²", label: "Max Press" },
    ],
    description: [
      "HRI PUMPS offer Rotary Gear Pump Model FM a self-priming, foot mounting type positive displacement rotary gear pump.Model HR is having with simple two-piece Graded Cast Iron construction. which is single helical modified profile EN8 gears press Fitted with single helical modified profile EN8 gears press fitted on EN19 hardened and grind-finished shaft, firmly supported by 4 self-lubricated DU bush bearings for smooth running. The relief valve can be reversed by simply swapping parts to the opposite side.",
      "Available in 1/2 to 3 suction/delivery sizes. Designed to run at 1440 RPM, handling viscosity up to 1,00,000 SSU at temperatures up to 200°C. Reducing speed for larger sizes is recommended to improve efficiency, reduce noise, and extend operational life.",
    ],
    sizeTable: {
      headers: ["Model", "Suction & Delivery", "LPM", "US GPM", "M³/hr"],
      rows: [
        ["HR-050", '1/2" × 1/2"', "20", "5.2", "1.2"],
        ["HR-075", '3/4" × 3/4"', "30", "7.9", "1.8"],
        ["HR-100", '1" × 1"', "50", "13.2", "3.0"],
        ["HR-125", '1¼" × 1¼"', "75", "19.8", "4.5"],
        ["HR-150", '1½" × 1½"', "110", "29.0", "6.6"],
        ["HR-200", '2" × 2"', "225", "59.4", "13.5"],
        ["HR-250", '2½" × 2½"', "350", "92.5", "21.0"],
        ["HR-300", '3" × 3"', "500", "132.0", "30.0"],
      ],
    },
    features: [
      "Simple and efficient design",
      "Single helical gear (double helical optionally available)",
      "Low noise operation",
      "Wide capacity range",
      "Easy to maintain",
      "Built-in relief valve design",
      "High efficiency",
      "Self priming pump",
      "Bi-directional positive displacement",
    ],
    applications: [
      "Refineries",
      "All kinds of mineral oils",
      "Printing inks",
      "Dyes and Resins",
      "Glycerin and Glycol",
      "Bitumen",
      "Fuel oil, Diesel oil, Furnace oil",
      "Power plant",
      "Steel plant",
      "Cement plant",
      "Oil storage installation",
    ],
    materials: [
      ["Body", "IS.210 FG 220 C.I. Grade"],
      ["Back Cover", "IS.210 FG 220 C.I. Grade"],
      ["Gland Cover", "IS.210 FG 220 C.I. Grade"],
      ["R.H. & L.H. Gear (Standard)", "EN-8"],
      ["R.H. & L.H. Gear (H.T.)", "EN-8 [Nitrided]"],
      ["Rotor / Stator Shaft", "EN-19"],
      ["Bearings (Bushes)", "Teflon Coated DU Bush Bearing"],
      ["Sealing (Standard)", "Neoprene Oil Seal / Mechanical Seal"],
      ["Sealing (H.T.)", '"GFO" Pack Teflon / Viton Oil Seal'],
      ["R.V. Cap", "Mild Steel (M.S)"],
      ["Key for Coupling", "EN-8"],
    ],
  },
];

const TABS = ["Overview", "Size Specs", "Features & Applications", "Materials"];

/* ─── ProductCard Component ──────────────────────────────── */
function ProductCard({ product, delay }) {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <Card $delay={delay}>
      {/* Header */}
      <CardHeader>
        <ProductBadge>{product.badge}</ProductBadge>
        <ProductName>{product.name}</ProductName>
        <ProductModel>{product.model}</ProductModel>
        <ProductImage>
          <img src={product.image} alt={product.name} />
        </ProductImage>
        <StatBar>
          {product.stats.map((s, i) => (
            <Stat key={i}>
              <StatValue>{s.value}</StatValue>
              <StatLabel>{s.label}</StatLabel>
            </Stat>
          ))}
        </StatBar>
      </CardHeader>

      {/* Tabs */}
      <TabBar>
        {TABS.map((t) => (
          <Tab key={t} $active={activeTab === t} onClick={() => setActiveTab(t)}>
            {t}
          </Tab>
        ))}
      </TabBar>

      {/* Tab Content */}
      <TabContent>
        {activeTab === "Overview" && (
          <>
            {product.description.map((p, i) => (
              <DescriptionPara key={i}>{p}</DescriptionPara>
            ))}
          </>
        )}

        {activeTab === "Size Specs" && (
          <>
            <SectionTitle>Size Availability — Capacity at 1440 RPM</SectionTitle>
            <TableWrapper>
              <StyledTable>
                <Thead>
                  <tr>
                    {product.sizeTable.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </Thead>
                <Tbody>
                  {product.sizeTable.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </Tbody>
              </StyledTable>
            </TableWrapper>
          </>
        )}

        {activeTab === "Features & Applications" && (
          <TwoCol>
            <FeatureBox>
              <FeatureTitle>Features</FeatureTitle>
              <FeatureList>
                {product.features.map((f, i) => (
                  <FeatureItem key={i}>{f}</FeatureItem>
                ))}
              </FeatureList>
            </FeatureBox>
            <FeatureBox>
              <FeatureTitle>Applications</FeatureTitle>
              <FeatureList>
                {product.applications.map((a, i) => (
                  <FeatureItem key={i}>{a}</FeatureItem>
                ))}
              </FeatureList>
            </FeatureBox>
          </TwoCol>
        )}

        {activeTab === "Materials" && (
          <>
            <SectionTitle>Material of Construction</SectionTitle>
            <TableWrapper>
              <StyledTable>
                <Thead>
                  <tr>
                    <th>Part / Component</th>
                    <th>Material</th>
                  </tr>
                </Thead>
                <Tbody>
                  {product.materials.map(([part, mat], i) => (
                    <MaterialRow key={i}>
                      <td>{part}</td>
                      <td>{mat}</td>
                    </MaterialRow>
                  ))}
                </Tbody>
              </StyledTable>
            </TableWrapper>
          </>
        )}
      </TabContent>
    </Card>
  );
}

/* ─── Page Export ────────────────────────────────────────── */
export default function ProductPage() {
  return (
    <>
      <Navbar/>
      <Page>
        <HeadingArea>
          <HeadingInner>
            <WordClip>
              <HeadingWord $delay={0.05}>Our</HeadingWord>
            </WordClip>
            <WordClip>
              <HeadingWord $delay={0.15}>Products</HeadingWord>
            </WordClip>
          </HeadingInner>
          <Subtitle>
            ISO 9001:2015 Certified · External Rotary Gear Pump Manufacturer
          </Subtitle>
        </HeadingArea>

        <Grid>
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={`${0.1 + i * 0.15}s`} />
          ))}
        </Grid>
        </Page>
        <CTAAndFooter/>
      
    </>
  );
}