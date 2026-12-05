/** Two-line, centered company name: "SVRA Technologies" / "Pvt. Ltd." */
const BrandName = ({ dark = false, className = '' }: { dark?: boolean; className?: string }) => (
  <span className={`inline-flex flex-col items-center leading-tight ${className}`}>
    <span className="font-semibold">
      <span style={{ color: '#FFC90E' }}>SVRA</span>{' '}
      <span className={dark ? 'text-white' : 'text-black'}>Technologies</span>
    </span>
    <span className={`text-xs font-medium tracking-wide ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
      Pvt. Ltd.
    </span>
  </span>
);

export default BrandName;
