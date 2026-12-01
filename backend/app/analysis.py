import re

SKILL_BANK = sorted(set("""
python java javascript typescript c c++ c# go rust ruby php kotlin swift scala sql nosql mongodb postgresql mysql redis
react angular vue next.js node.js express nestjs fastapi django flask spring boot .net asp.net
html css sass tailwind bootstrap vite webpack
aws azure gcp cloud docker kubernetes terraform linux git github gitlab ci/cd devops
machine learning deep learning artificial intelligence nlp computer vision pandas numpy scikit-learn pytorch tensorflow
data analysis data analytics power bi tableau excel statistics data visualization
api rest graphql microservices testing jest pytest playwright selenium agile scrum jira
cybersecurity security networking tcp/ip wireshark penetration testing
communication leadership teamwork problem solving project management research writing
figma ux ui design product management sales marketing seo content strategy
""".split()))

def _has_skill(text: str, skill: str) -> bool:
    # Multiword and punctuation-bearing skills need safe boundary matching to reduce substring false positives.
    pattern = r"(?<![a-z0-9])" + re.escape(skill.lower()) + r"(?![a-z0-9])"
    return bool(re.search(pattern, text.lower()))

def tokens(text: str):
    return {skill for skill in SKILL_BANK if _has_skill(text, skill)}

def analyze_resume(resume: str, jd: str):
    resume_skills=tokens(resume)
    jd_skills=tokens(jd)
    matched=sorted(resume_skills & jd_skills)
    missing=sorted(jd_skills - resume_skills)
    skill_match=round(len(matched)/len(jd_skills)*100) if jd_skills else 0
    jd_words=set(re.findall(r"[a-zA-Z][a-zA-Z+#.]{2,}", jd.lower()))
    resume_words=set(re.findall(r"[a-zA-Z][a-zA-Z+#.]{2,}", resume.lower()))
    keywords=sorted(jd_words & resume_words)
    keyword_coverage=round(len(keywords)/max(1,len(jd_words))*100)
    sections={name: bool(re.search(pattern, resume, re.I)) for name,pattern in {
      "Contact details":r"email|@|phone|linkedin",
      "Experience":r"experience|employment|work history|internship",
      "Education":r"education|university|college|degree",
      "Skills":r"skills|technologies|technical",
      "Projects":r"projects|portfolio"
    }.items()}
    section_score=sum(sections.values())/len(sections)*100
    score=round(skill_match*0.65+keyword_coverage*0.2+section_score*0.15)
    suggestions=[]
    if missing:
        suggestions.append({"title":"Address key missing skills","detail":f"Consider adding evidence for: {', '.join(missing[:8])}. Only include skills you genuinely have."})
    if not sections["Projects"]:
        suggestions.append({"title":"Add a projects section","detail":"Show 2–3 relevant projects with technologies, your contribution, and measurable results."})
    if not sections["Experience"]:
        suggestions.append({"title":"Clarify experience","detail":"Add internship, work, volunteer, or practical experience using impact-focused bullet points."})
    if not sections["Education"]:
        suggestions.append({"title":"Include education","detail":"Add degree, institution, and graduation year (if appropriate)."})
    if not sections["Contact details"]:
        suggestions.append({"title":"Make contact information easy to find","detail":"Add a professional email and optional LinkedIn or portfolio link near the top."})
    if not suggestions:
        suggestions.append({"title":"Tailor your impact statements","detail":"Quantify outcomes and move the most relevant achievements toward the top."})
    return {
      "score":score,"skill_match":skill_match,"keyword_coverage":keyword_coverage,
      "matched_skills":matched,"missing_skills":missing,
      "resume_skills":sorted(resume_skills),"job_skills":sorted(jd_skills),
      "keywords_found":keywords[:60],"sections":sections,
      "resume_word_count":len(resume.split()),"job_description_word_count":len(jd.split()),
      "suggestions":suggestions,
      "summary": f"Detected {len(matched)} of {len(jd_skills)} recognized job skills in the resume.",
      "disclaimer":"Heuristic analysis for guidance only. This is not a real ATS score or hiring recommendation."
    }
