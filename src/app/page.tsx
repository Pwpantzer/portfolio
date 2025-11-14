// src/app/page.tsx

import Section from '@/components/Section';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/data/site';

export default function HomePage() {
  return (
    <>
      <section className="container py-14">
        <div className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{site.name}</h1>
            <p className="mt-3 text-lg text-gray-700">{site.title}</p>
            <p className="mt-4 max-w-prose text-gray-600">{site.description}</p>
            <div className="mt-6 flex gap-3">
              <Link className="btn-primary" href="/projects">
                View Projects & Experience
              </Link>
            </div>
          </div>
          <div className="justify-self-center">
            <Image
              src="/avatar.jpeg"
              alt="Portrait of Paul Pantzer"
              width={240}
              height={240}
              className="rounded-2xl border border-gray-200 shadow-sm"
            />
          </div>
        </div>
      </section>
    </>
  );
}
