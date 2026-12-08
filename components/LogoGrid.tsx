const companies = [
  { name: "CloudWatch", symbol: "☁" },
  { name: "Nietzsche", symbol: "꙰" },
  { name: "Acme Corp", symbol: "☂︎" },
  { name: "Epicurious", symbol: "☄︎" },
  { name: "Polymath", symbol: "♾︎" },
  { name: "Galileo", symbol: "࿏" },
  { name: "Interlock", symbol: "♘" },
  { name: "Leapyear", symbol: "🌓︎" },
];

export default function LogoGrid() {
  return (
    <section className="logo-section">
      <div className="logo-grid">
        {companies.map((company) => (
          <div className="logo-card" key={company.name}>
            <span className="logo-symbol">
              {company.symbol}
            </span>
            <span>{company.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}