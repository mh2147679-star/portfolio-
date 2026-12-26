import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import AdminApp from './admin/AdminApp';
import Navbar   from './components/Navbar';
import Footer   from './components/Footer';
import Hero     from './sections/Hero';
import About    from './sections/About';
import Projects from './sections/Projects';
import Contact  from './sections/Contact';

function Portfolio() {
  return (
    <div className="bg-[#080810] text-white min-h-screen relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin routes */}
          <Route path="/admin/*" element={<AdminApp />} />
          {/* Portfolio */}
          <Route path="/*" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
