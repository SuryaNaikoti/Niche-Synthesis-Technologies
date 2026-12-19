import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { applyPageSeo } from '../lib/seo';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    applyPageSeo({
      title: isPrivacy
        ? 'Privacy Policy — NicheSynthesis'
        : 'Terms & Conditions — NicheSynthesis',
      description: isPrivacy
        ? 'Privacy policy for NicheSynthesis covering client inquiry handling and external links.'
        : 'Terms and conditions for using the NicheSynthesis website.',
      path: isPrivacy ? '/privacy' : '/terms',
    });
  }, [isPrivacy]);

  return (
    <main className="min-h-[75vh] bg-[#000000] px-6 pt-20 pb-24 text-[#DEDBC8] md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[13px] text-[#9ca3af] transition-colors hover:text-[#DEDBC8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-8 text-[36px] font-normal tracking-[-0.03em] text-[#DEDBC8]">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        <div className="mt-10 space-y-6 text-[15px] leading-[1.8] text-[#9ca3af]">
          {isPrivacy ? (
            <>
              <p>
                NicheSynthesis respects the privacy of visitors and business partners. Information
                submitted through our inquiry form—such as your name, business name, email address,
                phone number, and project requirements—is used solely to respond to your request.
              </p>
              <p>
                NicheSynthesis does not store your inquiry details in a website database. When you
                submit the inquiry form, your message is formatted directly in your browser and
                opened in WhatsApp so you control what is sent.
              </p>
              <p>
                External client websites linked from our Selected Work section operate under their
                own independent privacy policies and terms.
              </p>
            </>
          ) : (
            <>
              <p>
                All website content, visual direction, copy, and branding presented on this site
                belong to NicheSynthesis unless otherwise noted. Client project names and external
                websites showcased remain the property of their respective owners.
              </p>
              <p>
                Submitting a project inquiry through this website initiates a business conversation
                and does not create a binding service agreement until a formal proposal and scope
                are agreed upon in writing.
              </p>
              <p>
                Links to external client deployments open third-party domains directly.
                NicheSynthesis is not responsible for availability or policies on external sites.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
