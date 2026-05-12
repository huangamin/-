interface CourseCardProps {
  name: string;
  grade: string;
  topics: string[];
  highlight?: boolean;
}

export default function CourseCard({ name, grade, topics, highlight }: CourseCardProps) {
  return (
    <div
      className={`rounded-xl p-6 flex flex-col gap-4 border transition-all hover:-translate-y-0.5 hover:shadow-md ${
        highlight
          ? "border-brand bg-brand-muted"
          : "border-neutral-200 bg-white"
      }`}
    >
      <div>
        <span className="text-xs font-bold text-brand tracking-widest uppercase">
          {grade}
        </span>
        <h3 className="text-xl font-black text-neutral-950 mt-1">{name}</h3>
      </div>
      <ul className="flex flex-col gap-1.5">
        {topics.map((topic) => (
          <li key={topic} className="flex items-center gap-2 text-sm text-neutral-600">
            <span className="w-1 h-1 rounded-full bg-brand flex-shrink-0" />
            {topic}
          </li>
        ))}
      </ul>
    </div>
  );
}
