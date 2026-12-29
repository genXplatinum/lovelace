import { Link } from 'react-router-dom';

export default function Missing() {
  return (
    <section className="studio-detail content">
      <h1 className="display">Page not found.</h1>
      <Link to="/work/" className="btn">Explore the work</Link>
    </section>
  );
}
