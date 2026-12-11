
export default function HelpSupport() {
  const questions = [
    {
      question: "How do I book a token?",
      answer:
        "Open Book a Token, select your department and visit type, and confirm your booking.",
    },
    {
      question: "How can I check my queue position?",
      answer:
        "Open My Queue or select View Full Queue from your dashboard.",
    },
    {
      question: "Where can I see my appointments?",
      answer:
        "Select Appointment Details or History from your patient dashboard.",
    },
    {
      question: "What happens when my turn arrives?",
      answer:
        "Hospital staff will call your token number when they are ready to serve you.",
    },
    {
      question: "Who can view my personal information?",
      answer:
        "Your personal booking details should only be accessible to you and authorized hospital staff.",
    },
  ];

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">PATIENT PORTAL / SUPPORT</p>
        <h1>Help & Support</h1>
        <p>Find answers to frequently asked questions.</p>
      </div>

      <div className="panel">
        <h2>Frequently Asked Questions</h2>

        {questions.map((item, index) => (
          <details
            key={index}
            style={{
              padding: "18px",
              marginTop: "12px",
              background: "#f5f4ff",
              borderRadius: "10px",
              textAlign: "left",
              color: "#17233c",
            }}
          >
            <summary style={{ cursor: "pointer", fontWeight: 600 }}>
              {item.question}
            </summary>

            <p style={{ marginTop: 12 }}>
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <h2>Contact Hospital</h2>
        <p>Please contact your hospital reception for assistance.</p>
        <p>Hospital contact details will appear here once configured by the administrator.</p>
      </div>
    </div>
  );
}
