# TA 10 — PulsarGuard NB (Gaussian Naive Bayes)

Aplikasi web **Aesthetic Light Theme** untuk klasifikasi **Bintang Pulsar (HTRU2 Radio Astronomy)** menggunakan **Gaussian Naive Bayes**, lengkap dengan hasil pelatihan, grafik EDA, Jupyter Notebook, dan konfigurasi siap deploy ke **Vercel**.

- **Nama:** Sigit Miraj Permana
- **NIM:** 301240037 (Kelas 5B, Teknik Informatika, Universitas Bale Bandung)
- **Dataset Kaggle:** https://www.kaggle.com/datasets/colearninglounge/predicting-pulsar-starintermediate

## Struktur Folder
- `app.py` — Root Flask application (sesuai standar routing Vercel)
- `vercel.json` — Konfigurasi deployment serverless Vercel
- `requirements.txt` — Dependensi ringan (Flask, NumPy, scikit-learn, joblib, Gunicorn)
- `dataset/pulsar_stars_htru2.csv` — Dataset siap pakai
- `model_artifacts/` — Model terlatih (`model.joblib`, `scaler.joblib`, `label_encoder.joblib`, `metrics.json`)
- `notebook/TA10_GaussianNB_PulsarStar_301240037.ipynb` — Notebook lengkap runnable
- `templates/index.html` — Antarmuka web aesthetic light dengan aksen Indigo, Teal, Rose, & Amber
- `static/css/style.css`, `static/js/app.js`, `static/images/*.png` — Aset & 7 grafik resolusi tinggi

## Menjalankan Lokal
```bash
pip install -r requirements.txt
python app.py
```
Buka `http://127.0.0.1:5000`.
