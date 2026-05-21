import React from "react";
import styled from "styled-components";
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from "react-icons/fi";
import Navbar from "../Component/Navbar/Navbar";
import CTAAndFooter from "../Component/Footer/footer";


const Section = styled.section`

`;

const Wrapper = styled.section`
  padding: 40px 40px;
  margin:80px;
  border-radius: 50px;
  background: #f8fafc;
  font-family: "DM Sans", sans-serif;

  @media (max-width: 768px) {
    padding: 40px;
    margin: 40px;
  }

  @media (max-width: 480px) {
    padding: 20px 20px;
    margin: 20px;
  }
`;



const Container = styled.div`
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 30px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    gap: 20px;
  }

`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 480px) {
    gap: 15px;
  }
`;

const Card = styled.div`
  display: flex;
  gap: 15px;
  padding: 18px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);

  @media (max-width: 480px) {
    gap: 10px;
    padding: 15px;
  }
`;

const Icon = styled.div`
  font-size: 20px;
  color: #3b5bfd;
`;

const Content = styled.div`
  h4 {
    margin-bottom: 5px;
    font-size: 16px;
   
    @media (max-width: 480px) {
      font-size: 14px;
    }

  }
  p {
    font-size: 14px;
    color: #555;

    @media (max-width: 480px) {
      font-size: 12px;
    }
 
  }
`;

const Highlight = styled.p`
  background: #e8efff;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
`;

const MapBox = styled.div`
  height: 200px;
  background: #e5e7eb;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #777;
`;

const Right = styled.div``;

const FormCard = styled.div`
  background: #fff;
  padding: 25px;
  border-radius: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);

  h2 {
    margin-bottom: 10px;

    @media (max-width: 480px) {
      font-size: 20px;
    }
  }

  p {
    font-size: 14px;
    color: #666;
    margin-bottom: 20px;

    @media (max-width: 480px) {
      font-size: 12px;
    }
  }
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Row = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #ddd;
  outline: none;
  &:focus {
    border-color: #3b5bfd;
  }

  @media (max-width: 600px) {
    width: 100%;
  }

  @media (max-width: 480px) {
    padding: 10px;

     &::placeholder {
    font-size: 12px;
  }
  }

 
`;

const Textarea = styled.textarea`
  padding: 12px;
  height: 120px;
  border-radius: 12px;
  border: 1px solid #ddd;
  resize: none;

  &:focus {
    border-color: #3b5bfd;
  }
`;

const Button = styled.button`
  background: #2f3e8f;
  color: white;
  padding: 14px;
  border: none;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: #25357a;
  }
`;

const Container2 = styled.div`
width: 100%;
font-family: "DM Sans", sans-serif;
height: 100%;
display: flex;

flex-direction: column;
align-items: center;
justify-content: center;
// margin-top: 50px;
padding-top: 100px;
margin-bottom: 50px;
`;

const Title = styled.h1`
font-size: 16px;
font-weight: 600;
  background-color: #E6E9EF;
padding: 10px 10px;
border-radius: 20px;
max-width: 800px;
color: #3a5bbf;
margin-bottom: 20px;
font-family: "DM Sans", sans-serif;

@media (max-width: 768px) {
  font-size: 14px;
  max-width: 600px;
}

@media (max-width: 480px) {
  font-size: 12px;
  max-width: 400px;
}
`;

const Heading = styled.h2`
text-align: center;
font-size: 40px;
font-weight: 600;
color: #00000;
max-width: 800px;
margin-bottom: 16px;

@media (max-width: 768px) {
  font-size: 32px;
  max-width: 600px;
}

@media (max-width: 480px) {
  font-size: 24px;
  max-width: 400px;
}
`;

const Des = styled.p`
text-align: center;
font-size: 20px;
font-weight: 400;
color: #999;
max-width: 800px;

@media (max-width: 768px) {
  font-size: 16px;
  max-width: 600px;
}

@media (max-width: 480px) {
  font-size: 14px;
  max-width: 290px;
}
`;


const ContactSection = () => {
  return (
    <Section>
    <Navbar/>
    <Container2>
          <Title>Get in Touch</Title>
          <Heading>Contact Us</Heading>
          <Des>Have a question about our pumps or need a custom solution? Reach out to our team — we're here to help.</Des>
        </Container2>
    <Wrapper>
      <Container>
     
        {/* LEFT SIDE */}
      

        {/* RIGHT SIDE */}
        <Right>
          <FormCard>
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and we'll respond within 24 hours.</p>

            <Form>
              <Row>
                <Input placeholder="Full Name *" />
                <Input placeholder="Email Address *" />
              </Row>

              <Row>
                <Input placeholder="Phone Number" />
                <Input placeholder="Company Name" />
              </Row>

              <Textarea placeholder="Tell us about your requirements..." />

              <Button>
                <FiSend /> Send Message
              </Button>
            </Form>
          </FormCard>
        </Right>
        <Left>
          <Card>
            <Icon><FiMapPin /></Icon>
            <Content>
              <h4>Visit Us</h4>
              <p> B/14, Dev I Land Industrial Estate,Nr. Zaveri Estate </p>
              <p>Kathwada, Ahmedabad (Gujarat).382430</p>
            </Content>
          </Card>

          <Card>
            <Icon><FiPhone /></Icon>
            <Content>
              <h4>Call Us</h4>
              <p>+91 90233 85371</p>
            </Content>
          </Card>

          <Card>
            <Icon><FiMail /></Icon>
            <Content>
              <h4>Email Us</h4>
              <p>harivallabhrotoindustries@gmail.com</p>
            </Content>
          </Card>

          {/* <Card>
            <Icon><FiClock /></Icon>
            <Content>
              <h4>Working Hours</h4>
              <Highlight>Mon - Sat: 9:00 AM – 6:00 PM</Highlight>
            </Content>
          </Card> */}

          <MapBox>
            <p>Map Location</p>
          </MapBox>
        </Left>
      </Container>
    </Wrapper>
    <CTAAndFooter/>
    </Section>
  );
};

export default ContactSection;