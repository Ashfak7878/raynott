import { Link } from 'react-router-dom';

function SchoolLogo({ light = false }) {
  const primaryColor = light ? '#FFFFFF' : '#102A43';
  const taglineColor = light ? '#CBD5E1' : '#52606D';
  const shieldFill = light ? '#FFFFFF' : '#102A43';
  const letterColor = light ? '#102A43' : '#FFFFFF';

  return (
    <Link to="/" className="school-logo" aria-label="Raynott International School Home">
      {/* Simple institutional shield crest */}
      <svg
        width="44"
        height="48"
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="school-logo__crest"
        aria-hidden="true"
      >
        <path
          d="M22 2L4 9V22.5C4 34.2 11.7 42.6 22 46C32.3 42.6 40 34.2 40 22.5V9L22 2Z"
          fill={shieldFill}
          stroke="#E06D44"
          strokeWidth="2.5"
        />
        <path
          d="M22 7.5L8.5 12.8V22.4C8.5 31.3 14.3 37.9 22 40.7C29.7 37.9 35.5 31.3 35.5 22.4V12.8L22 7.5Z"
          stroke="#E06D44"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <text
          x="22"
          y="29"
          textAnchor="middle"
          fill={letterColor}
          fontFamily="Playfair Display, Georgia, serif"
          fontWeight="700"
          fontSize="19"
        >
          R
        </text>
      </svg>

      <div className="school-logo__text">
        <span className="school-logo__name" style={{ color: primaryColor }}>
          RAYNOTT
          <span className="school-logo__subname">INTERNATIONAL SCHOOL</span>
        </span>
        <span className="school-logo__tagline" style={{ color: taglineColor }}>
          Inspiring Young Minds. Building Global Leaders.
        </span>
      </div>
    </Link>
  );
}

export default SchoolLogo;
