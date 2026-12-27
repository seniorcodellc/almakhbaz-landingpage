import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { plans } from '../data/landingData';

export function Pricing() {
  return (
    <section id="pricing" className="section section--pricing">
      <SectionTitle title="الأسعار" description="العامل بيشترك، وصاحب الفرن بيدفع عمولة لما يحب يتواصل." />
      <div className="plans">
        {plans.map((p) => (
          <article className={`card plan ${p.featured ? 'plan--featured' : ''}`} key={p.name}>
            <h3 className="plan__name t">{p.name}</h3>
            <p className="plan__amount">
              <span className="plan__price">{p.price}</span> <span className="plan__unit">{p.unit}</span>
            </p>
            <ul className="plan__perks">
              {p.perks.map((perk) => (
                <li key={perk}>
                  <Icon name="check.svg" size={18} />
                  <span className="t">{perk}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
