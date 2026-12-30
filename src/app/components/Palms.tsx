type PalmsProps = {
  className: string;
  viewBox: string;
  preserveAspectRatio?: string;
  trees: { palm: 1 | 2 | 3; transform: string }[];
};

// Palm silhouettes from /palms.svg, coloured with the CSS fill property.
export default function Palms({ trees, ...svg }: PalmsProps) {
  return (
    <svg aria-hidden="true" {...svg}>
      {trees.map(({ palm, transform }) => (
        <g key={transform} transform={transform}>
          <use href={`/palms.svg#palm-${palm}`} />
        </g>
      ))}
    </svg>
  );
}
