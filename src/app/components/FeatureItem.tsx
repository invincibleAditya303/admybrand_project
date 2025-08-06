// Feature item card
export function FeatureItem({ icon, title, desc }: any) {
  return (
    <div className="glass p-6 rounded-xl shadow-md hover:shadow-lg animate-slide-up">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-semibold text‑xl mb-2">{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
