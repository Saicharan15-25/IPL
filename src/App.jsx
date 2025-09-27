import { Route, Router, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home/Index.jsx";
import NotFound from "./Components/NotFounf/Index.jsx";
import TeamMatches from "./Components/TeamMatches/Index.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/matches/:id" element={<TeamMatches />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
