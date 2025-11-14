import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="container flex h-16 items-center justify-between text-sm text-gray-600">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="hidden sm:inline">Built with Next.js & Tailwind</span>
      </div>
    </footer>
  );
}
