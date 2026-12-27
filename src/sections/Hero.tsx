import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { PhonePreview } from '../components/PhonePreview';
import { heroBadges } from '../data/landingData';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" />
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="pill">
            <Icon name="sparkle.svg" size={16} />
            <span className="t">لأصحاب الأفران وعمال وفنيين الأفران في مصر</span>
          </div>
          <h1>
            <span>الصنايعي اللي فرنك محتاجه، </span>
            <span className="accent">على بُعد ضغطة</span>
          </h1>
          <p className="hero__lead">
            المخبز بيوصّل أصحاب الأفران بعمال وفنيين الأفران في كل التخصصات. شوف شغلهم بالصور والفيديو، كلّمهم على طول، وتابع وصولهم لحد باب الفرن على الخريطة.
          </p>
          <div className="hero__actions">
            <Button href="#download" icon="download.svg">حمّل التطبيق</Button>
            <Button href="#how" variant="secondary">إزاي بيشتغل؟</Button>
          </div>
          <div className="hero__badges">
            {heroBadges.map((b) => (
              <div className="hero__badge" key={b}>
                <Icon name="check-sm.svg" size={16} />
                <span className="t">{b}</span>
              </div>
            ))}
          </div>
        </div>
        <PhonePreview />
      </div>
    </section>
  );
}
