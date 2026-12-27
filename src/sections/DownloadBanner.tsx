import { Button } from '../components/Button';
import { asset, stores } from '../data/landingData';

export function DownloadBanner() {
  return (
    <section id="download" className="section section--download">
      <div className="download">
        <img className="download__logo" src={asset('logo.png')} width={112} height={112} alt="شعار المخبز" />
        <h2 className="t">حمّل المخبز وابدأ النهارده</h2>
        <p className="download__lead">فرنك محتاج صنايعي، أو إنت الصنايعي؟ في الحالتين مكانك هنا.</p>
        <div className="download__actions">
          <Button href={stores.appStore.href} icon="download.svg">{stores.appStore.label}</Button>
          <Button href={stores.googlePlay.href} icon="google-play.svg" variant="secondary">{stores.googlePlay.label}</Button>
        </div>
      </div>
    </section>
  );
}
