import { useState } from 'react';
import { site } from '../data/site';
const types = [
  'Website',
  'Web application',
  'Brand identity',
  '3D or motion',
  'Online store',
  'Something else',
];
const budgets = [
  'Not sure yet',
  'Under GBP 5k',
  'GBP 5k to 15k',
  'GBP 15k to 40k',
  'GBP 40k+',
];
export default function Contact() {
  const [draft, setDraft] = useState('');
  const a = site.address;
  function prepare(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      data.get('message'),
      '',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Project: ' + data.get('type'),
      'Budget: ' + data.get('budget'),
    ].join('\n');
    setDraft(
      'mailto:' +
        site.email +
        '?subject=' +
        encodeURIComponent('Project enquiry from ' + data.get('name')) +
        '&body=' +
        encodeURIComponent(body),
    );
  }
  return (
    <section className="page content">
      <h1 className="display">Let’s talk.</h1>
      <div className="contact-layout">
        <aside>
          <h2>Tell us what you have in mind.</h2>
          <p>This form prepares a draft on your device. The site does not send it.</p>
          <a className="text-link" href={'mailto:' + site.email}>
            {site.email}
          </a>
          <address>
            {site.businessName}
            <br />
            {a.street}
            <br />
            {a.city}, {a.region} {a.postalCode}
            <br />
            {a.country}
          </address>
        </aside>
        <form method="post" onSubmit={prepare} onChange={() => setDraft('')}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength="150" />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength="250"
            />
          </label>
          <label>
            Project type
            <select name="type">
              {types.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Estimated budget
            <select name="budget">
              {budgets.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            About the project
            <textarea name="message" rows="4" required maxLength="2500" />
          </label>
          <div className="wide form-actions">
            <button className="action" type="submit">
              Prepare email
            </button>
            {draft && (
              <div className="draft-ready" role="status">
                Your draft is ready.{' '}
                <a className="text-link" href={draft}>
                  Open in your email app
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
