import { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Cursor from './components/Cursor';
import Missing from './pages/Missing';

const Loader = lazy(() => import('./components/Loader'));
const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/CaseStudy').then(m => ({ default: m.CaseStudy })));
const Contact = lazy(() => import('./pages/Contact'));
const editorial = (name) => lazy(() => import('./pages/Editorial').then(m => ({ default: m[name] })));
const About = lazy(() => import('./pages/About'));
const Brief = editorial('Brief');
const Method = editorial('Method');
const Services = lazy(() => import('./pages/Services'));
const Notes = editorial('Notes');
const Note = editorial('Note');

export default function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Loader />
      </Suspense>
      <Cursor />
      <Routes>
        <Route element={<Layout />}>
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
    </>
  );
}
