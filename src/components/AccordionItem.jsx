import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="item-container">
      <button
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="question-button"
      >
        <div className="question item-container">
          {question}
          <div className="question-btn">
            {isOpen ? <FaMinus /> : <FaPlus />}
          </div>
        </div>
      </button>
      {isOpen && <div className="answer">{answer}</div>}
    </div>
  );
};

export default AccordionItem;
