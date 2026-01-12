import Svg, { Circle, Polygon, RadialGradient, Stop, Defs } from "react-native-svg";

export const Logo = ({ size = 120, ...props }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    {...props}
  >
    <Defs>
      <RadialGradient id="grad" cx="35%" cy="35%" r="60%">
        <Stop offset="0%" stopColor="#FFF3B0" />
        <Stop offset="100%" stopColor="#FF9F1C" />
      </RadialGradient>
    </Defs>

    {/* Esfera */}
    <Circle cx="50" cy="50" r="46" fill="url(#grad)" stroke="#E86F00" strokeWidth="4" />

    {/* Estrella */}
    <Polygon
      points="50,24 55,42 74,42 58,53 64,72 50,60 36,72 42,53 26,42 45,42"
      fill="#D7263D"
    />
  </Svg>
);

