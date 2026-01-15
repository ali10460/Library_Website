import { Link, useParams } from "react-router-dom";
import MyNavbar from "../../components/navbar/Navbar";
import { courseData } from "../../data";
import { Container, Row, Col } from "react-bootstrap";
import "./Course.css";

function Course() {
  const courseId = useParams().courseId;
  const courseinfo = courseData.find((course) => course.id == courseId);
  console.log(courseinfo);
  return (
    <>
      <MyNavbar />
      <Container>
        <Row className="my-5" style={{ alignItems: "center" }}>
          <Col>
            <img src={courseinfo.img} />
          </Col>
          <Col className="py-3">
            <h2 style={{ fontFamily: "Lalezar" }}>{courseinfo.title}</h2>
            <p>مدرس: {courseinfo.teacher} </p>
            <p>
              <b>{courseinfo.text}</b>
            </p>
            <p style={{ textAlign: "justify" }}>
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
              استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
              نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
              کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان
              جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای
              طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان
              فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری
              موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد
              نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل
              دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
            </p>
            <Link to="/" className="btn btn-primary">
              بازگشت به صفحه اصلی
            </Link>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Course;
