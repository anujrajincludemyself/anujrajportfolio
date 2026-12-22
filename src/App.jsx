import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, X } from 'lucide-react'
import { useRef, useState } from 'react'

const git = 'https://github.com/anujrajincludemyself'
const linkedin = 'https://www.linkedin.com/in/anujrajmish'
const email = 'anujraj24go@gmail.com'
const projects = [
  ['AllAPI', 'SaaS · In development', 'I’m building an analytics workspace where teams can connect multiple websites, track visits and explore SEO reports from one dashboard.', 'https://allapi-prod-front.vercel.app/', 'React · Node.js · PostgreSQL'],
  ['TASDEEQ', 'Media verification', 'Checks articles against 12 writing-style features and scans up to 20 video frames for signs of editing. Three NLP providers and a local fallback keep analysis available.', 'https://fake-news-detection-seven-delta.vercel.app/', 'FastAPI · OpenCV · React', '/fake-news-detection'],
  ['Khilao', 'Recipe community', 'Share recipes, upload photos and generate ideas with Groq. I added private recipe histories and cut the JavaScript bundle by 48% with code splitting.', 'https://khilao-com.vercel.app/', 'React · Node.js · MongoDB', '/-Khilao.com'],
  ['NCPL', 'Freelance · Construction', 'Built a project catalogue and quote request form so prospective clients can explore the firm’s work and discuss a build.', 'https://www.ncplorg.com/', 'Next.js · TypeScript']
]
const jobs = [
  ['ColorJet India Ltd.', 'colorjet.svg', '.NET Developer Intern · AI/ML', 'Jun – Aug 2026', 'Noida · On-site', 'Automated print setup and built canvas controls in C# and .NET. Compared seven vision methods for correcting fabric distortion, then paired nnU-Net with a U-Net regressor to predict pixel displacement. Fine-tuned models with Unsloth and used Ollama to generate print settings offline.'],
  ['MediHut', 'medihut.webp', 'Software Development Engineer Intern', 'Jan – May 2026', 'Ranchi · Hybrid', 'Built a React Native rider app with live GPS tracking. Redis caching and database changes cut dispatch latency by about 35%. PostgreSQL row locks prevented duplicate claims. Reduced dashboard API responses from 120 KB to under 30 KB for two pharmacies.'],
  ['Jesty CRM', 'logo6.png', 'Full Stack Developer Intern', 'Dec 2025 – Jan 2026', 'Remote', 'Made lead management 25% faster by optimizing MongoDB queries and React rendering.'],
  ['IIT Patna', 'logo7.png', 'Research Intern', 'Jun – Jul 2025', 'Patna · Hybrid', 'Built a Python and Streamlit tool that assigns exam seats by room capacity and seating density, detects student clashes and generates attendance sheets.', 'https://iitpanuj-avnf47wshc3dokfmbuopbk.streamlit.app/']
]
const skills = [
  ['Languages', 'TypeScript, JavaScript, Python, SQL, C++, C#'],
  ['Backend & data', 'Node.js, Express, FastAPI, .NET, REST, Socket.IO, PostgreSQL, MongoDB, Supabase'],
  ['Web & mobile', 'React, Next.js, React Native, Redux Toolkit, Tailwind CSS, Vite'],
  ['Applied AI', 'PyTorch, scikit-learn, OpenCV, NumPy, pandas, Transformers, LoRA, QLoRA, Ollama, Unsloth'],
  ['Tools & CS', 'Git, Postman, Swagger, Figma, system design, OOP, DBMS, operating systems, networks']
]
function App() {
  const dialog = useRef(null)
  const [selected, select] = useState(0)
  return <>
    <header id="top"><nav>
      <a className="brand" href="#top">Anuj Raj</a>
      <a href="#work">Projects</a><a href="#experience">Experience</a><a href="#about">About</a>
      <a className="outline" href="#contact">Let’s talk <ArrowUpRight/></a>
    </nav></header>
    <main>
      <div className="hero">
        <div className="intro">
          <div className="available">Open to internships & full-time roles</div>
          <h1>Anuj <em>Raj</em></h1>
          <h3>Full-stack developer <i>✳</i> Applied AI</h3>
          <p>I build software for people on the move and machines on the factory floor. My recent work spans live delivery dispatch and computer vision for textile printing.</p>
          <div className="actions"><a className="solid" href="#work">View projects <ArrowDown/></a><a href="/Anuj-Raj.pdf" download>Résumé <Download/></a></div>
          <div className="social"><a href={git}><Github/> GitHub</a><a href={linkedin}><Linkedin/> LinkedIn</a><a href={'mailto:'+email}><Mail/> Email</a></div>
        </div>
        <img className="art" src="/peacock.svg" alt="" fetchPriority="high"/>
      </div>
      <div className="print"><h1>Anuj Raj</h1><a href={'mailto:'+email}>{email}</a> · <a href={linkedin}>LinkedIn</a> · <a href={git}>GitHub</a> · <a href="https://anujraj.me">anujraj.me</a><p>Final-year IT student with four internships in full-stack development and applied AI.</p></div>
      <section id="work"><h2>Selected <em>projects</em></h2>
        <div className="grid">{projects.map(([name,type,desc,url,stack,repo],i)=><article key={name}>
          <button aria-label={'Enlarge '+name+' preview'} onClick={()=>{select(i);dialog.current.showModal()}}>
            <img loading="lazy" src={'/work'+i+'.webp'} alt={name+' opening screen'}/><span>Expand ↗</span>
          </button>
          <small>{type}</small><h3>{url?<a href={url}>{name} <ArrowUpRight/></a>:name}</h3>
          <p>{desc}</p><b>{stack}</b> {repo&&<a className="source" href={git+repo}>Code ↗</a>}
        </article>)}</div>
      </section>
      <section id="experience"><h2>Internship <em>experience</em></h2>
        {jobs.map(([name,logo,role,date,city,desc,url])=><div className="job" key={name}>
          <img src={'/'+logo} alt="" loading="lazy"/>
          <div><time>{date}</time><h3>{name}</h3><b>{role} · {city}</b><p>{desc} {url&&<a href={url}>Live demo ↗</a>}</p></div>
        </div>)}
      </section>
      <section id="about"><h2>About <em>me</em></h2>
        <div className="bio"><img loading="lazy" src="/profile.jpg" alt="Anuj Raj"/><div>
        <h3>Rajasthan Technical University, Kota</h3><p>B.Tech in Information Technology · 2023 – 2027 (expected)<br/>CGPA 8.5/10 · Class XII 86% · Class X 89%</p>
        {skills.map(([group,list])=><p key={group}><b>{group}</b> — {list}</p>)}</div></div>
        <h2>Beyond <em>coursework</em></h2>
        <p><b>Adobe University Hackathon 2026</b> · Placed 12th with an AI prototype for analyzing brand visibility.</p>
        <p><b>ReKon</b> · Top 15 of 100+ teams with TASDEEQ. <b>HackCrux 2025</b> · Top 20 of 200+ teams with a real-time digital twin.</p>
        <p><b>Amazon ML Challenge 2025</b> · Predicted prices from product descriptions and images using SMAPE for evaluation.</p>
        <a href="https://leetcode.com/u/anujsolveproblem24242/">180+ problems solved in C++ on LeetCode ↗</a>
      </section>
    </main>
    <footer id="contact"><small>Open to internships & full-time roles</small><h2>Let’s talk.</h2><a href={'mailto:'+email}>{email} <ArrowUpRight/></a>
      <div className="actions"><a href={linkedin}>LinkedIn</a><a href={git}>GitHub</a><a href="#top">Back to top ↑</a></div>
    </footer>
    <dialog aria-label="Project preview" ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div>{projects[selected][0]} {projects[selected][3]&&<a href={projects[selected][3]}>Visit site ↗</a>}<button aria-label="Close" onClick={()=>dialog.current.close()}><X/></button></div>
      <img src={'/work'+selected+'.webp'} alt={projects[selected][0]+' opening screen'}/>
    </dialog>
  </>
}
export default App
