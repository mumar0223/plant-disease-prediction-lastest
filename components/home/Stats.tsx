export function Stats() {
  const stats = [
    { num: "35,725", label: "Training Images" },
    { num: "23", label: "Disease Classes" },
    { num: "5", label: "Crop Types" },
    { num: "95%+", label: "Accuracy" },
  ];

  return (
    <div className="bg-[var(--leaf)] text-white py-5 px-8 flex justify-center gap-8 md:gap-14 flex-wrap">
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <span className="font-[var(--font-serif)] text-[28px] font-bold block leading-none mb-1">{stat.num}</span>
          <span className="text-[12px] opacity-70 uppercase tracking-widest">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
