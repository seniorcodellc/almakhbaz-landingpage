import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { faqs } from '../data/landingData';

export function FAQ() {
  return (
    <section id="faq" className="section section--faq">
      <SectionTitle title="أسئلة شائعة" />
      <div className="faq">
        {faqs.map((f, i) => (
          <details className="faq__item" key={f.q} open={i === 0}>
            <summary className="faq__summary">
              <span className="t">{f.q}</span>
              <Icon name="chevron.svg" size={20} />
            </summary>
            <p className="faq__answer">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
