import { Container, Col, Row } from "react-bootstrap";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer>
        <Container>
          <Row>
            <Col>
              <h2>کتابخانه الفبای پارسی بهترین مکان برای رسیدن به آرزو ها</h2>
              <p>
                نکست وان کد با هدف تولید آموزش هایی ایجاد شده ، که حس شیرینِ
                یادگیری لذت بخش برنامه نویسی و طراحی وب رو تجربه کنید.
              </p>
            </Col>
            <Col style={{ textAlign: "left" }}>
              <img
                src="https://cdn.zarinpal.com/badges/trustLogo/1.png"
                alt=""
              />
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
}

export default Footer;
