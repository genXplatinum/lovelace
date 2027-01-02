import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { commissions, enquiryContext } from '../data/enquiry';
import { site } from '../data/site';
import Arrow from '../components/Icon';
import BusinessAddress from '../components/BusinessAddress';
import Stamp from '../components/Stamp';
import './Contact.css';

const choices = Object.values(commissions);
const projectTypes = [...choices.map(item => item.type), 'Something else'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' });
  const [status, setStatus] = useState('');
  const [enabled, setEnabled] = useState(false);
  const pending = useRef(false);
  const busy = status === 'sending';
  const { search } = useLocation();
  const context = enquiryContext(search);
  const selection = context?.type === form.type ? context : choices.find(option => option.type === form.type);
  useEffect(() => {
    const type = enquiryContext(search)?.type || '';
    setForm(old => old.type === type ? old : { ...old, type });
    setEnabled(true);
  }, [search]);
  const field = key => ({
    id: key, name: key, value: form[key], disabled: busy,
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
    if (!enabled || pending.current) return;
    if (event.nativeEvent.submitter?.value === 'copy') {
      try {
        await navigator.clipboard.writeText(draft);
        setStatus('copied');
      } catch {
        setStatus('manual');
      }
      return;
    }
    const host = ['127.0.0.1','localhost'].includes(location.hostname) ? '' : 'https://lovelace-studio-admin.netlify.app';
    const website = event.currentTarget.elements.website.value;
    pending.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const result = await fetch(host + '/api/enquiries', {
        method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer',
        redirect:'error', signal:controller.signal, body:JSON.stringify({ ...form, website }),
      });
      if (result.status === 201) {
        setForm({name:'',email:'',type:'',budget:'',message:''});
        setStatus('received');
      } else setStatus(result.status === 429 ? 'limited' : result.status === 400 ? 'invalid' : 'failed');
    } catch {
      setStatus('failed');
    } finally {
      pending.current = false;
      clearTimeout(timeout);
    }
  };

  return (
    <div className="container contact">
      <div className="contact__grid">
        <div className="letterhead">
          <Stamp />
          <h1>Start a project</h1>
          <p>English, Hindi or Punjabi. We usually reply within two working days.</p>
        </div>
        {status === 'received' ? (
          <div className="enquiry-receipt" role="status">
            <h2>Thank you.</h2>
            <p>Your enquiry is with the studio. We usually reply by email within two working days.</p>
            <button type="button" className="link" onClick={() => {
              setForm(old => ({ ...old, type: context?.type || '' }));
              setStatus('');
            }}>Send another enquiry <Arrow direction="right" /></button>
          </div>
        ) : <form className="enquiry" method="post" onSubmit={prepare} aria-busy={busy}>
          <div className="enquiry-blank" aria-hidden="true">
            <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label htmlFor="name">Your name
            <input {...field('name')} autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label htmlFor="email">Email address
            <input {...field('email')} type="email" autoComplete="email" required pattern=".+@.+\..+" maxLength={240} />
          </label>
          <div className="enquiry__message">
            <label htmlFor="message" aria-live="polite">{selection?.prompt || 'What would you like to change or make?'}</label>
            <textarea {...field('message')} aria-describedby="message-hint" rows="4" required maxLength={2500}
              onInput={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please add a few words about the project.')} />
            <details className="enquiry__example">
              <summary id="message-hint">See an example enquiry</summary>
              <p>“{selection?.example || 'We have a showroom in Chandigarh. People often ask whether a sofa will fit through their door. Could the website help them check before they visit?'}”</p>
            </details>
          </div>
          <details className="enquiry__options">
            <summary>
              {form.type && <span>{form.type}</span>}
              {form.type || form.budget ? 'Edit project or budget' : 'Add a project type or budget (optional)'}
            </summary>
            <div>
              <label htmlFor="type">Project (optional)
                <select {...field('type')}>
                  <option value="">Still deciding</option>
                  {projectTypes.map(type => <option key={type}>{type}</option>)}
                </select>
              </label>
              <label htmlFor="budget">Budget (optional)
                <input {...field('budget')} list="budget-suggestions" placeholder="Amount or range, with currency" maxLength={90} />
                <datalist id="budget-suggestions">
                  {['Below INR 50,000', 'INR 50,000 to 1 lakh', 'INR 1 to 3 lakh', 'INR 3 lakh or more', 'Still deciding'].map(budget => <option key={budget} value={budget} />)}
                </datalist>
              </label>
            </div>
          </details>
          <p className="small">We use your details to reply to you. <Link className="link" to="/privacy/" reloadDocument>Privacy notice</Link></p>
          <noscript><p>JavaScript is needed to send this form. You can still <a className="link" href={'mailto:' + site.email}>email the studio directly</a>.</p></noscript>
          <div className="enquiry__actions">
            <button type="submit" value="send" className="btn" disabled={!enabled || busy}>{busy ? 'Sending…' : 'Send enquiry'} <Arrow direction="right" /></button>
            <button type="submit" value="copy" className="link" disabled={!enabled || busy}>Copy enquiry</button>
          </div>
          <div className="enquiry__status small" role="status">
            {!status && 'You can copy your message before sending it.'}
            {status === 'sending' && 'Sending your enquiry to the studio…'}
            {status === 'failed' && 'We couldn’t confirm delivery. Your text is still here. Try again or email ' + site.email + '.'}
            {status === 'limited' && 'Please wait a minute before sending another enquiry.'}
            {status === 'invalid' && 'Please check your name, email address and project details.'}
            {status === 'copied' && 'Copied. Choose Send enquiry to submit it to the studio.'}
            {status === 'manual' && <>
              Select and copy the text below, then email it to {site.email}.
              <textarea readOnly aria-label="Your enquiry" rows="6" value={draft} onFocus={e => e.target.select()} />
            </>}
          </div>
        </form>}
        <div className="contact__details">
          <div className="contact__address">
            <a className="contact__email" href={'mailto:' + site.email}>{site.email} <Arrow /></a>
            <BusinessAddress id="business-address" />
          </div>
          <details className="contact__reply">
            <summary>What happens after I write?</summary>
            <p>We’ll ask about anything we need to see, such as an existing site or a product list. Once we agree on the work, we’ll send you a fee and a timetable to review.</p>
            <Link to="/the-brief/" reloadDocument className="link">Help with your brief <Arrow direction="right" /></Link>
          </details>
        </div>
      </div>
    </div>
  );
}
