/** Cabeçalho de seção em duas colunas: título de um lado, frase do outro. */
export function SectionHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="section-head">
      <h2 id={id} data-reveal={2} className="section-title">{title}</h2>
      <p data-reveal={2} className="section-lead">{lead}</p>
    </div>
  );
}
