// Saves the student's choices in the browser so the next page can read them.
// Field names (name, year, skills, interests, careers) are what Drushya's backend will receive.

const profileForm = document.getElementById('profileForm');
if (profileForm) {
  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(profileForm);
    const profile = {
      name: f.get('name'),
      year: f.get('year'),
      skills: f.getAll('skills'),
      interests: f.get('interests'),
    };
    localStorage.setItem('sb_profile', JSON.stringify(profile));
    window.location.href = 'careers.html';
  });
}

const careerForm = document.getElementById('careerForm');
if (careerForm) {
  careerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const careers = new FormData(careerForm).getAll('career');
    if (careers.length === 0) {
      document.getElementById('msg').textContent = 'Pick at least one career to continue.';
      return;
    }
    localStorage.setItem('sb_careers', JSON.stringify(careers));
    window.location.href = 'roadmap.html';
  });
}

const results = document.getElementById('results');
if (results) {
  const p = JSON.parse(localStorage.getItem('sb_profile') || 'null');
  const c = JSON.parse(localStorage.getItem('sb_careers') || '[]');
  if (p) results.textContent = p.name + ' (' + p.year + ') | Skills: ' + (p.skills.join(', ') || 'none') + ' | Careers: ' + c.join(', ');
}
