import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { features } from '../data/landingData';

export function Features() {
  return (
    <section id="features" className="section section--features">
      <SectionTitle title="كل اللي محتاجه في تطبيق واحد" description="سواء عندك فرن وبتدوّر على صنايعي، أو صنايعي وبتدوّر على شغل." />
      <div className="features">
        {features.map((f) => (
          <article className="card feature" key={f.title}>
            <div className="icon-box icon-box--md"><Icon name={f.icon} size={26} /></div>
            <h3 className="t">{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
