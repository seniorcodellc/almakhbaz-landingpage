import { asset } from '../data/landingData';

/** Static SVG from /public/assets, rendered at the exact size given. */
export function Icon({ name, size }: { name: string; size: number }) {
  return <img className="icon" src={asset(name)} width={size} height={size} alt="" aria-hidden="true" />;
}
