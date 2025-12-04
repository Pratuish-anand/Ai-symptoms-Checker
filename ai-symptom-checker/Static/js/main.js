// frontend logic: render symptoms, send to backend, show results
const SYMPTOMS = [
  "Fever", "Cough", "Sore throat", "Headache", "Fatigue",
  "Shortness of breath", "Nausea", "Vomiting", "Diarrhea",
  "Body ache", "Loss of smell", "Loss of taste", "Runny nose",
  "Chest pain", "Dizziness"
];

function renderSymptoms(){
  const container = document.getElementById('symptom-list');
  container.innerHTML = '';
  SYMPTOMS.forEach(s => {
    const id = 'sym-'+s.replace(/\s+/g,'-').toLowerCase();
    const wrapper = document.createElement('label');
    wrapper.className = 'symptom';
    wrapper.innerHTML = `<input type="checkbox" id="${id}" name="symptom" value="${s}"><span class="symptom-label">${s}</span>`;
    container.appendChild(wrapper);
  });
}

async function onSubmit(e){
  e.preventDefault();
  const checked = Array.from(document.querySelectorAll('input[name="symptom"]:checked')).map(i => i.value);
  if(checked.length === 0){
    alert('Please select at least one symptom.');
    return;
  }
  showLoading();
  try{
    const resp = await fetch('/predict', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({symptoms: checked})
    });
    const data = await resp.json();
    renderResults(data);
  }catch(err){
    console.error(err);
    alert('Error contacting server. See console.');
  } finally {
    hideLoading();
  }
}

function showLoading(){
  const r = document.getElementById('results');
  r.innerHTML = `<p class="muted">Analyzing…</p>`;
}

function hideLoading(){ /* no-op for now */ }

function renderResults(data){
  const r = document.getElementById('results');
  if(!data || !data.predictions || data.predictions.length === 0){
    r.innerHTML = `<p class="muted">No matches found. Try different symptoms.</p>`;
    return;
  }
  r.innerHTML = '';
  data.predictions.forEach(pred => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <span class="disease-name">${pred.disease}</span>
        <span class="confidence">${Math.round(pred.confidence*100)}%</span>
      </div>
      <div class="muted">Key features: <strong>${pred.features.join(', ')}</strong></div>
      <ul class="feature-list">
        ${pred.recommended_steps.map(s => `<li>${s}</li>`).join('')}
      </ul>
    `;
    r.appendChild(card);
  });
}

function clearSelections(){
  document.querySelectorAll('input[name="symptom"]').forEach(i => i.checked = false);
  document.getElementById('results').innerHTML = `<p class="muted">No results yet — select symptoms and click Check.</p>`;
}

document.getElementById && (() => {
  renderSymptoms();
  document.getElementById('symptom-form').addEventListener('submit', onSubmit);
  document.getElementById('clear-btn').addEventListener('click', clearSelections);
})();
