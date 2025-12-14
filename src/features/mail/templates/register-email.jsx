import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Link,
  Hr,
} from "@react-email/components";

export function RegisterEmail({
  userName = "ผู้ใช้งาน",
  appUrl = "http://localhost:3000",
}) {
  return (
    <Html lang="th">
      <Head />
      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* Header with gradient */}
          <Section style={styles.header}>
            <Heading style={styles.headerTitle}>🏖️ Pool Villas</Heading>
            <Text style={styles.headerSubtitle}>Luxury Property Rentals</Text>
          </Section>

          {/* Welcome Message */}
          <Section style={styles.content}>
            <Heading style={styles.title}>
              ยินดีต้อนรับสู่ Pool Villas! 🎉
            </Heading>

            <Text style={styles.text}>สวัสดีค่ะ {userName},</Text>

            <Text style={styles.text}>
              ขอบคุณที่ลงทะเบียนกับเรา! เราดีใจที่คุณเข้ามาเป็นส่วนหนึ่งของชุมชน
              Pool Villas
            </Text>

            <Text style={styles.text}>
              บัญชีของคุณได้ถูกสร้างเรียบร้อยแล้ว
              คุณสามารถเข้าสู่ระบบและเริ่มค้นหาวิลล่าในฝันของคุณได้ทันที
            </Text>

            {/* Features Section */}
            <Section style={styles.featuresBox}>
              <Heading style={styles.featuresTitle}>
                สิ่งที่คุณสามารถทำได้:
              </Heading>
              <Text style={styles.featureItem}>
                ✨ ค้นหาและจองวิลล่าหรูที่คุณชื่นชอบ
              </Text>
              <Text style={styles.featureItem}>
                💼 จัดการการจองของคุณได้ง่ายดาย
              </Text>
              <Text style={styles.featureItem}>⭐ บันทึกรายการโปรดของคุณ</Text>
              <Text style={styles.featureItem}>
                🔔 รับการแจ้งเตือนข้อเสนอพิเศษ
              </Text>
            </Section>

            {/* CTA Button */}
            <Section style={styles.buttonContainer}>
              <Link href={appUrl} style={styles.button}>
                เริ่มต้นค้นหาวิลล่า
              </Link>
            </Section>

            <Text style={styles.helpText}>
              หากคุณมีคำถามหรือต้องการความช่วยเหลือ กรุณาติดต่อเราได้ตลอดเวลา
            </Text>
          </Section>

          <Hr style={styles.divider} />

          {/* Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerText}>ติดตามเราได้ที่</Text>
            <Row>
              <Column align="center">
                <Link href="#" style={styles.footerLink}>
                  Facebook
                </Link>
                <Text style={styles.footerSeparator}> | </Text>
                <Link href="#" style={styles.footerLink}>
                  Instagram
                </Link>
                <Text style={styles.footerSeparator}> | </Text>
                <Link href="#" style={styles.footerLink}>
                  Line
                </Link>
              </Column>
            </Row>
            <Text style={styles.copyright}>
              © 2025 Pool Villas. All rights reserved.
            </Text>
            <Text style={styles.footerNote}>
              คุณได้รับอีเมลนี้เนื่องจากคุณได้ลงทะเบียนบัญชีกับ Pool Villas
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    margin: 0,
    padding: 0,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f7fa",
  },
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 30px",
    textAlign: "center",
  },
  headerTitle: {
    margin: 0,
    color: "#ffffff",
    fontSize: "32px",
    fontWeight: 700,
  },
  headerSubtitle: {
    margin: "10px 0 0",
    color: "#f0f0f0",
    fontSize: "16px",
  },
  content: {
    padding: "40px 30px",
  },
  title: {
    margin: "0 0 20px",
    color: "#333333",
    fontSize: "24px",
    fontWeight: 600,
  },
  text: {
    margin: "0 0 16px",
    color: "#555555",
    fontSize: "16px",
    lineHeight: "1.6",
  },
  featuresBox: {
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    padding: "24px",
    margin: "24px 0",
  },
  featuresTitle: {
    margin: "0 0 16px",
    color: "#333333",
    fontSize: "18px",
    fontWeight: 600,
  },
  featureItem: {
    padding: "8px 0",
    margin: 0,
    color: "#555555",
    fontSize: "15px",
  },
  buttonContainer: {
    margin: "32px 0",
    textAlign: "center",
  },
  button: {
    display: "inline-block",
    padding: "16px 48px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
  },
  helpText: {
    margin: "24px 0 0",
    color: "#888888",
    fontSize: "14px",
    lineHeight: "1.6",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #e0e0e0",
    margin: "0 30px",
  },
  footer: {
    padding: "30px",
    textAlign: "center",
    backgroundColor: "#f8f9fa",
  },
  footerText: {
    margin: "0 0 12px",
    color: "#666666",
    fontSize: "14px",
  },
  footerLink: {
    color: "#667eea",
    textDecoration: "none",
    fontSize: "14px",
  },
  footerSeparator: {
    display: "inline",
    color: "#cccccc",
    margin: "0 8px",
  },
  copyright: {
    margin: "16px 0 0",
    color: "#999999",
    fontSize: "12px",
  },
  footerNote: {
    margin: "8px 0 0",
    color: "#999999",
    fontSize: "12px",
  },
};
