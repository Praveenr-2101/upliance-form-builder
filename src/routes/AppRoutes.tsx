
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreateForm from '../pages/CreateForm';
import PreviewForm from '../pages/PreviewForm';
import MyForms from '../pages/MyForms';
import Home from '../pages/Home';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';



const AppRoutes = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<CreateForm />} />
      <Route path="/preview/:formId?" element={<PreviewForm />} />
      <Route path="/myforms" element={<MyForms />} />
    </Routes>
    <Footer/>
  </Router>
);

export default AppRoutes;
