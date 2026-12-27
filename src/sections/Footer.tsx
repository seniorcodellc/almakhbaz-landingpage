import { asset, copyright, footerLinks } from '../data/landingData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img className="footer__logo" src={asset('logo.png')} width={36} height={36} alt="شعار المخبز" />
          <p>{copyright}</p>
        </div>
        <nav className="footer__links" aria-label="روابط">
          {footerLinks.map((l) => <a className="t" href={l.href} key={l.label}>{l.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
