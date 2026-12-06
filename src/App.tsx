import { Container } from './components/Container'
import { Reveal } from './components/Reveal'
import { About } from './components/About'
import { AiReliabilityArtifact } from './components/AiReliabilityArtifact'
import { DataChallengeArtifact } from './components/DataChallengeArtifact'
import { AimlAssessment } from './components/AimlAssessment'
import { AssessmentIntro } from './components/AssessmentIntro'
import { ChangeAssessment } from './components/ChangeAssessment'
import { Closing } from './components/Closing'
import { FeaturedWork, First30CaseStudy } from './components/FeaturedWork'
import { CV } from './components/CV'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Roadmap } from './components/Roadmap'

export default function App() {
  return (
    <div className="min-h-svh bg-canvas text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-canvas focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <FeaturedWork />
        <First30CaseStudy />
        <AiReliabilityArtifact />
        <DataChallengeArtifact />
        <AssessmentIntro />
        <AimlAssessment />
        <ChangeAssessment />
        <section id="ai-at-work" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
          <Container><Reveal><p className="text-[11px] tracking-[.22em] text-accent uppercase">Portfolio Artifact 05 / AIML500</p><h2 className="mt-6 font-display text-4xl sm:text-5xl">AI at Work — Commercial Applications of AI</h2><p className="mt-5 max-w-3xl text-muted">Workshop 6.3 · December 3, 2026 · Jiawen Ji</p></Reveal>
          <div className="mt-10"><div className="flex flex-wrap gap-6"><a className="underline" href={`${import.meta.env.BASE_URL}AI_at_Work_6_3_Jiawen_Ji_final.pdf`} target="_blank" rel="noopener noreferrer">View Full Newsletter</a><a className="underline" href={`${import.meta.env.BASE_URL}AI_at_Work_6_3_Jiawen_Ji_final.pdf`} download>Download PDF</a></div><iframe title="AI at Work newsletter preview" src={`${import.meta.env.BASE_URL}AI_at_Work_6_3_Jiawen_Ji_final.pdf`} className="mt-6 h-[700px] w-full rounded-xl border border-line" loading="lazy" /></div><div className="mt-14 grid gap-8 md:grid-cols-2">{[
          ['Introduction','AI can help teams make earlier decisions in logistics, creative production and gaming.'],
          ['Description','A three-page newsletter comparing Blue Yonder order management, Adobe Firefly and Roblox AI tools.'],
          ['Objective','Evaluate commercial AI applications and distinguish adoption figures from measured business outcomes.'],
          ['Process','Review company announcements and trade reporting, compare use cases, assess evidence and propose performance measures.'],
          ['Tools and Technology','Technologies researched: AI-native order management, AI agents, Adobe Firefly and Roblox Build. These were researched, not independently tested.'],
          ['Skills Developed','Industry research, evidence evaluation, business analysis and technical communication.'],
          ['Outcomes & Key Findings','The companies report scale or adoption, but these figures do not establish improved business outcomes. I proposed on-time delivery and cost per order, time to approval and corrections, and time to playtest and repeat play.'],
          ['Value Proposition of the Artifact','Connect AI capabilities to practical business decisions and measurable outcomes.'],
          ['Unique Value','I relate order management to tracking-number mismatches and missing status updates encountered in logistics operations.'],
          ['Relevance','Recruiters and AI product teams can see how I connect technical concepts with operational needs.']
          ].map(([heading,body])=><Reveal key={heading}><div className="border-t border-line pt-6"><h3 className="font-display text-2xl">{heading}</h3><p className="mt-4 text-muted">{body}</p></div></Reveal>)}</div>
          <div className="mt-12 border-t border-line pt-6"><h3 className="font-display text-2xl">References</h3><div className="mt-4 space-y-3 text-muted">{[
          ['Adobe. (2026, November 10). Adobe Firefly expands as the AI creative studio.','https://news.adobe.com/news/2026/11/adobe-firefly-expands'],
          ['Blue Yonder. (2026, November 5). Blue Yonder launches AI-native order management.','https://blueyonder.com/media/2026/blue-yonder-launches-ai-native-order-management'],
          ['Loktev, V. (2026, November 13). Building the next era of creation on Roblox.','https://about.roblox.com/newsroom/2026/11/building-the-next-era-of-creation-on-roblox'],
          ['LV Staff. (2026, November 5). Blue Yonder launches AI-native order management for retailers and distributors. Logistics Viewpoints.','https://logisticsviewpoints.com/2026/11/05/blue-yonder-launches-ai-native-order-management-for-retailers-and-distributors/']
          ].map(([label,url])=><p key={url}><a className="underline" href={url} target="_blank" rel="noreferrer">{label}</a></p>)}</div></div>
          </Container></section>
          <section className="border-t border-line py-16"><Container><h2 className="font-display text-3xl">Portfolio improvements</h2><p className="mt-4 text-muted">Following Sriharsha Gurram’s feedback, I made AI/ML competencies more visible in the Work section. Logeswaran Kattikulam Ganesan’s feedback reinforced the importance of showing my reasoning, revised decisions and the distinction between goals and achievements.</p></Container></section>
        <Roadmap />
        <CV />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
