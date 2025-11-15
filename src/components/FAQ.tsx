import FAQCard from "./ui/FAQCard"
type FAQDataItem = {
  ques: string;
  ans: string;
};

type FAQProps = {
  faqData: FAQDataItem[];
};

function FAQ({ faqData } :  FAQProps) {
  return (
    <div className="w-full p-15 flex flex-col items-center justify-start faq-gradient py-12 px-4">
      <h2 className="text-white text-2xl md:text-3xl font-semibold mb-8">Frequently Asked Questions</h2>
      <div className="max-w-xl w-full flex flex-col ">
        {faqData.map((item, i) => (
          <FAQCard key={i} ques={item.ques} ans={item.ans} />
        ))}
      </div>
    </div>
  )
}

export default FAQ
