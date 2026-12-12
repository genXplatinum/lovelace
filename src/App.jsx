import { lazy } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Shell from './components/StudioShell';
import Home from './pages/Home';
import Missing from './pages/Missing';

const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/Work').then(m => ({ default: m.CaseStudy })));
const Contact = lazy(() => import('./pages/Contact'));
const editorial = (name) => lazy(() => import('./pages/Editorial').then(m => ({ default: m[name] })));
const About = editorial('About');
const Brief = editorial('Brief');
const Method = editorial('Method');
const Services = editorial('Services');
const Notes = editorial('Notes');
const Note = editorial('Note');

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
