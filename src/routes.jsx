import PrivateRoute from "./components/PrivateRoute";
import Home from "./Pages/home/Home";
import About from "./Pages/about/About";
import Article from "./Pages/article/Article";
import Course from "./Pages/course/Course";
import Login from "./Pages/login/Login";
import Panel from "./Pages/panel/Panel";
import Setting from "./Pages/Setting";

const routes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/article/*",
    element: <Article />,
    children: [
      { path: "php", element: <h2>php Article</h2> },
      { path: "js", element: <h2>JavaScript Article</h2> },
      { path: "react", element: <h2>React Article</h2> },
    ],
  },
  {
    path: "/panel",
    element: (
      <PrivateRoute>
        <Panel />
      </PrivateRoute>
    ),
  },
  {
    path: "/setting",
    element: (
      <PrivateRoute>
        <Setting />
      </PrivateRoute>
    ),
  },
  { path: "/login", element: <Login /> },
  { path: "/course/:courseId", element: <Course /> },
];

export default routes;
