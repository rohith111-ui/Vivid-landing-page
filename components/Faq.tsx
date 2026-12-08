const questions = [
  {
    question: "What is Vivid, and how does it work?",
    answer:
      "Vivid helps teams capture meeting conversations, create summaries, identify key takeaways, and organize follow-up tasks.",
  },
  {
    question: "Can Vivid automatically transcribe my meetings?",
    answer:
      "Yes. Vivid can create a transcript of your meeting so you can review what was discussed.",
  },
  {
    question: "Does Vivid generate meeting summaries automatically?",
    answer:
      "Yes. Vivid creates concise summaries to help your team review decisions and important points.",
  },
  {
    question: "Can I integrate Vivid with other tools?",
    answer:
      "Vivid is designed to work with the tools your team already uses. Add your supported integrations here.",
  },
  {
    question: "Does Vivid support multiple languages?",
    answer:
      "Vivid supports multiple languages for transcription and collaboration. Check the product details for the current list.",
  },
];

export default function FAQ() {
  return (
    <section className="faq-section" id="faq">
      <h2>Everything you need to know <br /><span style = {{color :"grey"}}>about smarter meetings.</span> </h2>

      <div className="faq-list">
        {questions.map((item, index) => (
          <details className="faq-item" key={item.question} open={index === 0}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}