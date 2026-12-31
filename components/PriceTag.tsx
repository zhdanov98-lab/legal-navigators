type Props = {
  regular: string;
  current: string;
};

export function PriceTag({ regular, current }: Props) {
  return (
    <span className="price-tag">
      <span className="benefit-badge">Новогодняя цена</span>
      <del className="price-old">{regular}</del>
      <span className="price-now">{current}</span>
    </span>
  );
}
