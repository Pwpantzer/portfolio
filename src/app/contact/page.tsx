import Section from '@/components/Section';
import { site } from '@/data/site';

export default function ContactPage() {
  return (
    <Section title="Contact">
      <div className="space-y-3">
        <p>
          Email: <a className="link" href={`mailto:${site.social.email}`}>{site.social.email}</a>
        </p>
        <p>
          GitHub: <a className="link" href={site.social.github} target="_blank">{site.social.github}</a>
        </p>
        <p>
          LinkedIn: <a className="link" href={site.social.linkedin} target="_blank">{site.social.linkedin}</a>
        </p>
      </div>
    </Section>
  );
}
