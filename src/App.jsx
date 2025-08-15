import FAQAccordion from "./components/FAQAccordion";
import React, { useState } from "react";
import { faqData } from "./data";

function App() {
  return (
    <>
      <FAQAccordion faqData={faqData} />
    </>
  );
}

export default App;
