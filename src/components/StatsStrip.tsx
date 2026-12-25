import AnimatedText from "@/components/AnimatedText";

const STATS = [
  { value: "7+", label: "Years of Experience" },
  { value: "70+", label: "Happy Clients" },
  { value: "58+", label: "Successful Projects" },
];

export default function StatsStrip() {
  return (
    <section className="bg-[#f3f3f3] border-y border-black/5 py-12 px-6 font-satoshi">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {STATS.map((stat, idx) => (
          <AnimatedText key={stat.label} delay={idx * 0.1}>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl md:text-4xl font-serif font-semibold text-[#3F6A80]">
                {stat.value}
              </span>
              <span className="text-sm md:text-base text-[#5E5E5E] font-medium">
                {stat.label}
              </span>
            </div>
          </AnimatedText>
        ))}
      </div>
    </section>
  );
}
