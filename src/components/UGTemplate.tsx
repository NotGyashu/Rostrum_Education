import FAQ from "./FAQ";
import Hero from "./Hero";
import Why from "./Why";
import Feedback from "./Feedback";
import WhyUS1 from "../assets/WhyUS1.svg";
import WhyUS2 from "../assets/WhyUS2.svg";
import WhyUS3 from "../assets/WhyUS3.svg";
import WhyUS4 from "../assets/WhyUS4.svg";
import WhyUS5 from "../assets/WhyUS5.svg";
import northeastern from "../assets/northeeastern.png";


function UGTemplate(){

    const faqData = [
  {
    ques: "How do you help students choose the right Ivy League or top U.S. universities?",
    ans: "We evaluate your academic record, extracurricular interests, financial preferences, and long-term goals to build a college list with the right balance of, ambition, and opportunity. Your mentor works closely with you to ensure your list reflects both your aspirations and realistic chances."
  },
  {
    ques: "How does Rostrum help in building a strong profile for top U.S. universities, including Ivy League schools?",
    ans: "Rostrum helps you build a standout profile by guiding you in selecting the right extracurriculars, securing internships, pursuing research opportunities, and crafting compelling essays that highlight your strengths and ambitions. Our mentors provide personalised support to ensure every aspect of your application aligns with top schools."
  },
  {
    ques: "How does Rostrum assist with SAT/ACT preparation?",
    ans: "Rostrum offers tailored SAT/ACT preparation, with diagnostic assessments, personalised study plans, and expert coaching. Our goal is to help you achieve competitive scores that strengthen your application to top U.S. universities."
  },
  {
    ques: "When should I start preparing for top U.S. college admissions?",
    ans: "Ideally by Grade 10. Early planning helps with academic choices, profile building, test prep, and summer activities. However, we also offer intensive support for students starting later."
  },
  {
    ques: "Do Ivy League and top U.S. schools prefer certain curriculum (IB, A Levels, AP)?",
    ans: "They accept all major curricula but look for rigour in course selection. Higher-level subjects and academic consistency across years are key."
  }
];

const HeroBanner = {
    img: WhyUS1,
    titleFirst: "Your Path to the",
    titleSecond: "IVY League Starts Here",
    desc: "Expert support for U.S. university admissions—specialising in Ivy League- Harvard, Yale, Brown and top-tier schools like Stanford, MIT, and UChicago."
}

const WhyHeadline = "Why Pursue a Degree in America?";
const WhyData = [
  {
    logo: WhyUS1,
    title: "Personal and Intellectual Growth",
    desc: "Challenge your worldview and grow intellectually through rigorous interdisciplinary learning."
  },
  {
    logo: WhyUS2,
    title: "Powerful Alumni Network",
    desc: "You’ll gain access to a global alumni base that includes Fortune 500 CEOs, Nobel Laureates, and public leaders, opening mentorship and career pathways."
  },
  {
    logo: WhyUS3,
    title: "Unparalleled Academic Excellence",
    desc: "Courses emphasise critical thinking, research, and interdisciplinary problem-solving, preparing you to lead in highly competitive and demanding fields."
  },
  {
    logo: WhyUS4,
    title: "Exceptional Career Opportunities",
    desc: "Benefit from strong on-campus recruitment, career coaching, and alumni mentorship programs."
  },
  {
    logo: WhyUS5,
    title: "Global Recognition and Prestige",
    desc: "An Ivy League degree signals top-tier academic training, enhancing your profile for roles at international organisations and elite institutions."
  }
];

const feedbackData = {
    title: "What Our Students Say",
    desc: "Our results in the past have been unrivalled, scoring the highest number of Oxbridge selections in India. We strive to develop a desire and hope within our students that can happen for them! ",
    feedbacks:[{
        img:northeastern,
        name:"Asmi Dua",
        university:"Imperial-medical",
        feedback:"I had a great experience working with Gwyn. He helped me refine my application and make it much more compelling, which ultimately allowed me to stand out in an extremely competitive pool of applicants. I’m glad I had his and Rostrum's support throughout the process!"
    },
{
        img: northeastern,
        name:"Asmi Dua",
        university:"Imperial-medical",
        feedback:"I had a great experience working with Gwyn. He helped me refine my application and make it much more compelling, which ultimately allowed me to stand out in an extremely competitive pool of applicants. I’m glad I had his and Rostrum's support throughout the process!."
    },
{
        img:northeastern,
        name:"Asmi Dua",
        university:"Imperial-medical",
        feedback:"I had a great experience working with Gwyn. He helped me refine my application and make it much more compelling, which ultimately allowed me to stand out in an extremely competitive pool of applicants. I’m glad I had his and Rostrum's support throughout the process!"
    }]}



return (
    <div className="text-red-500 text-3xl font-bold">
        <Hero data={HeroBanner} />
        <Why data = {WhyData} why = {WhyHeadline}/>
       <Feedback feedbackData={feedbackData} />
      <FAQ faqData={faqData} />
    </div>
  );
}
export default UGTemplate
