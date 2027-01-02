import { Link } from 'react-router-dom';
import { businessContact } from '../data/contact';
import Arrow from '../components/Icon';
import './ServiceDetail.css';

export default function Privacy() {
  return <article className="studio-detail content service-detail">
    <div className="page-head"><h1>Privacy notice</h1><p>How Lovelace handles information you share with the studio. Updated 2 January 2027.</p></div>
    <div className="notice-layout">
      <nav aria-label="In this notice">
        <a href="#studio"><span>01</span>Studio contact</a>
        <a href="#enquiries"><span>02</span>Project enquiries</a>
        <a href="#hosting"><span>03</span>Website and hosting</a>
        <a href="#requests"><span>04</span>Access or delete your information</a>
      </nav>
      <div>
      <section id="studio"><h2>Who we are</h2>
        <p>{businessContact.businessName} is a Udyam-registered sole proprietorship based in Mohali, Punjab, India.</p>
        <p>For questions about this notice or your information, email <a className="link" href={'mailto:' + businessContact.email}>{businessContact.email}</a>.</p>
      </section>
      <section id="enquiries"><h2>Your project enquiries</h2>
        <p>If you use our enquiry form, we receive your name, email address, project description and, when supplied, project type and budget. The form also records the time it was received. We use this information to respond to your request and discuss your proposed project. If you email us instead, we receive the information you include in that correspondence.</p>
        <p>Name, email and project description are needed to submit the form. The budget and project type are optional. Please do not include passwords, payment card details or other sensitive information.</p>
      </section>
      <section id="hosting"><h2>Website and hosting</h2>
        <p>The public website is hosted on GitHub Pages and delivered through Cloudflare. Form submissions are sent to a Netlify service and stored in the studio's access-controlled inbox. Email is handled through the studio's email service. These infrastructure providers may process technical request information such as an IP address or browser details to deliver and secure their services.</p>
        <p>We use Cloudflare Web Analytics on public studio pages to measure visits and page performance. It does not use advertising pixels or track people across other websites. The analytics script is not installed on the enquiry form, admin portal or client previews, and it does not receive the contents of enquiries. Links to other websites take you outside this website and those services have their own privacy practices.</p>
      </section>
      <section id="requests"><h2>Access, correction and deletion requests</h2>
        <p>If you would like to know what enquiry information the studio holds about you, correct it, ask for its deletion or withdraw your enquiry, email the contact address above. Please give enough detail for us to identify your enquiry without sending sensitive documents. We may need to confirm your identity or retain information where required by applicable law.</p>
        <p>We keep enquiry information in the studio inbox to respond and manage correspondence. There is no published automatic deletion schedule; you can contact us about retention or deletion at any time.</p>
      </section>
      </div>
    </div>
    <Link className="link" to="/contact/" reloadDocument>Contact the studio <Arrow direction="right" /></Link>
  </article>;
}
