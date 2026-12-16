import logo300 from '../assets/brand/monetunes-logo-300.webp';
import logo600 from '../assets/brand/monetunes-logo-600.webp';
import { homeHref } from '../data/navigation';

export default function Logo() {
  return (
    <a
      href={homeHref}
      className="-my-2 flex shrink-0 items-center rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <img
        src={logo300}
        srcSet={`${logo300} 300w, ${logo600} 600w`}
        sizes="150px"
        alt="Monetunes"
        width="150"
        height="28"
        className="h-7 w-auto"
        fetchPriority="high"
        decoding="async"
      />
    </a>
  );
}
