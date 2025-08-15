import AccordionItem from "./AccordionItem";

const FAQAccordion = ({ faqData }) => {
  return (
    <>
      <div className="container" role="region" aria-label="FAQs" >
        <h1 className="heading">FAQ</h1>
        {faqData.map((item, index) => (
          <AccordionItem
            key={index}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </>
  );
};

export default FAQAccordion;
