import * as React from "react";
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Img,
  Text,
  Button,
  Link } from
"@react-email/components";

interface StackSatsBrandedEmailProps {
  preview: string;
  heading: string;
  paragraph?: string;
  subheading?: string;
  codeBlock?: string;
  buttonLabel?: string;
  buttonHref?: string;
  footerNote?: string;
}


export const StackSatsBrandedEmail = ({
  preview,
  heading,
  paragraph,
  subheading,
  codeBlock,
  buttonLabel,
  buttonHref,
  footerNote = "Helping you stay ahead!"
}: StackSatsBrandedEmailProps) =>
<Html>
    <Head />
    <Preview>{preview}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Img
          src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png"
          width="136"
          height="136"
          alt="StackSats Logo"
          style={logo} />

          <Text style={headingStyle}>{heading}</Text>
          {paragraph && <Text style={paragraphStyle}>{paragraph}</Text>}
          {codeBlock &&
        <Section style={codeContainer}>
              <Text style={codeText}>{codeBlock}</Text>
            </Section>
        }
          {buttonLabel && buttonHref &&
        <Button style={buttonStyle} href={buttonHref}>
              {buttonLabel.toUpperCase()}
            </Button>
        }
          {subheading && <Text style={subheadingStyle}>{subheading}</Text>}
          <Img
          src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/tqv/gew/tf9/pop-up-mobile__1_-removebg-preview.png"
          width="204"
          height="auto"
          alt="StackSats App"
          style={appImage} />

        </Section>
        <Section style={footer}>
          <table style={footerTable}>
            <tr>
              <td style={footerColumn}>
                <Img
                src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png"
                width="98"
                height="98"
                alt="StackSats"
                style={footerLogo} />

                <Text style={footerText}>{footerNote}</Text>
              </td>
              <td style={footerColumn}>
                <Text style={footerHeading}>Subscription</Text>
                <Text style={footerLink}>Upgrade</Text>
                <Text style={footerLink}>Cancel</Text>
              </td>
              <td style={footerColumn}>
                <Text style={footerHeading}>Company</Text>
                <Link href="mailto:info@stacksats.ai" style={footerLinkAnchor}>
                  info@stacksats.ai
                </Link>
                <Link
                href="https://stacksats.ai/support"
                style={footerLinkAnchor}>

                  Support
                </Link>
              </td>
            </tr>
          </table>
        </Section>
      </Container>
    </Body>
  </Html>;



StackSatsBrandedEmail.PreviewProps = {
  preview: "StackSats Branded Email",
  heading: "Generic Heading",
  paragraph: "Body copy here",
  codeBlock: "123456",
  buttonLabel: "Open App",
  buttonHref: "https://stacksats.ai",
  subheading: "Supporting subheading goes here."
} as StackSatsBrandedEmailProps;


const main = {
  backgroundColor: "#ffffff",
  fontFamily: "'Fira Sans', 'Lucida Sans Unicode', 'Lucida Grande', sans-serif"
};

const container = {
  margin: "0 auto",
  width: "100%",
  maxWidth: "680px"
};

const header = {
  backgroundColor: "#1d4ed8",
  backgroundImage:
  "url('https://d1oco4z2z1fhwp.cloudfront.net/templates/default/9956/bg_bank.jpg')",
  backgroundSize: "cover",
  padding: "35px 10px 60px",
  textAlign: "center" as const
};

const logo = {
  margin: "0 auto 15px",
  display: "block"
};

const headingStyle = {
  color: "#ffffff",
  fontSize: "58px",
  fontWeight: 700,
  lineHeight: "1.2",
  margin: "15px 0"
};

const paragraphStyle = {
  color: "#ffffff",
  fontSize: "23px",
  fontWeight: 400,
  lineHeight: "1.5",
  margin: "20px 10px 25px"
};

const codeContainer = {
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  padding: "20px 40px",
  margin: "30px auto",
  display: "inline-block"
};

const codeText = {
  color: "#1d4ed8",
  fontSize: "48px",
  fontWeight: 700,
  letterSpacing: "8px",
  margin: 0,
  textAlign: "center" as const
};

const appImage = {
  margin: "25px auto 40px",
  display: "block"
};

const buttonStyle = {
  backgroundColor: "#ffffff",
  color: "#0d3180",
  fontSize: "16px",
  fontWeight: 700,
  borderRadius: "5px",
  padding: "10px 20px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  margin: "10px auto"
};

const subheadingStyle = {
  color: "#ffffff",
  fontSize: "22px",
  fontWeight: 400,
  lineHeight: "1.2",
  margin: "30px 10px 0"
};

const footer = {
  backgroundColor: "#121722",
  padding: "30px 20px"
};

const footerTable = {
  width: "100%"
};

const footerColumn = {
  verticalAlign: "top" as const,
  padding: "10px",
  width: "33.33%"
};

const footerLogo = {
  margin: "0 auto 10px",
  display: "block"
};

const footerText = {
  color: "#d1d5db",
  fontSize: "14px",
  textAlign: "center" as const,
  margin: "10px 0"
};

const footerHeading = {
  color: "#d1d5db",
  fontSize: "16px",
  fontWeight: 700,
  margin: "0 0 10px"
};

const footerLink = {
  color: "#d1d5db",
  fontSize: "14px",
  display: "block",
  margin: "0 0 10px"
};

const footerLinkAnchor = {
  color: "#d1d5db",
  fontSize: "14px",
  textDecoration: "none",
  display: "block",
  margin: "0 0 10px"
};

export default StackSatsBrandedEmail;