import React from "react";

interface SummaryProps {
  feedback: Feedback | null;
}

const Summary = ({ feedback }: SummaryProps) => {
  return (
    <div>
      Summary: {feedback ? feedback.content.score : "No feedback available"}
    </div>
  );
};

export default Summary;
