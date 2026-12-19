import { AnimatedLetter } from './AnimatedLetter';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

const ABOUT_SEGMENTS = [
  { text: 'We are NicheSynthesis,', className: '' },
  { text: 'a digital solutions agency.', className: 'italic-text' },
];

const ABOUT_BODY =
  'We bring together website development, application engineering, digital marketing and business automation to help businesses build, connect and grow. We embrace evolving technologies, including artificial intelligence, wherever they provide meaningful business value.';

export function PrismaAbout() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-card">
          <div>
            <span className="about-tag">ABOUT NICHE SYNTHESIS</span>
          </div>

          <WordsPullUpMultiStyle segments={ABOUT_SEGMENTS} className="about-heading" />

          <AnimatedLetter text={ABOUT_BODY} className="about-body" />
        </div>
      </div>
    </section>
  );
}
