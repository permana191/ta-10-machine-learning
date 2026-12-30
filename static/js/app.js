function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  if (btn) btn.classList.add('active');
}

function applyPreset(type) {
  const presets = {
    pulsar: {
      Mean_Integrated: 45.0,
      SD_Integrated: 34.0,
      Kurtosis_Integrated: 4.5,
      Skewness_Integrated: 22.0,
      Mean_DMSNR: 48.0,
      SD_DMSNR: 68.0,
      Kurtosis_DMSNR: 1.2,
      Skewness_DMSNR: 8.5,
      Observation_Band: 'L-Band'
    },
    noise: {
      Mean_Integrated: 128.0,
      SD_Integrated: 49.0,
      Kurtosis_Integrated: 0.05,
      Skewness_Integrated: 0.1,
      Mean_DMSNR: 2.2,
      SD_DMSNR: 16.0,
      Kurtosis_DMSNR: 11.5,
      Skewness_DMSNR: 130.0,
      Observation_Band: 'L-Band'
    }
  };
  const p = presets[type];
  Object.keys(p).forEach(k => {
    const el = document.getElementById(k);
    if (el) el.value = p[k];
  });
  runPrediction();
}

async function runPrediction(e) {
  if (e) e.preventDefault();
  const payload = {
    Mean_Integrated: document.getElementById('Mean_Integrated').value,
    SD_Integrated: document.getElementById('SD_Integrated').value,
    Kurtosis_Integrated: document.getElementById('Kurtosis_Integrated').value,
    Skewness_Integrated: document.getElementById('Skewness_Integrated').value,
    Mean_DMSNR: document.getElementById('Mean_DMSNR').value,
    SD_DMSNR: document.getElementById('SD_DMSNR').value,
    Kurtosis_DMSNR: document.getElementById('Kurtosis_DMSNR').value,
    Skewness_DMSNR: document.getElementById('Skewness_DMSNR').value,
    Observation_Band: document.getElementById('Observation_Band').value
  };

  try {
    const res = await fetch('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    const statusBadge = document.getElementById('resBadge');
    statusBadge.textContent = data.prediction === 1 ? 'KELAS 1 — PULSAR STAR' : 'KELAS 0 — NOISE / RFI';
    statusBadge.className = 'result-status ' + (data.prediction === 1 ? 'pulsar' : 'noise');

    document.getElementById('resHeadline').textContent = data.label;
    document.getElementById('resCertainty').textContent = `Tingkat Keyakinan: ${data.confidence}% • ${data.certainty_label}`;

    document.getElementById('pPulsarTxt').textContent = data.proba_pulsar + '%';
    document.getElementById('pNoiseTxt').textContent = data.proba_noise + '%';
    document.getElementById('pPulsarBar').style.width = data.proba_pulsar + '%';
    document.getElementById('pNoiseBar').style.width = data.proba_noise + '%';
  } catch (err) {
    alert('Gagal memproses prediksi: ' + err.message);
  }
}

function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
