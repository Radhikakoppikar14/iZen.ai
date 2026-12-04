import {Link} from 'react-router-dom';import {BRIEF} from '../App.jsx';import {Img} from '../images.jsx';
const GIF='https://izen.ai/wp-content/uploads/2025/03/ZenLight-Chat-Screenshot-Animated-Slow-2.gif';
const H=({children})=><h2 className="h-display text-3xl font-extrabold mb-6">{children}</h2>;
const FEATURES=[
 ['Smart Learning','AI-Powered','Uses a self-reflective agentic AI framework, ensuring the guidance you receive is not only accurate but also continuously improving over time.'],
 ['Natural Interface','Conversational','Provides a seamless, conversational interface through both text and voice, making it easy to engage with your learning naturally.'],
 ['Personalized','Adaptable','Creates personalized experiences that adapt to your unique learning style and pace, ensuring a more effective learning journey.'],
 ['Contextual Support','Guide on the Side','Provides instant, contextual support exactly when you need it. It answers subject-specific questions, summarizes complex content, and offers helpful hints in the flow of your work.'],
 ['Voice Enabled','Hands-Free & Accessible','Ensures an inclusive, hands-free learning experience by supporting voice interactions that adapt to your preferred communication style.'],
 ['Versatile','Several Use Cases','Provides a flexible framework to meet diverse needs. Delivers a custom experience, whether for skill development or as a specialized companion for maintainers, quality inspectors, etc.']
];
export default function ZenLight(){return(<>
<section className="bg-white text-ink relative isolate overflow-hidden"><span className="blob blob-a" aria-hidden="true"/><span className="blob blob-b" aria-hidden="true"/><div className="wrap py-16 grid md:grid-cols-2 gap-10 items-center"><div>
 <p className="text-signal font-semibold rise">ZenLight®</p>
 <h1 className="h-display pb-1 mt-2 text-4xl md:text-5xl lg:text-6xl !font-light leading-[1.15] rise">Smarter Learning <span className="grad-text">Enhanced by AI</span></h1>
 <p className="mt-5 text-lg text-steel max-w-xl rise">Experience a new way to learn that’s more efficient, engaging, and uniquely yours.</p>
 <div className="mt-7 flex flex-wrap gap-3 rise"><a href={BRIEF} className="btn btn-p">Book a Demo</a><a href={BRIEF} className="btn btn-d">Contact Sales</a></div></div>
 <div className="float flex justify-center"><Img src={GIF} alt="ZenLight Chat Screenshot Animated" className="w-full max-w-[34rem] h-auto rise"/></div></div></section>

<section className="wrap pt-16"><H>Meet ZenLight®</H>
 <p className="text-lg text-steel max-w-3xl">Your <b className="text-ink">“Guide on the Side”</b> – an advanced conversational AI companion designed to transform learning within the LMS.</p>
 <div className="grid md:grid-cols-3 gap-5 mt-8">{FEATURES.map(([k,t,d])=><div key={t} className="bg-white p-6"><p className="text-sm font-semibold text-signal">{k}</p><h3 className="text-xl font-bold mt-1">{t}</h3><p className="text-steel mt-2">{d}</p></div>)}</div>
 <div className="mt-8"><a href={BRIEF} className="btn btn-p">Book a Demo</a></div></section>

<section className="wrap pt-16 text-center"><H>Ready to explore truly flexible eLearning?</H><a href={BRIEF} className="btn btn-p pulse">Book a Demo</a>
 <p className="mt-4"><Link to="/" className="underline text-steel">Back to home</Link></p></section></>)}