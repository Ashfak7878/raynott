import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollManager from './components/ScrollManager.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import AcademicsPage from './pages/AcademicsPage.jsx';
import AdmissionsPage from './pages/AdmissionsPage.jsx';
import InfrastructurePage from './pages/InfrastructurePage.jsx';
import FacilitiesPage from './pages/FacilitiesPage.jsx';
import StudentLifePage from './pages/StudentLifePage.jsx';
import ActivitiesPage from './pages/ActivitiesPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import NewsPage from './pages/NewsPage.jsx';
import ParentCornerPage from './pages/ParentCornerPage.jsx';
import StudentCornerPage from './pages/StudentCornerPage.jsx';
import CareersPage from './pages/CareersPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        {/* Main website routes share Header & Footer via MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/student-life" element={<StudentLifePage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/parent-corner" element={<ParentCornerPage />} />
          <Route path="/student-corner" element={<StudentCornerPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Dedicated portal login screens (never shown automatically) */}
        <Route path="/login/parent" element={<LoginPage role="parent" />} />
        <Route path="/login/student" element={<LoginPage role="student" />} />
        <Route path="/login/staff" element={<LoginPage role="staff" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
