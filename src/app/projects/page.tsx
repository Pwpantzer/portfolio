// src/app/projects/page.tsx

import Section from '@/components/Section';
import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <Section
      title="Projects & Experience"
      subtitle="A mix of things I’ve built and places I’ve contributed"
    >
      <div className="space-y-12 text-gray-700">

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            AI/ML Code Reliability Research (2025–Present)
          </h3>
          <p className="mt-2">
            I’m part of an ongoing research effort at William & Mary focused on making AI-generated code more dependable. I’ve built a Python-based static-analysis pipeline that parses model-generated code into ASTs, checks it against a domain-specific knowledge base (NumPy, Pandas, Matplotlib, JSON, Requests, etc.), flags hallucinations, and automatically repairs them. I also contributed to writing and refining the research paper detailing our methods and results, which we recently submitted to the FORGE 2025 conference.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Course Registration Automation — Chrome Extension
          </h3>
          <p className="mt-2">
            At CNU, I pitched the idea for an automated course-registration tool to the ACM chapter, got it voted on and approved, and then implemented the system. The Chrome extension handled DOM scraping, form filling, and rapid submission during peak enrollment windows, making the registration process effectively instant. It ended up being used by more than 50 students during high-demand periods and became one of the more impactful tools developed under the ACM community while I was there.
          </p>
          <p className="mt-2">
            <Link href="https://github.com/Pwpantzer/cnu-auto-registration" className="link" target="_blank">
              View the code →
            </Link>
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Real-Time Transit Tracker (Work in Progress)
          </h3>
          <p className="mt-2">
            I recently started this project because I wanted to take what I know about React and channel it into something useful for people on campus. I’m building a full-stack system that displays real-time bus and shuttle locations, backed by a PostgreSQL + Node.js pipeline that ingests and stores GPS data. The React front-end visualizes live positions, route paths, and estimated arrival times, giving students a clear view of where their bus actually is instead of relying on static schedules.
          </p>
          <p className="mt-2 text-gray-500">Code coming soon</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            3D Ray Tracer
          </h3>
          <p className="mt-2">
            A C++ ray tracer built with an object-oriented design, supporting textured planes, shadows, lighting models, and modular geometry components. It was a deep dive into low-level graphics and memory management, and I focused on keeping the code extensible and easy to modify for future features.
          </p>
          <p className="mt-2">
            <Link href="https://github.com/Pwpantzer/ray_tracer" className="link" target="_blank">
              View the code →
            </Link>
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            STEM Camp Lead — STEAM Kidz Lab (May 2025 – Aug. 2025)
          </h3>
          <p className="mt-2">
            As a camp lead, I taught foundational programming, computer science concepts, and basic AI principles to younger students through hands-on activities. I helped design project-based lessons, worked closely with instructional staff, and created a supportive environment where students could explore new technologies. This experience was a great way to strengthen my ability to explain technical concepts clearly to a non-technical audience.
          </p>
        </div>

      </div>
    </Section>
  );
}
