// Define a type for the component's props for better code quality
type TestimonialCardProps = {
  quote: string;
  name: string;
  title: string;
};

// A quote icon component for visual flair
const QuoteIcon = () => (
  <svg className="w-10 h-10 text-blue-100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 14">
    <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"/>
  </svg>
);

export default function TestimonialCard({ quote, name, title }: TestimonialCardProps) {
  return (
    // Card container with background, padding, shadow, and rounded corners.
    // The transition and hover effects add a nice interactive touch.
    <figure className="relative flex flex-col bg-white p-6 rounded-lg shadow-md transition hover:shadow-xl hover:-translate-y-1">
      <QuoteIcon />
      <blockquote className="relative mt-4">
        <p className="text-slate-600 italic">
          “{quote}”
        </p>
      </blockquote>
      <figcaption className="mt-4 pt-4 border-t border-slate-200">
        <div className="font-semibold text-slate-900">{name}</div>
        <div className="text-slate-500 text-sm">{title}</div>
      </figcaption>
    </figure>
  );
}