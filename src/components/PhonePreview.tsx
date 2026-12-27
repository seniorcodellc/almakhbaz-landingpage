import { asset, phoneCategories, phoneWorkers } from '../data/landingData';
import { Icon } from './Icon';

export function PhonePreview() {
  return (
    <div className="phone" role="img" aria-label="شاشة من تطبيق المخبز">
      <div className="phone__screen">
        <div className="phone__header">
          <img className="phone__logo" src={asset('logo.png')} width={36} height={36} alt="" />
          <div className="phone__welcome">
            <p className="phone__hello">أهلاً بيك</p>
            <p className="phone__name">فرن الرحمة</p>
          </div>
        </div>
        <div className="phone__search">
          <Icon name="search.svg" size={15} />
          <p>دوّر على عامل أو فني</p>
        </div>
        <div className="phone__cats">
          {phoneCategories.map((c) => (
            <div className="phone__cat" key={c}>
              <Icon name="category.svg" size={18} />
              <p>{c}</p>
            </div>
          ))}
        </div>
        <p className="phone__label">الأعلى تقييماً</p>
        {phoneWorkers.map((w) => (
          <div className="phone__worker" key={w.name}>
            <span className="phone__avatar"><Icon name="avatar.svg" size={22} /></span>
            <div className="phone__info">
              <p className="phone__worker-name">{w.name}</p>
              <p className="phone__worker-role">{w.role}</p>
            </div>
            <div className="phone__rating">
              <Icon name="star.svg" size={13} />
              <p>{w.rating}</p>
            </div>
          </div>
        ))}
        <div className="phone__navwrap">
          <div className="phone__nav">
            <Icon name="nav-home.svg" size={20} />
            <Icon name="nav-search.svg" size={20} />
            <Icon name="nav-user.svg" size={20} />
          </div>
        </div>
        <div className="phone__notch" />
      </div>
    </div>
  );
}
