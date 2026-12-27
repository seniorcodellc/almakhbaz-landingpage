export function SectionTitle({ title, description, light = false }: { title: string; description?: string; light?: boolean }) {
  return (
    <div className={`section-title ${light ? 'section-title--light' : ''}`}>
      <h2 className="t">{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
