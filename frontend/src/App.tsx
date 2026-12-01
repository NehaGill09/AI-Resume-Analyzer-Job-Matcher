import { useMemo, useState, type CSSProperties } from "react";
import { UploadCloud, FileText, Sparkles, Target, CheckCircle2, AlertCircle, ArrowRight, Download, RotateCcw, BriefcaseBusiness, ShieldCheck, Zap, Search, X, LoaderCircle } from "lucide-react";

type Result = { score:number; skill_match:number; keyword_coverage:number; matched_skills:string[]; missing_skills:string[]; resume_skills:string[]; job_skills:string[]; keywords_found:string[]; sections:Record<string,boolean>; resume_word_count:number; job_description_word_count:number; suggestions:{title:string;detail:string}[]; summary:string; disclaimer:string };
const sampleJD = "We are seeking a frontend developer with React, TypeScript, JavaScript, HTML, CSS, Git, REST APIs and responsive design experience. Familiarity with testing and teamwork is a plus.";
const sampleResume = "Frontend developer with experience building responsive web interfaces using React, TypeScript, JavaScript, HTML, CSS and Git. Created reusable components and integrated REST APIs. Collaborated in agile teams and tested UI features.";

function App(){
 const [file,setFile]=useState<File|null>(null);
 const [jd,setJd]=useState("");
 const [result,setResult]=useState<Result|null>(null);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 const [drag,setDrag]=useState(false);
 const scoreLabel=result ? (result.score>=80?"Strong match":result.score>=60?"Good potential":"Needs tailoring") : "";
 const setPicked=(f:File|null)=>{setFile(f);setResult(null);setError("");};
 const demo=()=>{setJd(sampleJD);setResult({score:78,skill_match:75,keyword_coverage:64,matched_skills:["css","git","html","javascript","react","typescript"],missing_skills:["rest","testing"],resume_skills:["css","git","html","javascript","react","typescript"],job_skills:["css","git","html","javascript","react","typescript","rest","testing"],keywords_found:["frontend","developer","responsive","experience","react","typescript"],sections:{"Contact details":true,"Experience":true,"Education":true,"Skills":true,"Projects":true},resume_word_count:184,job_description_word_count:48,suggestions:[{title:"Add evidence for REST APIs",detail:"Mention a specific API integration you worked on, including what data or workflow it supported."},{title:"Show testing experience",detail:"Include testing tools or techniques used, if applicable, and describe how they improved quality."},{title:"Quantify your impact",detail:"Add a measurable outcome to one or two project bullets, such as performance, accessibility, or user impact."}],summary:"Detected 6 of 8 recognized job skills in this sample resume.",disclaimer:"Sample preview only. This is not a real ATS score or hiring recommendation."});};
 const analyze=async()=>{
  if(!file){setError("Choose a PDF resume first.");return;}
  if(jd.trim().length<40){setError("Paste a job description with at least 40 characters.");return;}
  setLoading(true);setError("");setResult(null);
  const data=new FormData();data.append("file",file);data.append("job_description",jd);
  try{const response=await fetch("/api/analyze",{method:"POST",body:data});const body=await response.json();if(!response.ok)throw new Error(body.detail||"Analysis failed.");setResult(body);}
  catch(e){setError(e instanceof Error?e.message:"Could not reach the API. Start the backend and retry.");}
  finally{setLoading(false);}
 };
 const download=()=>{if(!result)return;const blob=new Blob([JSON.stringify(result,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="resume-analysis-report.json";a.click();URL.revokeObjectURL(a.href);};
 const scoreColor=result&&result.score>=80?"good":result&&result.score>=60?"mid":"low";
 const sections=useMemo(()=>result?Object.entries(result.sections):[],[result]);
 return <div className="app-shell">
  <aside className="sidebar"><div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div>Matchwise<span>RESUME INTELLIGENCE</span></div></div>
   <div className="nav-label">WORKSPACE</div><div className="nav-item active"><Target size={17}/> Resume match</div><div className="nav-item"><FileText size={17}/> Analysis reports</div>
   <div className="sidebar-bottom"><div className="mini-shield"><ShieldCheck size={17}/></div><div><strong>Privacy-first analysis</strong><small>Your resume isn't saved</small></div></div>
  </aside>
  <main className="main"><header className="topbar"><div className="crumb">Workspace <span>/</span> <b>Resume match</b></div><div className="top-pill"><span className="dot"/> Analysis engine ready</div></header>
  <section className="hero"><div className="eyebrow"><Zap size={14}/> CAREER INTELLIGENCE</div><h1>Find your <em>competitive edge.</em></h1><p>Compare your resume against a role and uncover the strengths and gaps that matter.</p><button className="sample-link" onClick={demo}>Explore sample analysis <ArrowRight size={14}/></button></section>
  <section className="work-grid"><div className="panel input-panel"><div className="panel-head"><div><div className="step">STEP 01</div><h2>Your resume</h2><p>Upload a PDF to extract your experience and skills.</p></div><div className="icon-tile"><FileText size={19}/></div></div>
   <div className={"dropzone "+(drag?"dragging":"")} onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);const f=e.dataTransfer.files?.[0];if(f)setPicked(f);}} onClick={()=>document.getElementById("resume-file")?.click()}>
    <input id="resume-file" type="file" accept=".pdf,application/pdf" hidden onChange={e=>setPicked(e.target.files?.[0]||null)}/>
    {file?<><div className="file-icon"><FileText size={24}/></div><strong>{file.name}</strong><span>{(file.size/1024/1024).toFixed(2)} MB · PDF document</span><button className="remove-file" onClick={e=>{e.stopPropagation();setPicked(null)}} aria-label="Remove file"><X size={15}/></button></>:<><div className="upload-icon"><UploadCloud size={23}/></div><strong>Drop your resume here</strong><span>or click to browse files</span><small>PDF format · Up to 5 MB</small></>}
   </div>
   <div className="divider-label"><span/>OR PASTE JOB DETAILS<span/></div><div className="panel-head step-two"><div><div className="step">STEP 02</div><h2>Target job description</h2><p>Paste the role you're aiming for.</p></div></div>
   <textarea value={jd} onChange={e=>setJd(e.target.value)} placeholder="Paste the job description here...&#10;&#10;Include responsibilities, required skills and qualifications for a more useful comparison."/>
   <div className="char-row"><span>{jd.length} characters</span><button onClick={()=>setJd("")}>Clear text</button></div>
   {error&&<div className="error"><AlertCircle size={16}/>{error}</div>}
   <button className="analyze-btn" disabled={loading} onClick={analyze}>{loading?<><LoaderCircle className="spin" size={17}/>Analyzing your resume…</>:<>Analyze match <Sparkles size={17}/></>}</button>
   <div className="privacy-note"><ShieldCheck size={15}/> PDF text is processed in memory and not stored by this demo.</div>
  </div>
  <div className="panel results-panel"><div className="panel-head"><div><div className="step">YOUR INSIGHTS</div><h2>Match overview</h2><p>Results and recommendations will appear here.</p></div><div className="icon-tile"><Target size={19}/></div></div>
   {!result?<div className="empty-results"><div className="empty-illustration"><div className="empty-ring"><Target size={28}/></div><div className="float-chip chip-a"><CheckCircle2 size={14}/>Skills</div><div className="float-chip chip-b"><Sparkles size={14}/>Insights</div></div><h3>Ready when you are</h3><p>Upload your resume and add a job description to reveal your match score, skill alignment and personalized next steps.</p><div className="empty-list"><span><CheckCircle2 size={15}/> Match breakdown</span><span><CheckCircle2 size={15}/> Skill gap insights</span><span><CheckCircle2 size={15}/> Actionable feedback</span></div></div>:
   <div className="results-content"><div className="score-card"><div className="score-ring" style={{"--score":result.score} as CSSProperties & {"--score": number}}><div className="score-inner"><strong>{result.score}</strong><small>/100</small></div></div><div className="score-copy"><span className={"score-badge "+scoreColor}>{scoreLabel}</span><h3>Resume match score</h3><p>{result.summary}</p></div><button className="icon-btn" onClick={download} title="Download report"><Download size={17}/></button></div>
    <div className="metric-row"><div className="metric"><span>Skill alignment</span><strong>{result.skill_match}%</strong><div className="bar"><i style={{width:result.skill_match+"%"}}/></div></div><div className="metric"><span>Keyword coverage</span><strong>{result.keyword_coverage}%</strong><div className="bar orange"><i style={{width:result.keyword_coverage+"%"}}/></div></div></div>
    <div className="skills-block"><div className="block-heading"><h3>Skill comparison</h3><span>{result.matched_skills.length} matched · {result.missing_skills.length} gaps</span></div><div className="skill-list">{result.matched_skills.map(s=><span className="skill matched" key={s}><CheckCircle2 size={13}/>{s}</span>)}{result.missing_skills.map(s=><span className="skill missing" key={s}><AlertCircle size={13}/>{s}</span>)}</div></div>
    <div className="skills-block"><div className="block-heading"><h3>Resume checklist</h3></div><div className="checklist">{sections.map(([name,ok])=><div key={name}><span>{name}</span>{ok?<CheckCircle2 className="check-ok" size={16}/>:<AlertCircle className="check-miss" size={16}/>}</div>)}</div></div>
    <div className="suggestions"><div className="block-heading"><h3>Recommended next steps</h3></div>{result.suggestions.map((s,i)=><div className="suggestion" key={i}><span className="suggest-num">{String(i+1).padStart(2,"0")}</span><div><strong>{s.title}</strong><p>{s.detail}</p></div></div>)}</div><p className="disclaimer">{result.disclaimer}</p><button className="reset-btn" onClick={()=>{setResult(null);setError("");}}><RotateCcw size={14}/> Run another analysis</button>
   </div>}
  </div></section>
  <footer><span>Matchwise <b>·</b> Resume insights workspace</span><span>Designed for clarity, not hiring decisions.</span></footer>
  </main></div>;
}
export default App;
