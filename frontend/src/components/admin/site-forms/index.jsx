import FooterForm from './FooterForm';
import HeroForm from './HeroForm';
import AboutForm from './AboutForm';
import ContactForm from './ContactForm';
import TextPageForm from './TextPageForm';

export const FORM_MAP = {
  footer: (c, onChange) => <FooterForm content={c} onChange={onChange} />,
  'home-hero': (c, onChange) => <HeroForm content={c} onChange={onChange} />,
  about: (c, onChange) => <AboutForm content={c} onChange={onChange} />,
  contact: (c, onChange) => <ContactForm content={c} onChange={onChange} />,
  privacy: (c, onChange) => <TextPageForm content={c} onChange={onChange} label="Privacy Policy Text" />,
  terms: (c, onChange) => <TextPageForm content={c} onChange={onChange} label="Terms of Service Text" />,
};
