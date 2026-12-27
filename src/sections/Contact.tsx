import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { contact } from '../data/landingData';

export function Contact() {
  const channels = [
    { icon: 'whatsapp.svg', title: 'واتساب', hint: 'أسرع طريقة تكلمنا بيها', value: contact.whatsapp.value, cta: 'ابدأ محادثة واتساب', href: contact.whatsapp.href },
    { icon: 'facebook.svg', title: 'فيسبوك', hint: 'صفحة المخبز على فيسبوك', value: contact.facebook.value, cta: 'افتح صفحة فيسبوك', href: contact.facebook.href },
  ];
  return (
    <section id="contact" className="section section--contact">
      <SectionTitle title="تواصل معانا" description="عندك سؤال أو مشكلة؟ كلّمنا على واتساب أو على صفحتنا على فيسبوك." />
      <div className="contact">
        {channels.map((c) => (
          <article className="card contact__card" key={c.title}>
            <div className="contact__top">
              <div className="icon-box icon-box--lg"><Icon name={c.icon} size={30} /></div>
              <div className="contact__text">
                <h3 className="t">{c.title}</h3>
                <p className="contact__hint">{c.hint}</p>
                <p className="contact__value">{c.value}</p>
              </div>
            </div>
            <Button href={c.href} icon="arrow.svg" iconAfter iconSize={18} block>{c.cta}</Button>
          </article>
        ))}
      </div>
    </section>
  );
}
