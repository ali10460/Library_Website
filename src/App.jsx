import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/home/Home";
import About from "./Pages/about/About";
import Article from "./Pages/article/Article";
import Course from "./Pages/course/Course";
import Login from "./Pages/login/Login";
import Panel from "./Pages/panel/Panel";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/article" element={<Article />} />
          <Route path="/panel" element={<Panel />} />
          <Route path="/login" element={<Login />} />
          <Route path="/course/:courseId" element={<Course />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
