import Image from "next/image";

const teamMembers = [
  {
    name: "Rohith",
    role: "Co-Founder & CEO",
    image: "/images/rohith.png",
  },
  {
    name: "Rohith reddy",
    role: "Co-Founder & COO",
    image: "/images/rohith.png",
  },
  {
    name: "M Rohith Reddy",
    role: "Chief Technology Officer",
    image: "/images/rohith.png",
  },
];

export default function Team() {
  return (
    <section className="team-section" id="team">
      <h2>Good ideas start with great people.</h2>
      <p className="team-intro">
        Meet the passionate minds behind Vivid, combining creativity and
        technology to make meetings smarter, simpler, and more meaningful.
      </p>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <article className="team-card" key={member.name}>
            <Image
              src={member.image}
              alt={member.name}
              width={500}
              height={600}
            />
            <div className="team-card-caption">
              <strong>{member.name}</strong>
              <p>{member.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}