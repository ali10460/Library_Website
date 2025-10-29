import { Container, Row, Col } from "react-bootstrap";
import MyNavbar from "../../components/navbar/Navbar";
import HeroImg from "../../assets/images/heroImg.svg";
import Img from "../../assets/images/library2.svg";
import CourseItem from "../../components/course/CourseItem";
import { courseData } from "../../data";

import { useState } from "react";
import Footer from "../../components/footer/Footer";

function Home() {
  const [courses, setCourses] = useState(courseData);
  return (
    <>
      <MyNavbar />
      <Container>
        <Row className="align-items-center ">
          <Col lg={6}>
            <h2>گالری ما</h2>
            <p style={{ textAlign: "justify" }} className="px-3">
              اگر شما یک طراح هستین و یا با طراحی های گرافیکی سروکار دارید به
              متن های برخورده اید که با نام لورم ایپسوم شناخته می‌شوند. لورم
              ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) متنی ساختگی و بدون
              معنی است که برای امتحان فونت و یا پر کردن فضا در یک طراحی گرافیکی
              و یا صنعت چاپ استفاده میشود. طراحان وب و گرافیک از این متن برای
              پرکردن صفحه و ارائه شکل کلی طرح استفاده می‌کنند. طراحان سایت هنگام
              طراحی قالب سایت معمولا با این موضوع رو برو هستند که محتوای اصلی
              صفحات آماده نیست. طراحان معمولا از لورم ایپسوم استفاده میکنند تا
              فقط به مشتری یا کار فرما نشان دهند که قالب طراحی شده بعد از اینکه
              متن در آن قرار میگرد چگونه خواهد بود و فونت ها و اندازه ها چگونه
              در نظر گرفته شده است. نکته بعدی در مورد متن ساختگی لورم ایپسوم این
              است
            </p>
          </Col>
          <Col lg={6} className="py-4">
            <img src={HeroImg} alt="Img" className="img-fluid" />
          </Col>
        </Row>
        <Row className="my-5">
          <h2 className="py-4">دوره های آموزشی</h2>
          {courses.map((course) => (
            <Col key={course.id} className="py-3" md={6} lg={4} xl={3}>
              <CourseItem {...course} />
            </Col>
          ))}
        </Row>
      </Container>
      <Footer />
    </>
  );
}

export default Home;
