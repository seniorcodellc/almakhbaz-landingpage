import { Brand } from '../components/Brand';
import { Button } from '../components/Button';
import { nav } from '../data/landingData';

export function Header() {
  return (
    <div className="header-wrap">
      <header className="header">
        <Brand />
        <nav className="header__nav" aria-label="أقسام الصفحة">
          {nav.map((n) => <a className="t" href={n.href} key={n.href}>{n.label}</a>)}
        </nav>
        <Button href="#download" icon="download-sm.svg" size="sm">حمّل التطبيق</Button>
      </header>
    </div>
  );
}
