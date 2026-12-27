import { SectionTitle } from '../components/SectionTitle';
import { howItWorksGroups } from '../data/landingData';

const digits = ['١', '٢', '٣', '٤'];

export function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="how__inner">
        <SectionTitle light title="إزاي بيشتغل؟" description="أربع خطوات لكل طرف." />
        <div className="how__cols">
          {howItWorksGroups.map((g) => (
            <div className="how__col" key={g.title}>
              <div>
                <p className="how__kicker">{g.kicker}</p>
                <h3 className="how__title t">{g.title}</h3>
              </div>
              <ol className="how__steps">
                {g.steps.map((s, i) => (
                  <li className="step" key={s.title}>
                    <span className="step__num t">{digits[i]}</span>
                    <div className="step__body">
                      <p className="step__title">{s.title}</p>
                      <p className="step__text">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
