import { useState, useEffect } from "react";

// ========== CONFIG ==========
const RAZORPAY_KEY = "rzp_live_SToe9AevS4544s";
const IS_DEMO = false;

// ========== STYLES ==========
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    .app { min-height: 100vh; background: #070B12; color: #CBD5E1; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
    
    /* NAV */
    .nav { display:flex; justify-content:space-between; align-items:center; padding:18px 40px; border-bottom:1px solid #141E2C; position:sticky; top:0; background:rgba(7,11,18,0.96); backdrop-filter:blur(12px); z-index:100; }
    .nav-logo { font-family:'Cormorant Garamond',serif; font-size:24px; color:#fff; font-weight:700; cursor:pointer; }
    .nav-logo span { color:#D4960F; }
    .badge-pro { background:rgba(212,150,15,0.12); border:1px solid rgba(212,150,15,0.4); color:#D4960F; padding:6px 16px; border-radius:20px; font-size:13px; font-weight:600; }
    
    /* BUTTONS */
    .btn-gold { background:linear-gradient(135deg,#C8870A,#F0B429); color:#000; border:none; padding:12px 28px; border-radius:10px; font-weight:600; cursor:pointer; font-size:14px; font-family:'DM Sans',sans-serif; transition:all 0.2s; }
    .btn-gold:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(212,150,15,0.4); }
    .btn-gold:disabled { opacity:0.5; cursor:not-allowed; transform:none; box-shadow:none; }
    .btn-outline { background:transparent; color:#CBD5E1; border:1px solid #1E2C3A; padding:12px 24px; border-radius:10px; font-size:14px; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.2s; }
    .btn-outline:hover { border-color:#D4960F; color:#D4960F; }
    .btn-dashed { background:transparent; border:1px dashed #2A3A4C; color:#667788; padding:10px 20px; border-radius:8px; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:13px; transition:all 0.2s; }
    .btn-dashed:hover { border-color:#D4960F; color:#D4960F; }
    
    /* HERO */
    .hero { padding:90px 40px 60px; text-align:center; max-width:780px; margin:0 auto; }
    .hero-badge { display:inline-block; background:rgba(212,150,15,0.1); border:1px solid rgba(212,150,15,0.25); color:#D4960F; padding:6px 18px; border-radius:20px; font-size:12px; font-weight:600; margin-bottom:28px; letter-spacing:0.5px; text-transform:uppercase; }
    .hero h1 { font-family:'Cormorant Garamond',serif; font-size:clamp(38px,5.5vw,64px); color:#fff; line-height:1.1; margin-bottom:22px; font-weight:700; }
    .hero h1 em { font-style:italic; color:#D4960F; }
    .hero p { font-size:17px; color:#7A8FA6; max-width:480px; margin:0 auto 40px; line-height:1.7; }
    
    /* FEATURES */
    .section { padding:60px 40px; max-width:1100px; margin:0 auto; }
    .section-title { font-family:'Cormorant Garamond',serif; font-size:36px; color:#fff; text-align:center; margin-bottom:48px; font-weight:600; }
    .features-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:20px; }
    .feature-card { background:#0C1422; border:1px solid #162030; border-radius:16px; padding:28px; transition:border-color 0.25s,transform 0.25s; }
    .feature-card:hover { border-color:rgba(212,150,15,0.35); transform:translateY(-3px); }
    .feature-icon { font-size:28px; margin-bottom:14px; }
    .feature-card h3 { color:#E8F0F8; font-size:16px; font-weight:600; margin-bottom:8px; }
    .feature-card p { color:#6A7D8F; font-size:13px; line-height:1.65; }
    
    /* PRICING */
    .pricing-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; max-width:680px; margin:0 auto; }
    @media(max-width:600px){ .pricing-grid{grid-template-columns:1fr} .hero{padding:60px 20px 40px} .section{padding:40px 20px} .nav{padding:14px 20px} .form-row{grid-template-columns:1fr} }
    .pricing-card { background:#0C1422; border:1px solid #162030; border-radius:18px; padding:32px; }
    .pricing-card.featured { border-color:#D4960F; position:relative; overflow:hidden; }
    .pricing-card.featured::after { content:'BEST VALUE'; position:absolute; top:16px; right:-26px; background:#D4960F; color:#000; font-size:9px; font-weight:800; padding:4px 34px; transform:rotate(45deg); letter-spacing:1px; }
    .price-tag { font-family:'Cormorant Garamond',serif; font-size:44px; color:#fff; margin:14px 0 4px; line-height:1; font-weight:700; }
    .price-tag small { font-size:16px; color:#667788; font-family:'DM Sans',sans-serif; }
    .plan-label { font-size:11px; letter-spacing:1.5px; text-transform:uppercase; font-weight:700; color:#667788; }
    .plan-label.gold { color:#D4960F; }
    .pf-list { list-style:none; margin:20px 0 28px; }
    .pf-list li { font-size:13px; padding:6px 0; display:flex; align-items:center; gap:9px; color:#6A7D8F; }
    .pf-list li.on { color:#B8C8D8; }
    .pf-list li.on::before { content:'✓'; color:#D4960F; font-weight:700; flex-shrink:0; }
    .pf-list li:not(.on)::before { content:'✗'; color:#2A3A4C; flex-shrink:0; }
    
    /* BUILDER */
    .builder { max-width:680px; margin:0 auto; padding:40px 24px 80px; }
    .builder h2 { font-family:'Cormorant Garamond',serif; font-size:30px; color:#fff; margin-bottom:6px; }
    .step-bar { display:flex; gap:6px; margin:20px 0 36px; }
    .step-seg { flex:1; height:3px; border-radius:2px; background:#142030; transition:background 0.4s; }
    .step-seg.active { background:#D4960F; }
    .step-seg.done { background:rgba(212,150,15,0.35); }
    .form-group { margin-bottom:18px; }
    .form-label { display:block; color:#667788; font-size:12px; font-weight:600; margin-bottom:7px; text-transform:uppercase; letter-spacing:0.6px; }
    .form-input { width:100%; background:#0C1422; border:1px solid #162030; border-radius:10px; padding:11px 15px; color:#D0DCE8; font-size:14px; font-family:'DM Sans',sans-serif; outline:none; transition:border-color 0.2s; }
    .form-input:focus { border-color:rgba(212,150,15,0.6); }
    .form-input::placeholder { color:#334455; }
    textarea.form-input { resize:vertical; min-height:90px; }
    .form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    .exp-card { background:#080E18; border:1px solid #162030; border-radius:14px; padding:20px; margin-bottom:14px; }
    .exp-card-label { color:#D4960F; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; margin-bottom:16px; }
    .form-actions { display:flex; justify-content:space-between; align-items:center; margin-top:36px; }
    .upgrade-notice { background:rgba(212,150,15,0.07); border:1px solid rgba(212,150,15,0.25); border-radius:12px; padding:20px; text-align:center; margin-top:20px; }
    .upgrade-notice h4 { color:#fff; font-size:16px; margin-bottom:6px; }
    .upgrade-notice p { color:#667788; font-size:13px; margin-bottom:16px; line-height:1.5; }
    
    /* LOADING */
    .loading { display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:70vh; gap:20px; }
    .spinner { width:44px; height:44px; border:3px solid #142030; border-top-color:#D4960F; border-radius:50%; animation:spin 0.75s linear infinite; }
    @keyframes spin { to { transform:rotate(360deg); } }
    
    /* PREVIEW */
    .preview-wrap { max-width:860px; margin:0 auto; padding:36px 24px 80px; }
    .preview-top { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:28px; flex-wrap:wrap; gap:14px; }
    .preview-top h2 { font-family:'Cormorant Garamond',serif; font-size:26px; color:#fff; }
    .preview-actions { display:flex; gap:10px; flex-wrap:wrap; }
    
    /* RESUME DOC */
    .resume-doc { background:#fff; color:#1A1A1A; border-radius:10px; padding:44px 48px; box-shadow:0 20px 70px rgba(0,0,0,0.6); font-family:'Georgia',serif; }
    @media(max-width:600px){ .resume-doc{padding:28px 22px} }
    .r-name { font-size:30px; font-weight:700; color:#0D0D0D; margin-bottom:3px; font-family:'DM Sans',sans-serif; }
    .r-headline { font-size:14px; color:#C8850A; font-weight:600; font-family:'DM Sans',sans-serif; margin-bottom:12px; }
    .r-contact { font-size:12px; color:#556; font-family:'DM Sans',sans-serif; display:flex; gap:18px; flex-wrap:wrap; padding-bottom:18px; border-bottom:2px solid #C8850A; margin-bottom:22px; }
    .r-sec { margin-bottom:22px; }
    .r-sec-title { font-size:10px; font-weight:800; text-transform:uppercase; letter-spacing:2px; color:#C8850A; margin-bottom:12px; font-family:'DM Sans',sans-serif; }
    .r-summary { font-size:13px; line-height:1.75; color:#333; font-family:'DM Sans',sans-serif; }
    .exp-item { margin-bottom:16px; }
    .exp-top { display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:4px; }
    .exp-role { font-size:15px; font-weight:700; color:#111; font-family:'DM Sans',sans-serif; }
    .exp-dur { font-size:11px; color:#889; font-family:'DM Sans',sans-serif; }
    .exp-co { font-size:12px; color:#556; margin-bottom:7px; font-family:'DM Sans',sans-serif; }
    .exp-bullets { list-style:none; }
    .exp-bullets li { font-size:12.5px; color:#444; padding:2px 0 2px 16px; position:relative; line-height:1.55; font-family:'DM Sans',sans-serif; }
    .exp-bullets li::before { content:'▸'; position:absolute; left:0; color:#C8850A; }
    .edu-item { margin-bottom:10px; }
    .edu-deg { font-size:14px; font-weight:700; color:#111; font-family:'DM Sans',sans-serif; }
    .edu-inst { font-size:12px; color:#556; font-family:'DM Sans',sans-serif; }
    .skills-wrap { display:flex; flex-wrap:wrap; gap:7px; }
    .skill-chip { background:#F5F5F5; border:1px solid #E0E0E0; color:#444; font-size:11px; padding:4px 12px; border-radius:20px; font-family:'DM Sans',sans-serif; }
    
    /* PAYWALL */
    .paywall { background:linear-gradient(135deg,rgba(212,150,15,0.08),rgba(212,150,15,0.03)); border:1px solid rgba(212,150,15,0.25); border-radius:14px; padding:28px; text-align:center; margin-top:28px; }
    .paywall h3 { color:#fff; font-size:20px; margin-bottom:8px; }
    .paywall p { color:#667788; font-size:13px; margin-bottom:20px; line-height:1.6; }
    
    /* FOOTER */
    .footer { text-align:center; padding:40px; color:#334455; font-size:12px; border-top:1px solid #0E1A24; margin-top:40px; }
  `}</style>
);

// ========== LANDING PAGE ==========
function Landing({ onStart, onPro }) {
  const features = [
    { icon: '🤖', title: 'Claude AI Writing', desc: 'State-of-the-art AI writes powerful bullet points, summaries, and headlines tailored to your exact target role.' },
    { icon: '📊', title: 'ATS Optimized', desc: 'Beat applicant tracking systems with keyword-rich content that passes recruiter screening software.' },
    { icon: '⚡', title: 'Ready in 2 Minutes', desc: 'Fill in your details, click generate. Get a professional resume instantly — no design skills needed.' },
    { icon: '🎯', title: 'Role-Targeted', desc: 'Every resume is customized for your specific target job, not a copy-paste template.' },
    { icon: '📄', title: 'Clean Design', desc: 'Professional, minimal layout approved by hiring managers at India\'s top tech companies.' },
    { icon: '🔄', title: 'Regenerate Anytime', desc: 'Not happy with the output? Regenerate with one click until you get the perfect resume.' },
  ];
  return (
    <div>
      <nav className="nav">
        <div className="nav-logo">Resume<span>AI</span></div>
        <button className="btn-gold" onClick={onPro}>Get Pro — ₹15</button>
      </nav>

      <section className="hero">
        <div className="hero-badge">✨ Powered by Claude AI</div>
        <h1>Build a Resume That<br /><em>Gets You Hired</em></h1>
        <p>AI writes your professional summary, bullet points, and skills — ATS-optimized and ready to impress recruiters in minutes.</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-gold" style={{ fontSize: '16px', padding: '14px 36px' }} onClick={onStart}>
            Build My Resume — Free
          </button>
          <button className="btn-outline" style={{ fontSize: '16px', padding: '14px 28px' }} onClick={onPro}>
            View Pro Plan ₹15
          </button>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Why ResumeAI Priyanshu?</h2>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="pricing">
        <h2 className="section-title">Simple Pricing</h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="plan-label">Free</div>
            <div className="price-tag">₹0</div>
            <ul className="pf-list">
              <li className="on">1 AI Resume</li>
              <li className="on">ATS Optimized</li>
              <li className="on">Modern Template</li>
              <li>PDF Download</li>
              <li>Unlimited Resumes</li>
              <li>Cover Letter</li>
            </ul>
            <button className="btn-outline" style={{ width: '100%' }} onClick={onStart}>Start Free</button>
          </div>
          <div className="pricing-card featured">
            <div className="plan-label gold">Pro</div>
            <div className="price-tag">₹15 <small>one-time</small></div>
            <ul className="pf-list">
              <li className="on">Unlimited Resumes</li>
              <li className="on">ATS Optimized</li>
              <li className="on">All Templates</li>
              <li className="on">PDF Download</li>
              <li className="on">Unlimited Resumes</li>
              <li className="on">Cover Letter</li>
            </ul>
            <button className="btn-gold" style={{ width: '100%' }} onClick={onPro}>Get Pro Now</button>
          </div>
        </div>
      </section>
      <div className="footer">© 2026 ResumeAI · Develope by Priyanshu · Made with ❤️ in India</div>
    </div>
  );
}

// ========== BUILDER FORM ==========
function Builder({ formData, onChange, onGenerate, isGenerating, isPro, onPro, freeUsed }) {
  const [step, setStep] = useState(1);
  const STEPS = 3;

  const set = (field, val) => onChange({ ...formData, [field]: val });

  const setExp = (i, field, val) => {
    const arr = [...formData.experience];
    arr[i] = { ...arr[i], [field]: val };
    onChange({ ...formData, experience: arr });
  };

  const setEdu = (i, field, val) => {
    const arr = [...formData.education];
    arr[i] = { ...arr[i], [field]: val };
    onChange({ ...formData, education: arr });
  };

  const canGenerate = isPro || !freeUsed;

  return (
    <div>
      <nav className="nav">
        <div className="nav-logo">Resume<span>AI</span></div>
        {isPro
          ? <div className="badge-pro">⭐ Pro Active</div>
          : <button className="btn-gold" onClick={onPro}>Get Pro — ₹15</button>}
      </nav>
      <div className="builder">
        <h2>Build Your Resume</h2>
        <p style={{ color: '#556677', fontSize: '13px', marginTop: '4px', marginBottom: '4px' }}>Step {step} of {STEPS}</p>
        <div className="step-bar">
          {Array.from({ length: STEPS }, (_, i) => (
            <div key={i} className={`step-seg ${i + 1 < step ? 'done' : i + 1 === step ? 'active' : ''}`} />
          ))}
        </div>

        {step === 1 && (
          <div>
            <div style={{ color: '#C0D0E0', fontWeight: '600', marginBottom: '20px', fontSize: '17px' }}>Personal Information</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" value={formData.name} onChange={e => set('name', e.target.value)} placeholder="Priyanshu" />
              </div>
              <div className="form-group">
                <label className="form-label">Target Role *</label>
                <input className="form-input" value={formData.targetRole} onChange={e => set('targetRole', e.target.value)} placeholder="Full Stack Developer" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" type="email" value={formData.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={formData.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={formData.location} onChange={e => set('location', e.target.value)} placeholder="Lucknow, Uttar Pradesh" />
            </div>
            <div className="form-group">
              <label className="form-label">Key Skills * (comma separated)</label>
              <input className="form-input" value={formData.skills} onChange={e => set('skills', e.target.value)} placeholder="React, Node.js, Python, Django, MySQL, REST APIs" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ color: '#C0D0E0', fontWeight: '600', marginBottom: '20px', fontSize: '17px' }}>Work Experience</div>
            {formData.experience.map((exp, i) => (
              <div className="exp-card" key={i}>
                <div className="exp-card-label">Position {i + 1}</div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <input className="form-input" value={exp.company} onChange={e => setExp(i, 'company', e.target.value)} placeholder="TechCorp India Pvt Ltd" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your Role</label>
                    <input className="form-input" value={exp.role} onChange={e => setExp(i, 'role', e.target.value)} placeholder="Software Developer" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Duration</label>
                  <input className="form-input" value={exp.duration} onChange={e => setExp(i, 'duration', e.target.value)} placeholder="Jan 2023 – Present" />
                </div>
                <div className="form-group">
                  <label className="form-label">What did you do? (AI will improve this)</label>
                  <textarea className="form-input" value={exp.description} onChange={e => setExp(i, 'description', e.target.value)} placeholder="Worked on e-commerce project using React and Node.js. Improved performance by 40%. Managed team of 3 developers..." rows={3} />
                </div>
              </div>
            ))}
            <button className="btn-dashed" onClick={() => onChange({ ...formData, experience: [...formData.experience, { company: '', role: '', duration: '', description: '' }] })}>
              + Add Another Position
            </button>
            <div style={{ marginTop: '20px', padding: '14px', background: '#080E18', borderRadius: '10px', border: '1px dashed #162030' }}>
              <div style={{ color: '#667788', fontSize: '12px' }}>💡 <strong style={{ color: '#889AAA' }}>Tip:</strong> Even basic notes work — AI will rewrite them as strong, ATS-friendly bullet points.</div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ color: '#C0D0E0', fontWeight: '600', marginBottom: '20px', fontSize: '17px' }}>Education & Summary</div>
            {formData.education.map((edu, i) => (
              <div className="exp-card" key={i}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Institution</label>
                    <input className="form-input" value={edu.institution} onChange={e => setEdu(i, 'institution', e.target.value)} placeholder="Maharishi University of IT" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Degree</label>
                    <input className="form-input" value={edu.degree} onChange={e => setEdu(i, 'degree', e.target.value)} placeholder="BCA / B.Tech / MCA" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Year</label>
                  <input className="form-input" value={edu.year} onChange={e => setEdu(i, 'year', e.target.value)} placeholder="2021 – 2024" />
                </div>
              </div>
            ))}
            <div className="form-group" style={{ marginTop: '16px' }}>
              <label className="form-label">Extra Notes for AI (optional)</label>
              <textarea className="form-input" value={formData.summary} onChange={e => set('summary', e.target.value)} placeholder="Any extra info: certifications, freelance work, projects, achievements you want included..." rows={3} />
            </div>
            {!canGenerate && (
              <div className="upgrade-notice">
                <h4>Free Resume Already Used ✓</h4>
                <p>Upgrade to Pro for unlimited resumes, PDF download, and cover letter generation — just ₹15 one time.</p>
                <button className="btn-gold" onClick={onPro}>Unlock Pro — ₹15</button>
              </div>
            )}
          </div>
        )}

        <div className="form-actions">
          {step > 1
            ? <button className="btn-outline" onClick={() => setStep(s => s - 1)}>← Back</button>
            : <div />}
          {step < STEPS
            ? <button className="btn-gold" onClick={() => setStep(s => s + 1)}>Next Step →</button>
            : <button className="btn-gold" onClick={onGenerate} disabled={isGenerating || !canGenerate}>
                {isGenerating ? '⚡ Generating...' : '🤖 Generate Resume'}
              </button>}
        </div>
      </div>
    </div>
  );
}

// ========== RESUME PREVIEW ==========
function Preview({ resume, isPro, onPro, onBack, onRegen }) {
  const handleDownload = () => {
    if (!isPro) { onPro(); return; }
    window.print();
  };
  return (
    <div>
      <nav className="nav">
        <div className="nav-logo">Resume<span>AI</span></div>
        {isPro
          ? <div className="badge-pro">⭐ Pro Active</div>
          : <button className="btn-gold" onClick={onPro}>Get Pro — ₹15</button>}
      </nav>
      <div className="preview-wrap">
        <div className="preview-top">
          <div>
            <h2>Your Resume is Ready! 🎉</h2>
            <p style={{ color: '#667788', fontSize: '13px', marginTop: '5px' }}>AI-generated & ATS optimized</p>
          </div>
          <div className="preview-actions">
            <button className="btn-outline" onClick={onBack}>← Edit</button>
            <button className="btn-outline" onClick={onRegen}>🔄 Regenerate</button>
            <button className="btn-gold" onClick={handleDownload}>
              {isPro ? '⬇ Download PDF' : '🔒 Download (Pro)'}
            </button>
          </div>
        </div>

        <div className="resume-doc">
          <div className="r-name">{resume.name}</div>
          <div className="r-headline">{resume.headline}</div>
          <div className="r-contact">
            {resume.contact?.email && <span>✉ {resume.contact.email}</span>}
            {resume.contact?.phone && <span>📞 {resume.contact.phone}</span>}
            {resume.contact?.location && <span>📍 {resume.contact.location}</span>}
          </div>

          {resume.summary && (
            <div className="r-sec">
              <div className="r-sec-title">Professional Summary</div>
              <p className="r-summary">{resume.summary}</p>
            </div>
          )}

          {resume.experience?.length > 0 && (
            <div className="r-sec">
              <div className="r-sec-title">Work Experience</div>
              {resume.experience.map((exp, i) => (
                <div className="exp-item" key={i}>
                  <div className="exp-top">
                    <span className="exp-role">{exp.role}</span>
                    <span className="exp-dur">{exp.duration}</span>
                  </div>
                  <div className="exp-co">{exp.company}</div>
                  <ul className="exp-bullets">
                    {exp.bullets?.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {resume.education?.length > 0 && (
            <div className="r-sec">
              <div className="r-sec-title">Education</div>
              {resume.education.map((edu, i) => (
                <div className="edu-item" key={i}>
                  <div className="edu-deg">{edu.degree}</div>
                  <div className="edu-inst">{edu.institution} {edu.year && `· ${edu.year}`}</div>
                </div>
              ))}
            </div>
          )}

          {resume.skills?.length > 0 && (
            <div className="r-sec">
              <div className="r-sec-title">Technical Skills</div>
              <div className="skills-wrap">
                {resume.skills.map((s, i) => <span className="skill-chip" key={i}>{s}</span>)}
              </div>
            </div>
          )}
        </div>

        {!isPro && (
          <div className="paywall">
            <h3>🔒 Download as PDF</h3>
            <p>Upgrade to Pro to download your resume as a clean PDF, generate unlimited resumes, and get AI-written cover letters.<br />One-time payment. No subscription.</p>
            <button className="btn-gold" onClick={onPro}>Unlock Pro — ₹15 One Time</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ========== MAIN APP ==========
export default function App() {
  const [view, setView] = useState('landing');
  const [isPro, setIsPro] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resume, setResume] = useState(null);
  const [freeUsed, setFreeUsed] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', location: '',
    targetRole: '', skills: '', summary: '',
    experience: [{ company: '', role: '', duration: '', description: '' }],
    education: [{ institution: '', degree: '', year: '' }],
  });

  useEffect(() => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    document.head.appendChild(s);
    return () => { try { document.head.removeChild(s); } catch (e) {} };
  }, []);

  const handlePayment = (cb) => {
    if (IS_DEMO) {
      const ok = window.confirm(
        '🧪 DEMO MODE\n\nReal Razorpay checkout would open here.\n\nClick OK to simulate ₹15 payment success.\n\n(Replace RAZORPAY_KEY in code with your actual key for production)'
      );
      if (ok) { setIsPro(true); cb?.(); }
      return;
    }
    if (!window.Razorpay) { alert('Payment gateway loading... try again in a moment.'); return; }
    new window.Razorpay({
      key: RAZORPAY_KEY,
      amount: 1500,
      currency: 'INR',
      name: 'ResumeAI Pro',
      description: 'Unlimited Resumes + PDF + Cover Letters',
      handler: (res) => { setIsPro(true); cb?.(); alert('✅ Pro Unlocked! Payment ID: ' + res.razorpay_payment_id); },
      prefill: { name: formData.name, email: formData.email },
      theme: { color: '#D4960F' }
    }).open();
  };

  const generate = async () => {
    if (!formData.name?.trim() || !formData.targetRole?.trim()) {
      alert('Please fill in at least your Name and Target Role to continue!');
      return;
    }
    setIsGenerating(true);
    setView('loading');
    try {
      const prompt = `Generate a professional ATS-optimized resume. Return ONLY a valid JSON object — no markdown, no extra text.

Input:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Location: ${formData.location}
Target Role: ${formData.targetRole}
Skills: ${formData.skills}
Experience: ${JSON.stringify(formData.experience)}
Education: ${JSON.stringify(formData.education)}
Extra notes: ${formData.summary}

Output JSON format (strict):
{
  "name": "",
  "headline": "Job Title | Key Skill | Key Skill",
  "contact": { "email": "", "phone": "", "location": "" },
  "summary": "2-3 sentence compelling professional summary tailored to: ${formData.targetRole}",
  "experience": [
    {
      "company": "",
      "role": "",
      "duration": "",
      "bullets": [
        "Strong action verb + achievement + quantified impact",
        "Strong action verb + achievement + quantified impact",
        "Strong action verb + achievement + quantified impact"
      ]
    }
  ],
  "education": [
    { "institution": "", "degree": "", "year": "" }
  ],
  "skills": ["skill1", "skill2", "skill3", "skill4", "skill5", "skill6", "skill7", "skill8"]
}

Rules: Start every bullet with an action verb. Quantify impact where possible. Tailor summary to target role. Make it impressive and ATS-friendly.`;

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      const data = await res.json();
      const text = data.content.map(i => i.text || '').join('');
      const clean = text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setResume(parsed);
      setFreeUsed(true);
      setView('preview');
    } catch (err) {
      console.error(err);
      alert('Something went wrong generating the resume. Please try again!');
      setView('builder');
    }
    setIsGenerating(false);
  };

  return (
    <div className="app">
      <Styles />
      {view === 'landing' && <Landing onStart={() => setView('builder')} onPro={() => handlePayment()} />}
      {view === 'builder' && <Builder formData={formData} onChange={setFormData} onGenerate={generate} isGenerating={isGenerating} isPro={isPro} onPro={() => handlePayment()} freeUsed={freeUsed} />}
      {view === 'loading' && (
        <div className="loading">
          <div className="spinner" />
          <div style={{ color: '#fff', fontSize: '20px', fontWeight: '600' }}>Crafting Your Resume...</div>
          <div style={{ color: '#556677', fontSize: '14px' }}>Claude AI is writing your perfect resume ✨</div>
        </div>
      )}
      {view === 'preview' && resume && <Preview resume={resume} isPro={isPro} onPro={() => handlePayment()} onBack={() => setView('builder')} onRegen={generate} />}
    </div>
  );
}
