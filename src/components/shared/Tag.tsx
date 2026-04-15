function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-0.5 text-xs rounded bg-muted text-muted-foreground">
      {children}
    </span>
  );
}

export default Tag;
