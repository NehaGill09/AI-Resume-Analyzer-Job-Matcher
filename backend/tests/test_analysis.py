from app.analysis import analyze_resume

def test_skill_overlap_and_gaps():
    result=analyze_resume("Skills: Python, SQL, React. Projects include web apps.", "We need Python, SQL, React, Docker, AWS. This role builds software.")
    assert "python" in result["matched_skills"]
    assert "docker" in result["missing_skills"]
    assert 0 <= result["score"] <= 100

def test_empty_skill_description():
    result=analyze_resume("I have education and project experience.", "A role focused on people, culture, and planning.")
    assert result["score"] >= 0
