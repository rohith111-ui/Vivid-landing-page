import Image from "next/image";

const features = [
  {
    title: "Smart transcription",
    description:
      "Turn conversations into actionable insights with AI-generated summaries and key takeaways.",
  },
  {
    title: "AI-powered meeting insights",
  },
  {
    title: "Automated action items",
  },
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <h2>
        Let AI handle the
        <br />
        busywork <span style = {{color : "#3333"}}>while you focus
        <br />
        on what really matters.</span>
      </h2>

      <div className="features-grid">
        <div className="feature-image">
          <Image
            src="/images/notification.jpeg"
            width={500}
            height={500}
            alt="Meeting notification"
          />
        </div>

        <div className="feature-card">
          {features.map((feature, index) => (
            <article className="feature-item" key={feature.title}>
              <h3>
                <span className="feature-number">꙰</span>
                {feature.title}
              </h3>
              <p>{feature.description}</p>
            </article>
          ))}

          <a className="learn-more">
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}