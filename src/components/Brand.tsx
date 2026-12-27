import { asset } from '../data/landingData';

export function Brand() {
  return (
    <a className="brand" href="#top">
      <img className="brand__logo" src={asset('logo.png')} width={48} height={48} alt="شعار المخبز" />
      <span className="brand__name t">المخبز</span>
    </a>
  );
}
