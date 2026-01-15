import { Link, Outlet, Route, Routes } from "react-router-dom";
import MyNavbar from "../../components/navbar/Navbar";
import "./Article.css";
import { Container } from "react-bootstrap";
function Article() {
  return (
    <>
      <div className="articleWrapper">
        <MyNavbar />
        <h1>صفحه مقالات</h1>
        <hr />
        <div className="btn-container">
          <Link to="/article/php" className="linkBtn">
            php Article
          </Link>
          <Link to="/article/js" className="linkBtn">
            js Article
          </Link>
          <Link to="/article/react" className="linkBtn">
            react Article
          </Link>
        </div>
        <hr />
        <Outlet />
      </div>
    </>
  );
}

export default Article;
