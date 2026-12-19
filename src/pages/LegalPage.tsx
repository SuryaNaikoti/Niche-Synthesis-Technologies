import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    document.title = isPrivacy
      ? 'Privacy Policy — NicheSynthesis®'
      : 'Terms & Conditions — NicheSynthesis®';
  }, [isPrivacy]);

  return (
    <main className="min-h-[80vh] bg-[#08090B] pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#969CA8] hover:text-[#F5F6F8] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-8 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F6F8]">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        <div className="mt-10 space-y-6 text-sm leading-[1.8] text-[#969CA8] sm:text-base">
          {isPrivacy ? (
            <>
              <p>
                NicheSynthesis® respects the privacy of visitors and business partners. Information
                submitted through our enquiry form—such as your name, business name, email
                address, phone number, and project requirements—is used solely to respond to your
                consultation request.
              </p>
              <p>
                NicheSynthesis® does not store your enquiry details in a website database. When you
                submit the enquiry form, your message is formatted directly in your browser and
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
                belong to NicheSynthesis® unless otherwise noted. Client project names and
                external websites showcased remain the property of their respective owners.
              </p>
              <p>
                Submitting a project enquiry through this website initiates a business conversation
                and does not create a binding service agreement until a formal proposal and scope
                are agreed upon in writing.
              </p>
              <p>
                Embedded live website previews are provided strictly as a convenience where the
                destination website permits framing. NicheSynthesis® is not responsible for the
                availability or third-party security headers of external domains.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
