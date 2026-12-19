import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { WordsPullUp } from './WordsPullUp';

const FEATURE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4';

const FEATURE_CARDS = [
  {
    number: '(02)',
    title: 'Digital Marketing.',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    imageAlt: 'Digital Marketing',
    items: [
      'Search Engine Optimization & organic growth',
      'Google Ads & Meta Ads management',
      'Social media marketing & creatives',
      'Qualified lead generation campaigns',
    ],
    href: '/services/digital-marketing',
  },
  {
    number: '(03)',
    title: 'Automation & Integration.',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    imageAlt: 'Automation & Integration',
    items: [
      'WhatsApp & email enquiry automation',
      'Business workflow & lead routing',
      'CRM & third-party API integrations',
    ],
    href: '/services/automation-integration',
  },
  {
    number: '(04)',
    title: 'AI-Powered Solutions.',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    imageAlt: 'AI-Powered Solutions',
    items: [
      'AI chatbots & WhatsApp agents',
      'Intelligent customer support flows',
      'Practical AI-assisted business workflows',
    ],
    href: '/services/ai-powered-solutions',
  },
];

export function PrismaFeatures() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<number>(0);

  useEffect(() => {
    const check = () => {
      const grid = gridRef.current;
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100 && visibleCards === 0) {
        [1, 2, 3, 4].forEach((count, idx) => {
          window.setTimeout(() => {
            setVisibleCards((prev) => Math.max(prev, count));
          }, idx * 150);
        });
      }
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [visibleCards]);

  return (
    <section id="services" className="features">
      <div className="features-noise bg-noise" />
      <div className="features-inner">
        <div className="features-header">
          <h2 className="features-title">
            <WordsPullUp text="Digital solutions for ambitious businesses." />
          </h2>
          <p className="features-subtitle">
            <WordsPullUp text="Designed to build, connect and grow." />
          </p>
        </div>

        <div ref={gridRef} className="features-grid">
          {/* Card 1 — Video (01 Web & Application Development) */}
          <div className={`feature-card feature-card-video${visibleCards >= 1 ? ' visible' : ''}`}>
            <video autoPlay loop muted playsInline>
              <source src={FEATURE_VIDEO_URL} type="video/mp4" />
            </video>
            <div className="card-title-overlay">
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  color: 'rgba(222, 219, 200, 0.72)',
                  marginBottom: '6px',
                }}
              >
                (01)
              </span>
              <h3 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--primary)' }}>
                Web &amp; Application Development.
              </h3>
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(222, 219, 200, 0.78)',
                  marginTop: '6px',
                }}
              >
                Digital experiences, built with purpose.
              </p>
            </div>
          </div>

          {/* Cards 2, 3, 4 */}
          {FEATURE_CARDS.map((card, idx) => (
            <div
              key={card.title}
              className={`feature-card feature-card-content${
                visibleCards >= idx + 2 ? ' visible' : ''
              }`}
            >
              <img className="card-icon" src={card.image} alt={card.imageAlt} />
              <div className="card-header">
                <h3>{card.title}</h3>
                <span>{card.number}</span>
              </div>
              <div className="card-body">
                <div className="card-list">
                  {card.items.map((item) => (
                    <div key={item} className="card-list-item">
                      <Check />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
                <Link to={card.href} className="card-link">
                  Explore Services
                  <ArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
