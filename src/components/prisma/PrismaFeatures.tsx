import { WordsPullUp } from './WordsPullUp';
import { ServiceVideoCard } from './ServiceVideoCard';

const SERVICES = [
  {
    number: '01',
    title: 'Web & Application Development',
    description: 'Digital experiences, built with purpose.',
    to: '/services/web-application-development',
    videoSrc: '/videos/services/web-development.mp4',
    posterSrc: '/videos/services/web-development-poster.webp',
    mediaAlt: 'Web and application development',
  },
  {
    number: '02',
    title: 'Digital Marketing',
    description: 'Visibility, engagement and growth.',
    to: '/services/digital-marketing',
    videoSrc: '/videos/services/digital-marketing.mp4',
    posterSrc: '/videos/services/digital-marketing-poster.webp',
    mediaAlt: 'Digital marketing',
  },
  {
    number: '03',
    title: 'Automation & Integration',
    description: 'Connected systems that work together.',
    to: '/services/automation-integration',
    videoSrc: '/videos/services/automation.mp4',
    posterSrc: '/videos/services/automation-poster.webp',
    mediaAlt: 'Automation and integration',
  },
  {
    number: '04',
    title: 'AI-Powered Solutions',
    description: 'Intelligent tools for real business impact.',
    to: '/services/ai-powered-solutions',
    videoSrc: '/videos/services/ai-solutions.mp4',
    posterSrc: '/videos/services/ai-solutions-poster.webp',
    mediaAlt: 'AI-powered solutions',
  },
];

export function PrismaFeatures() {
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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <ServiceVideoCard
              key={service.number}
              index={idx}
              number={service.number}
              title={service.title}
              description={service.description}
              to={service.to}
              videoSrc={service.videoSrc}
              posterSrc={service.posterSrc}
              mediaAlt={service.mediaAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
