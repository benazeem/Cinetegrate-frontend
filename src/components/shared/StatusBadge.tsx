function StatusBadge({ status }: { status: string }) {
  const styles =
    status === 'active'
      ? 'bg-emerald-500/20 text-emerald-400'
      : 'bg-amber-500/20 text-amber-400';

  return (
    <span className={`px-2 py-0.5 text-xs rounded-full ${styles}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
