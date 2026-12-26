import { Img, staticFile } from "remotion";

/** Logo provisorio: tres capas, como la app que se abre en el video. */
export const Marca: React.FC<{ tam: number; color: string; logo?: string }> = ({
  tam,
  color,
  logo,
}) => {
  if (logo) {
    return (
      <Img
        src={staticFile(logo)}
        style={{ width: tam, height: tam, objectFit: "contain" }}
      />
    );
  }
  return (
    <svg
      width={tam}
      height={tam}
      viewBox="0 0 100 100"
      style={{ display: "block" }}
    >
      <path d="M50 8 L92 30 L50 52 L8 30 Z" fill={color} />
      <path
        d="M14 50 L50 69 L86 50"
        fill="none"
        stroke={color}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.8}
      />
      <path
        d="M14 70 L50 89 L86 70"
        fill="none"
        stroke={color}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
    </svg>
  );
};
