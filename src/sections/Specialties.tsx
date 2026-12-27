import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { specialties } from '../data/landingData';

export function Specialties() {
  return (
    <section id="specialties" className="section section--specialties">
      <SectionTitle title="كل تخصصات الأفران" description="١٣ تخصص، وكل عامل بيظهر تحت تخصصه." />
      <ul className="chips">
        {specialties.map((s) => (
          <li className="chip" key={s}>
            <Icon name="specialty.svg" size={16} />
            <span className="t">{s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
