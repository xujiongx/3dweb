import './Marquee.css';

const ITEMS = [
  'WebGL',
  'Creative Technology',
  'Immersive Experiences',
  '3D Design',
  'Interactive Narratives',
  'XR / VR',
  'Installations',
  'Digital Art',
];

export function Marquee() {
  const text = ITEMS.join(' · ') + ' · ';

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}
