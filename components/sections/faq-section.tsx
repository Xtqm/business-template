import type { SectionProps } from '@/types/sections';

export function FaqSection({ faqItems = [] }: SectionProps) {
  if (!faqItems.length) return null;

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">
            Find answers to common questions about our services.
          </p>
        </div>

        <div className="space-y-6">
          {faqItems.map((faq) => (
            <details key={faq.id} className="group border border-border rounded-lg bg-card text-card-foreground [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 font-semibold">
                <h3 className="text-lg">{faq.question}</h3>
                <span className="relative size-5 shrink-0">
                  <svg
                    className="absolute inset-0 size-5 opacity-100 group-open:opacity-0"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  <svg
                    className="absolute inset-0 size-5 opacity-0 group-open:opacity-100"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-muted-foreground">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
