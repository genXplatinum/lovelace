import { Route, Routes, Navigate } from 'react-router-dom';
import Shell from './components/StudioShell';
import Home from './pages/Home';
import Work, { CaseStudy, Missing } from './pages/Work';
import { About, Brief, Method, Services, Notes, Note } from './pages/Editorial';
import Contact from './pages/Contact';
export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="work/:id" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="start-here" element={<Navigate to="/about" replace />} />
        <Route path="the-brief" element={<Brief />} />
        <Route path="method" element={<Method />} />
        <Route path="services" element={<Services />} />
        <Route path="notes" element={<Notes />} />
        <Route path="notes/:id" element={<Note />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}
