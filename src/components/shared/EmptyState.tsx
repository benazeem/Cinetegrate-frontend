function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center py-8 text-slate-400">
      <div className="mx-auto mb-2 opacity-30">{icon}</div>
      <p>{title}</p>
      <p className="text-sm">{description}</p>
    </div>
  );
}

export default EmptyState;
