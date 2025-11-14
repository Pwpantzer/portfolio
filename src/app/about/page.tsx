// src/app/about/page.tsx

import Section from '@/components/Section';

export default function AboutPage() {
  return (
    <Section title="Education">
      <div className="space-y-12 text-gray-700">

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            William &amp; Mary — B.S. in Computer Science (2024–2026)
          </h3>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Christopher Newport University — Major in Computer Science (2022–2023, transferred)
          </h3>
        </div>

      </div>
    </Section>
  );
}
