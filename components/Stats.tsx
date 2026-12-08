const stats = [
  {
    label: "Time saved",
    value: "85%",
    description:
      "Spend less time on repetitive meeting tasks and administrative work.",
    color: "orange",
  },
  {
    label: "Meetings enhanced",
    value: "2M+",
    description:
      "Helping teams turn everyday conversations into productive, organized work.",
    color: "blue",
  },
  {
    label: "Languages supported",
    value: "40+",
    description:
      "Break language barriers and make collaboration easier with AI.",
    color: "teal",
  },
];

const barHeights = [24, 42, 30, 18, 34, 26, 48, 22, 38, 28, 18, 44, 32, 24, 40, 20, 34, 26];

export default function Stats() {
  return (
    <section className="stats-section" id="how-it-works">
      <h2>
        From real-time transcription to automated meeting summaries and smart
        action items, <span style = {{color : "#333"}}>Vivid helps teams stay connected.</span>
      </h2>

      <div className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <p className="eyebrow">{stat.label}</p>
            <strong>{stat.value}</strong>
            <p>{stat.description}</p>

            <div className={`stat-bars ${stat.color}`} aria-hidden="true">
              {barHeights.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}