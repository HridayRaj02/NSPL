import { BrowserRouter, Route, Routes } from "react-router-dom";

// layouts
import WebsiteLayout from "./layouts/WebsiteLayout";

// pages
import HeroPage from "./pages/HeroPage";
import UniversityCourses from "./pages/UniversityCourses";
import TrainingCourses from "./pages/TrainingCourses";
import JobOrientedCourses from "./pages/JobOrientedCourses";
import Placement from "./pages/Placement";
import ContactUs from "./pages/ContactUs";
import OpenBoard from "./pages/OpenBoard";
import DistanceCourses from "./pages/DistanceCourses";
import OnlineCourses from "./pages/OnlineCourses";
import RegularCourses from "./pages/RegularCourses";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WebsiteLayout />}>
            <Route
              path="/"
              element={<HeroPage />}
            />
            <Route
              path="/universitycourses"
              element={<UniversityCourses/>}
            />
            <Route path="/training-course" element={<TrainingCourses />} />
            <Route path="/job-oriented-course" element={<JobOrientedCourses />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/universitycourses/open-board" element={<OpenBoard />} />
            <Route path="/universitycourses/distance-courses" element={<DistanceCourses />} />
            <Route path="/universitycourses/online-courses" element={<OnlineCourses />} />
            <Route path="/universitycourses/regular-courses" element={<RegularCourses />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App







