'use client';

import { useActionState } from 'react';
import { submitLead } from '@/features/leads/actions';
import { Button } from '@/components/ui/button';

export function ContactForm({ businessId }: { businessId: string }) {
  const [state, formAction, pending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      return await submitLead(formData);
    },
    null
  );

  if (state?.success) {
    return (
      <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-200">
        <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
        <p>Your message has been sent successfully. We&apos;ll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="businessId" value={businessId} />
      <input type="hidden" name="sourceUrl" value={typeof window !== 'undefined' ? window.location.href : '/'} />
      
      {state?.error && (
        <div className="bg-red-50 text-red-800 p-4 rounded text-sm border border-red-200">
          {state.error}
        </div>
      )}
      
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">Name *</label>
        <input 
          type="text" 
          id="name" 
          name="name" 
          required 
          suppressHydrationWarning
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
          placeholder="John Doe"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            suppressHydrationWarning
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            placeholder="john@example.com"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">Phone</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            suppressHydrationWarning
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            placeholder="(555) 123-4567"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="service_needed" className="text-sm font-medium">Service Needed</label>
        <input 
          type="text" 
          id="service_needed" 
          name="service_needed" 
          suppressHydrationWarning
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
          placeholder="e.g. Roof Repair"
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea 
          id="message" 
          name="message" 
          rows={4} 
          suppressHydrationWarning
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
          placeholder="Tell us about your project..."
        ></textarea>
      </div>
      
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
