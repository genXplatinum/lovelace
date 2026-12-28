import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site';
import Arrow from '../components/Icon';
import BusinessAddress from '../components/BusinessAddress';
import './Contact.css';

const projectTypes = ['Website', 'Visual identity', '3D & motion', 'Online shop', 'Web application', 'Something else'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' });
  const [status, setStatus] = useState('');
  const field = key => ({
    id: key, name: key, value: form[key],
    onChange: e => {
      setStatus('');
      setForm({ ...form, [key]: e.target.value });
    },
  });
  const draft = [
    'Hello Lovelace,', '', form.message.trim(), '',
    form.type && 'Project: ' + form.type,
    form.budget.trim() && 'Budget: ' + form.budget.trim(),
    form.name.trim(), form.email,
  ].filter((line, i) => line || i === 1 || i === 3).join('\n');

  const prepare = async event => {
    event.preventDefault();
    if (event.nativeEvent.submitter?.value === 'copy') {
      try {
        await navigator.clipboard.writeText(draft);
        setStatus('copied');
      } catch {
        setStatus('manual');
      }
      return;
    }
    const subject = encodeURIComponent('Project enquiry from ' + form.name.trim());
    setStatus('draft');
    window.location.href = 'mailto:' + site.email + '?subject=' + subject + '&body=' + encodeURIComponent(draft);
  };

  return (
    <div className="container contact">
      <h1>Start a project</h1>
      <div className="contact__grid">
        <div className="contact__intro">
          <p className="lead">What would you like to make?</p>
          <p>A few lines are enough. Send a link to your current site or tell us where you’re stuck. You can write in English, Hindi or Punjabi.</p>
          <a className="contact__email" href={'mailto:' + site.email}>{site.email} <Arrow /></a>
          <p className="small">We usually reply within two working days.</p>
          <BusinessAddress id="business-address" />
          <Link to="/the-brief" className="link">Help with your brief <Arrow direction="right" /></Link>
        </div>
        <form className="enquiry" onSubmit={prepare}>
          <label htmlFor="name">Your name
            <input {...field('name')} autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label htmlFor="email">Email address
            <input {...field('email')} type="email" autoComplete="email" required maxLength={240} />
          </label>
          <label htmlFor="type">Project
            <select {...field('type')}>
              <option value="">Still deciding</option>
              {projectTypes.map(type => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label htmlFor="budget">Budget (optional)
            <input {...field('budget')} placeholder="Amount and currency" maxLength={90} />
          </label>
          <label htmlFor="message">A little about the project
            <textarea {...field('message')} rows="5" required maxLength={2500}
              onInput={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please add a few words about the project.')} />
          </label>
          <div className="enquiry__actions">
            <button type="submit" value="email" className="btn">Open email draft <Arrow /></button>
            <button type="submit" value="copy" className="link">Copy enquiry</button>
          </div>
          <div className="enquiry__status small" role="status">
            {!status && 'You’ll review and send the message in your email app.'}
            {status === 'draft' && 'Send the draft in your email app. If it didn’t open, copy your enquiry and email it to ' + site.email + '.'}
            {status === 'copied' && 'Copied. Paste the enquiry into an email to ' + site.email + '.'}
            {status === 'manual' && <>
              Select and copy the text below, then email it to {site.email}.
              <textarea readOnly aria-label="Your enquiry" rows="6" value={draft} onFocus={e => e.target.select()} />
            </>}
          </div>
        </form>
      </div>
    </div>
  );
}
