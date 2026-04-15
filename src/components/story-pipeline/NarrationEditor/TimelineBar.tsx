type TimelineSegment = {
  startTime: number;
  endTime: number;
};

type TimelineBarProps = {
  segments: TimelineSegment[];
  totalDuration: number;
  currentTime: number;
  onSeek: (time: number) => void;
};

function spanToClass(span: number) {
  switch (span) {
    case 1:
      return 'col-span-1';
    case 2:
      return 'col-span-2';
    case 3:
      return 'col-span-3';
    case 4:
      return 'col-span-4';
    case 5:
      return 'col-span-5';
    case 6:
      return 'col-span-6';
    case 7:
      return 'col-span-7';
    case 8:
      return 'col-span-8';
    case 9:
      return 'col-span-9';
    case 10:
      return 'col-span-10';
    case 11:
      return 'col-span-11';
    default:
      return 'col-span-12';
  }
}

export function TimelineBar({
  segments,
  totalDuration,
  currentTime,
  onSeek,
}: TimelineBarProps) {
  return (
    <div
      className="h-6 grid grid-cols-12 rounded overflow-hidden border cursor-pointer"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        onSeek(Math.max(0, percent * totalDuration));
      }}
    >
      {segments.length === 0 ? (
        <div className="col-span-12 bg-muted" />
      ) : (
        segments.map((segment, i: number) => {
          const ratio = totalDuration
            ? (segment.endTime - segment.startTime) / totalDuration
            : 0;
          const span = Math.max(1, Math.min(12, Math.round(ratio * 12)));

          const isActive =
            currentTime >= segment.startTime && currentTime <= segment.endTime;

          return (
            <div
              key={i}
              className={`text-[10px] flex items-center justify-center min-w-0
                ${spanToClass(span)}
                ${isActive ? 'bg-primary text-white' : 'bg-muted'}
              `}
            >
              {i + 1}
            </div>
          );
        })
      )}
    </div>
  );
}