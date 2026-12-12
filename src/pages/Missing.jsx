import { Action } from '../components/StudioShell';

export default function Missing() {
  return (
    <section className="page content short-page">
      <h1 className="display">Page not found.</h1>
      <Action to="/work">Explore the work</Action>
    </section>
  );
}
