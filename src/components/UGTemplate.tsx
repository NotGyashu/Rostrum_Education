import FAQ from "./FAQ";
import Hero from "./Hero";
import Why from "./Why";
import Feedback from "./Feedback";
import ApplicationProcess from "./ApplicationProcess";
import WhyUS1 from "../assets/WhyUS1.svg";
import WhyUS2 from "../assets/WhyUS2.svg";
import WhyUS3 from "../assets/WhyUS3.svg";
import WhyUS4 from "../assets/WhyUS4.svg";
import WhyUS5 from "../assets/WhyUS5.svg";
import northeastern from "../assets/northeeastern.png";
import Standford from "../assets/Stanford.png";
import MIT from "../assets/MIT.png";
import NYU from "../assets/NYU.png";
import Berkley from "../assets/Berkley.png";
import TopUniversities from "./TopUniversities";
import support1 from "../assets/support1.png";
import support2 from "../assets/support2.png";
import support3 from "../assets/support3.png";
import suppoert4 from "../assets/support4.png";
import Support from "./Support";
import SelectedCandidates from "./SelectedCandidates";
import Map from "../assets/Map.png";  
import Acceptance from "./Acceptance";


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
        img: northeastern,
        name:"Asmi Dua",
        university:"Imperial-medical",
        feedback:"I had a great experience working with Gwyn. He helped me refine my application and make it much more compelling, which ultimately allowed me to stand out in an extremely competitive pool of applicants. I’m glad I had his and Rostrum's support throughout the process!."
    },
{
        img: northeastern,
        name:"Asmi Dua",
        university:"Imperial-medical",
        feedback:"I had a great experience working with Gwyn. He helped me refine my application and make it much more compelling, which ultimately allowed me to stand out in an extremely competitive pool of applicants. I’m glad I had his and Rostrum's support throughout the process!."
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

const TopUniversitiesData = {
  title : "Top Universities at the Ivy league",
  desc:"Don’t know which American school is right for you?",
  contactLink: "/contact",
  universities : [
    {league : 
      "Ivy League",
    list : [
      Standford,
      MIT,
      NYU,
      Berkley
    ]
  },
    {league : 
      "Ivy League",
    list : [
      Standford,
      MIT,
      NYU,
      Berkley
    ]
  },
    {league : 
      "USA",
    list : [
      Standford,
      MIT,
      NYU,
      Berkley
    ]
  }

  ]
}

const ApplicationProcessData = {
  title:"Undergraduate Ivy and American application Process",
  CountryWiseProcess :[
    {
      name:"US",
      steps : [
  {
    title: "Create a Common App Account",
    desc: "Start by creating a Common App account. This will involve providing your basic information, generating login credentials, completing the registration process, and clicking 'create account.'"
  },
  {
    title: "Choose Your Colleges",
    desc: "Once your account is set up, you can begin selecting colleges. Using filters such as location, cost, deadlines, and specific academic offerings, you can add up to 20 colleges to your list."
  },
  {
    title: "Provide Your Personal and Family Details",
    desc: "In this section, you'll provide basic personal information such as your name, home address, phone number, family income, and educational background. Demographic information like race, religion, and disability will also be requested. We suggest indicating English as your first language, as well as any additional languages you speak."
  },
  {
    title: "Educational Details",
    desc: "Here, you'll input your academic history. This includes the schools you've attended, your grades, special courses (e.g., AP, IB, A Levels), cumulative GPA, any summer programs or degrees, and academic awards you've earned throughout high school."
  },
  {
    title: "Extracurricular Activities & Work Experience",
    desc: "This section allows you to list up to 10 extracurricular activities, including clubs, leadership positions, internships, research, sports, and any other significant involvement. Each activity is described briefly (max. 100 characters), showcasing your contributions and impact."
  },
  {
    title: "Essays & Additional Information",
    desc: "The Common App essay is your chance to reflect on your experiences, values, and goals. Choose a prompt that resonates with you and use it to craft a compelling narrative. If necessary, you can include additional information that may provide more context for your application, such as personal challenges or other relevant details."
  },
  {
    title: "Letters of Recommendation",
    desc: "You'll need to invite two teachers and one school counsellor to submit letters of recommendation. These letters should reflect your academic abilities, character, leadership potential, and personal growth. Select your referees for quality, diversity, and recency. You will also need to complete the FERPA release authorization for your recommenders to submit their letters."
  },
  {
    title: "Submit Standardised Test Scores",
    desc: "Submitting strong SAT or ACT scores can still enhance your application. Rostrum offers tailored SAT/ACT test prep for international students aiming for top-tier universities."
  }
]

}]};

const SupportData ={
  title: "The Rostrum Advantage",
  Advantages:[{
    title:"Personalised Mentorship & Profile Building",
    desc: "Each student is matched with an Expert mentor who understands the holistic admissions model. Mentorship begins early—typically 12–18 months before applications are due—and is centred on building a compelling personal and academic profile. We guide students in selecting the right extracurriculars, pursuing leadership opportunities, initiating community-impact projects, securing relevant internships, and engaging in research to create a strong narrative that aligns with Ivy League values.",
    img:support1,
  },{
    title:"Standardised Test Preparation (SAT/ACT)",
    desc:"Through a personalised curriculum, regular diagnostic testing, expert instruction, and strategic revision plans, students routinely achieve 1450+ on the SAT or 32+ on the ACT. We also offer coaching for SAT Subject Tests (where accepted) and AP exam guidance for added academic depth.",
    img: support2,
  },{
    title:"Application & Essay Guidance",
    desc:"Our mentors provide hands-on guidance with every element of the Common Application. From building your activity list to fine-tuning your personal essay and drafting school-specific supplements.",
    img: support3,
  },{
    title:"Research & Interview Preparation",
    desc: "We help students identify research mentors, structure projects, and write publishable or presentable work. For selective interviews (e.g., alumni interviews or specialised programmes), we provide mock interviews, communication coaching, and critical thinking exercises.",
    img:suppoert4,
  }]
}

const AcceptanceData = {
  title:"175+ Ivy League acceptances. Are you the next? ",
  desc:"Let’s plan your roadmap to your dream university.",
  link:"/contact",
  img:Map
}


return (
    <div className="text-red-500 text-3xl font-bold">
        <Hero data={HeroBanner} />
        <Why data = {WhyData} why = {WhyHeadline}/>
       <Feedback feedbackData={feedbackData} />
       <TopUniversities data={TopUniversitiesData} />
       <ApplicationProcess data={ApplicationProcessData} />
       <Support data={SupportData} />
       <SelectedCandidates />
       <Acceptance data = {AcceptanceData} />
      <FAQ faqData={faqData} />
    </div>
  );
}

export default UGTemplate
