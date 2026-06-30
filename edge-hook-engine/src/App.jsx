import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  STORAGE_KEY, CAT_META, CHIPS, NICHE_CHIPS, TONES, HYPE, SEED,
  pickRandomCatKey, buildPrompt, parseIdea, fallbackIdea, getIntentCards,
} from './lib/data.js';
import { completeWithClaude } from './lib/api.js';

const SETUP_STEPS = ['Niche', 'Voice', 'Format'];
const DEFAULT_SECTIONS = { why: true, beats: false, cta: false };

function Icon({ name, size = 20, className = '' }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', className };
  if (name === 'back') {
    return <svg {...props}><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === 'edit') {
    return (
      <svg {...props}>
        <path d="m14.5 5.5 4 4L8 20H4v-4L14.5 5.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="m13 7 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'copy') {
    return (
      <svg {...props}>
        <rect x="8" y="8" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M5 15.5V7a2 2 0 0 1 2-2h8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'bookmark') {
    return <svg {...props}><path d="M7 5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V21l-5-3.3L7 21V5.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
  }
  if (name === 'spark') {
    return <svg {...props}><path d="M12 3.5 14.5 9l6 2.5-6 2.5L12 20.5 9.5 14l-6-2.5 6-2.5L12 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
  }
  if (name === 'home') {
    return <svg {...props}><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-8.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
  }
  if (name === 'refresh') {
    return <svg {...props}><path d="M20 6v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 18v-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M18.4 10A7 7 0 0 0 6.3 7.6L4 10m16 4-2.3 2.4A7 7 0 0 1 5.6 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === 'search') {
    return <svg {...props}><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
  }
  if (name === 'chevron') {
    return <svg {...props}><path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === 'x') {
    return <svg {...props}><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
  }
  return null;
}

function PhoneShell({ toast, children }) {
  return (
    <div className="app-shell">
      <div className="app-phone">
        {children}
        {toast && <div className="toast">{toast}</div>}
      </div>
    </div>
  );
}

function formatScript(item) {
  return [
    item.hook,
    '',
    'Why it works:',
    item.angle,
    '',
    'Script beats:',
    ...(item.beats || []).map((beat, index) => `${index + 1}. ${beat}`),
    '',
    'CTA:',
    item.cta,
  ].join('\n');
}

function normalizeHook(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function hasSeenHook(hook, seen) {
  const normalized = normalizeHook(hook);
  return !normalized || seen.some((item) => normalizeHook(item) === normalized);
}

const LEGACY_DRAFT_TERMS = [
  'i made $4,000 today and felt absolutely nothing',
  'the hardest part of',
  'most people do not lose',
  'you do not need more motivation',
  'discipline actually gets tested',
  'the real trading test',
  'your next level in',
  'skill is not the edge',
  'is costing you more than you think',
  'beginner mistake nobody catches',
  'before you learn another tactic',
  'a real trading day is not the highlight reel',
  'here is the trading day i almost did not post',
  'most people only post the result',
  'nobody posts this part',
  'sounds smart until it costs',
  'worst trading advice',
  'is not wisdom. it is an incomplete rule',
];

function isLegacyDraft(idea) {
  const hook = normalizeHook(idea?.hook);
  return LEGACY_DRAFT_TERMS.some((term) => hook.includes(normalizeHook(term)));
}

function loadInitial() {
  const base = {
    screen: 'onboarding', category: 'ALL', platform: 'SHORT',
    genCount: 0, saved: [], niche: '', tone: 'nobs', onboarded: false, idea: SEED,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.onboarded) {
        return {
          ...base,
          screen: 'home',
          onboarded: true,
          niche: d.niche || '',
          tone: d.tone || 'nobs',
          platform: d.platform || 'SHORT',
          category: d.category || 'ALL',
          genCount: d.genCount || 0,
          saved: Array.isArray(d.saved) ? d.saved : [],
          idea: d.idea && !isLegacyDraft(d.idea) ? d.idea : SEED,
        };
      }
    }
  } catch (e) { /* ignore */ }
  return base;
}

export default function App() {
  const init = useRef(loadInitial()).current;

  const [screen, setScreen] = useState(init.screen);
  const [setupStep, setSetupStep] = useState(0);
  const [category, setCategory] = useState(init.category);
  const [platform, setPlatform] = useState(init.platform);
  const [loading, setLoading] = useState(false);
  const [loadPhrase, setLoadPhrase] = useState('');
  const [genCount, setGenCount] = useState(init.genCount);
  const [history, setHistory] = useState([]);
  const [saved, setSaved] = useState(init.saved);
  const [toast, setToast] = useState(null);
  const [niche, setNiche] = useState(init.niche);
  const [tone, setTone] = useState(init.tone);
  const [onboarded, setOnboarded] = useState(init.onboarded);
  const [idea, setIdea] = useState(init.idea);
  const [openSections, setOpenSections] = useState(DEFAULT_SECTIONS);
  const [vaultQuery, setVaultQuery] = useState('');
  const [vaultFilter, setVaultFilter] = useState('ALL');

  const hypeRef = useRef(null);
  const toastRef = useRef(null);
  const editPrev = useRef(null);
  const generatedHooksRef = useRef(new Set(
    [init.idea, ...(init.saved || [])]
      .map((item) => normalizeHook(item?.hook))
      .filter(Boolean)
  ));

  const toneChoice = useMemo(() => TONES.find((t) => t.key === tone) || TONES[0], [tone]);
  const meta = CAT_META[idea.catKey] || CAT_META.PSYCH;
  const nicheLabel = niche.trim() ? niche.trim() : 'Set niche';
  const canGoBack = history.length > 0 && !loading;
  const lastSaved = saved[0];
  const topScore = saved.reduce((max, item) => Math.max(max, Number(item.score) || 0), Number(idea.score) || 0);
  const intentCards = useMemo(() => getIntentCards(niche), [niche]);
  const recommendedIntent = intentCards[0];

  const filteredSaved = useMemo(() => {
    const q = vaultQuery.trim().toLowerCase();
    return saved.filter((item) => {
      const matchesFilter = vaultFilter === 'ALL' || item.catKey === vaultFilter;
      const text = `${item.hook} ${item.angle} ${(item.beats || []).join(' ')} ${item.cta}`.toLowerCase();
      return matchesFilter && (!q || text.includes(q));
    });
  }, [saved, vaultQuery, vaultFilter]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        niche, tone, platform, category, onboarded, idea, saved, genCount,
      }));
    } catch (e) { /* ignore */ }
  }, [niche, tone, platform, category, onboarded, idea, saved, genCount]);

  useEffect(() => () => { clearInterval(hypeRef.current); clearTimeout(toastRef.current); }, []);

  const flash = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 1600);
  }, []);

  const writeClipboard = useCallback((text, msg) => {
    try { navigator.clipboard?.writeText(text); } catch (e) { /* ignore */ }
    flash(msg);
  }, [flash]);

  const startHype = useCallback(() => {
    let i = 0;
    setLoadPhrase(HYPE[0]);
    hypeRef.current = setInterval(() => {
      i = (i + 1) % HYPE.length;
      setLoadPhrase(HYPE[i]);
    }, 540);
  }, []);

  const stopHype = useCallback(() => {
    clearInterval(hypeRef.current);
    hypeRef.current = null;
  }, []);

  const openEdit = useCallback(() => {
    editPrev.current = { niche: niche.trim(), tone, platform };
    setSetupStep(0);
    setScreen('onboarding');
  }, [niche, tone, platform]);

  const doGenerate = useCallback(async (skipHistory = false, explicitCat = null) => {
    if (loading) return;
    if (!niche.trim()) { openEdit(); return; }

    const cat = explicitCat || (category === 'ALL' ? pickRandomCatKey() : category);
    const prev = idea;
    const avoidHooks = [
      idea?.hook,
      ...history.map((item) => item?.hook),
      ...saved.map((item) => item?.hook),
      ...Array.from(generatedHooksRef.current),
    ].filter(Boolean);
    if (explicitCat) setCategory(explicitCat);
    setScreen('terminal');
    setLoading(true);
    startHype();

    const minDelay = new Promise((resolve) => setTimeout(resolve, 1100));
    let next = null;
    try {
      const txt = await completeWithClaude(buildPrompt(cat, platform, niche.trim(), tone));
      if (txt) {
        const parsed = parseIdea(txt, cat, platform);
        if (parsed && !hasSeenHook(parsed.hook, avoidHooks)) next = parsed;
      }
    } catch (e) { next = null; }
    await minDelay;

    if (!next) next = fallbackIdea(cat, platform, niche.trim(), avoidHooks, tone);
    stopHype();
    setLoading(false);
    generatedHooksRef.current.add(normalizeHook(next.hook));
    setIdea(next);
    setOpenSections(DEFAULT_SECTIONS);
    setGenCount((count) => count + 1);
    if (!skipHistory) setHistory((items) => [...items, prev]);
  }, [loading, niche, category, idea, history, saved, platform, tone, startHype, stopHype, openEdit]);

  const goBack = useCallback(() => {
    setHistory((items) => {
      if (!items.length) return items;
      const hist = items.slice();
      const prev = hist.pop();
      setIdea(prev);
      setOpenSections(DEFAULT_SECTIONS);
      return hist;
    });
    setLoading(false);
  }, []);

  const finishSetup = useCallback(() => {
    const n = niche.trim();
    if (!n) return;
    const changed = editPrev.current && (
      editPrev.current.niche !== n || editPrev.current.tone !== tone || editPrev.current.platform !== platform
    );
    setNiche(n);
    setOnboarded(true);
    setHistory([]);
    setScreen('home');
    editPrev.current = null;
    if (changed) flash('Profile updated');
  }, [niche, tone, platform, flash]);

  const nextSetupStep = useCallback(() => {
    if (setupStep === 0 && !niche.trim()) return;
    if (setupStep < SETUP_STEPS.length - 1) {
      setSetupStep((step) => step + 1);
      return;
    }
    finishSetup();
  }, [setupStep, niche, finishSetup]);

  const prevSetupStep = useCallback(() => {
    if (setupStep > 0) {
      setSetupStep((step) => step - 1);
    } else if (onboarded) {
      setScreen('home');
    }
  }, [setupStep, onboarded]);

  const toggleSave = useCallback(() => {
    if (saved.some((x) => x.hook === idea.hook)) {
      setSaved((items) => items.filter((x) => x.hook !== idea.hook));
      flash('Removed from vault');
    } else {
      setSaved((items) => [{ ...idea }, ...items]);
      flash('Saved to vault');
    }
  }, [saved, idea, flash]);

  const removeSaved = useCallback((hook) => setSaved((items) => items.filter((x) => x.hook !== hook)), []);
  const copyHook = useCallback((item = idea) => writeClipboard(item.hook, 'Hook copied'), [idea, writeClipboard]);
  const copyFullScript = useCallback((item = idea) => writeClipboard(formatScript(item), 'Full script copied'), [idea, writeClipboard]);
  const openSaved = useCallback((item) => {
    setIdea(item);
    setOpenSections(DEFAULT_SECTIONS);
    setScreen('terminal');
  }, []);
  const toggleSection = useCallback((key) => setOpenSections((value) => ({ ...value, [key]: !value[key] })), []);

  const isCurrentSaved = saved.some((x) => x.hook === idea.hook);
  const setupDisabled = setupStep === 0 && !niche.trim();
  const setupLabel = setupStep < SETUP_STEPS.length - 1 ? 'Continue' : (onboarded ? 'Save profile' : 'Enter EDGE');

  const DetailSection = ({ id, title, children }) => (
    <section className={'detail-section' + (openSections[id] ? ' open' : '')}>
      <button type="button" className="detail-toggle" onClick={() => toggleSection(id)}>
        <span>{title}</span>
        <Icon name="chevron" size={18} className="chevron" />
      </button>
      {openSections[id] && <div className="detail-content">{children}</div>}
    </section>
  );

  if (screen === 'onboarding') {
    return (
      <PhoneShell toast={toast}>
        <main className="onboarding screen">
          <header className="top-row">
            <button className="ghost-icon" type="button" onClick={prevSetupStep} aria-label="Back">
              {(setupStep > 0 || onboarded) && <Icon name="back" size={24} />}
            </button>
            <div className="brand-mark">EDGE</div>
            <button className="text-button" type="button" onClick={() => onboarded ? setScreen('home') : null}>
              {onboarded ? 'Done' : ''}
            </button>
          </header>

          <div className="setup-progress" aria-label="Setup progress">
            {SETUP_STEPS.map((step, index) => (
              <span key={step} className={index <= setupStep ? 'active' : ''} />
            ))}
          </div>

          <section className="onboarding-copy">
            <div className="signal-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="eyebrow">{SETUP_STEPS[setupStep]}</div>
            {setupStep === 0 && (
              <>
                <h1>What do you create about?</h1>
                <p>Give EDGE the lane. The cleaner the niche, the sharper the hooks.</p>
              </>
            )}
            {setupStep === 1 && (
              <>
                <h1>What should it sound like?</h1>
                <p>Choose the voice your audience already trusts from you.</p>
              </>
            )}
            {setupStep === 2 && (
              <>
                <h1>Where is this going first?</h1>
                <p>Pick the default format. You can switch anytime in the hook lab.</p>
              </>
            )}
          </section>

          <section className="form-stack setup-panel" aria-label="Creator setup">
            {setupStep === 0 && (
              <>
                <label className="field-label" htmlFor="niche">Your niche</label>
                <input
                  id="niche"
                  className="premium-input"
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') nextSetupStep(); }}
                  placeholder="Day trading, fitness, SaaS marketing..."
                />
                <div className="pill-grid compact">
                  {NICHE_CHIPS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={'choice-pill' + (niche.trim().toLowerCase() === n.toLowerCase() ? ' active' : '')}
                      onClick={() => setNiche(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </>
            )}

            {setupStep === 1 && (
              <div className="tone-list">
                {TONES.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className={'tone-option' + (tone === t.key ? ' active' : '')}
                    onClick={() => setTone(t.key)}
                  >
                    <span>{t.label}</span>
                    <small>{t.desc}</small>
                  </button>
                ))}
              </div>
            )}

            {setupStep === 2 && (
              <div className="format-list">
                <button type="button" className={platform === 'SHORT' ? 'format-card active' : 'format-card'} onClick={() => setPlatform('SHORT')}>
                  <span>Short-form</span>
                  <strong>Reels, TikTok, Shorts</strong>
                  <small>Fast hooks, tight beats, strong replay value.</small>
                </button>
                <button type="button" className={platform === 'LONG' ? 'format-card active' : 'format-card'} onClick={() => setPlatform('LONG')}>
                  <span>YouTube</span>
                  <strong>Long-form ideas</strong>
                  <small>Stronger setup, broader curiosity, more story structure.</small>
                </button>
              </div>
            )}
          </section>

          <footer className="sticky-action">
            <button className="primary-action" type="button" disabled={setupDisabled} onClick={nextSetupStep}>
              {setupLabel}
            </button>
            <p>Your selections guide the draft. They never lock the app.</p>
          </footer>
        </main>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell toast={toast}>
      <main className="app-frame">
        <header className="app-header">
          <div>
            <div className="brand-mark">EDGE</div>
            <p>Premium hook strategy for creators.</p>
          </div>
          <button className="niche-button" type="button" onClick={openEdit}>
            <span>{nicheLabel}</span>
            <Icon name="edit" size={15} />
          </button>
        </header>

        {screen === 'home' && (
          <section className="home screen-panel">
            <div className="scroll-area home-scroll">
              <section className="home-hero">
                <div className="signal-mark" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="eyebrow">Start here</span>
                <h1>Create your next {nicheLabel} hook.</h1>
                <p>Choose a starting intent below. EDGE will write the hook, explain the angle, and give you script beats to use.</p>
                <div className="start-steps" aria-label="How to use EDGE">
                  <span>1. Pick intent</span>
                  <span>2. Generate</span>
                  <span>3. Copy or save</span>
                </div>
              </section>

              <section className="quick-panel start-panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">{nicheLabel} strategy</span>
                    <h2>Choose a starting point</h2>
                    <p>Tap any card to generate a hook from that angle.</p>
                  </div>
                </div>
                <div className="angle-grid">
                  {intentCards.map((card, index) => (
                    <button key={card.key} type="button" onClick={() => doGenerate(false, card.key)}>
                      <span className="category-dot" style={{ '--tag': card.color }} />
                      <span className="angle-copy">
                        {index === 0 && <em>Recommended</em>}
                        <strong>{card.title}</strong>
                        <small>{card.desc}</small>
                      </span>
                      <span className="generate-chip">Generate</span>
                    </button>
                  ))}
                </div>
              </section>

              <button className="recommended-action" type="button" onClick={() => doGenerate(false, recommendedIntent?.key)}>
                Not sure? Start with {recommendedIntent?.title || 'the recommended angle'}
              </button>

              <section className="metrics-grid" aria-label="Workspace stats">
                <button type="button" className="metric-card" onClick={() => setScreen('saved')}>
                  <span>{saved.length}</span>
                  <small>saved</small>
                </button>
                <button type="button" className="metric-card" onClick={() => setScreen('terminal')}>
                  <span>{String(genCount).padStart(2, '0')}</span>
                  <small>drafted</small>
                </button>
                <button type="button" className="metric-card" onClick={() => setScreen('terminal')}>
                  <span>{topScore || '--'}</span>
                  <small>top score</small>
                </button>
              </section>

              <section className="last-hook-card">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">{lastSaved ? 'Latest save' : 'Current draft'}</span>
                    <h2>{lastSaved ? 'Ready when you need it' : 'Your current hook'}</h2>
                  </div>
                  <button type="button" onClick={() => setScreen(lastSaved ? 'saved' : 'terminal')}>
                    Open
                  </button>
                </div>
                <p>{(lastSaved || idea).hook}</p>
              </section>
            </div>
          </section>
        )}

        {screen === 'terminal' && (
          <section className="engine screen-panel">
            <div className="stats-row">
              <div>
                <span className="eyebrow">Create</span>
                <h2>Build the hook</h2>
                <p className="helper-copy">Pick a format and angle, then tap Generate.</p>
              </div>
              <div className="count-pill">{String(genCount).padStart(2, '0')}</div>
            </div>

            <div className="segmented" role="group" aria-label="Platform">
              <button type="button" className={platform === 'SHORT' ? 'active' : ''} onClick={() => setPlatform('SHORT')}>Short-form</button>
              <button type="button" className={platform === 'LONG' ? 'active' : ''} onClick={() => setPlatform('LONG')}>YouTube</button>
            </div>

            <div className="chip-row" aria-label="Hook angle">
              {CHIPS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={category === c.key ? 'active' : ''}
                  onClick={() => setCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="scroll-area">
              {loading ? (
                <div className="loading-card">
                  <div className="loader-ring"><Icon name="spark" size={30} /></div>
                  <h3>{loadPhrase}</h3>
                  <p>Shaping the hook, angle, beats, and close.</p>
                  <span className="loading-line" />
                </div>
              ) : (
                <article className="idea-card">
                  <div className="idea-meta">
                    <span className="category-tag" style={{ '--tag': meta.color }}>{meta.label}</span>
                    <span>{(idea.format || '').toUpperCase()} / {idea.duration}</span>
                    <strong>{idea.score}</strong>
                  </div>

                  <h1>{idea.hook}</h1>

                  <div className="primary-copy-row">
                    <button type="button" className="secondary-action filled" onClick={() => copyHook()}>
                      <Icon name="copy" size={18} />
                      Copy hook
                    </button>
                    <button type="button" className={isCurrentSaved ? 'secondary-action saved' : 'secondary-action'} onClick={toggleSave}>
                      <Icon name="bookmark" size={18} />
                      {isCurrentSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <div className="detail-stack">
                    <DetailSection id="why" title="Why it works">
                      <p>{idea.angle}</p>
                    </DetailSection>

                    <DetailSection id="beats" title="Script beats">
                      {(idea.beats || []).map((beat, i) => (
                        <div className="beat-row" key={i}>
                          <small>{String(i + 1).padStart(2, '0')}</small>
                          <p>{beat}</p>
                        </div>
                      ))}
                    </DetailSection>

                    <DetailSection id="cta" title="Closing CTA">
                      <p>{idea.cta}</p>
                    </DetailSection>
                  </div>

                  <div className="utility-grid">
                    <button type="button" className="secondary-action" onClick={() => copyFullScript()}>
                      <Icon name="copy" size={17} />
                      Copy script
                    </button>
                    <button type="button" className="secondary-action" onClick={() => doGenerate(false)}>
                      <Icon name="refresh" size={17} />
                      New angle
                    </button>
                  </div>
                </article>
              )}
            </div>

            <footer className="generate-bar">
              <button className="back-action" type="button" disabled={!canGoBack} onClick={goBack} aria-label="Previous hook">
                <Icon name="back" size={22} />
              </button>
              <button className="primary-action" type="button" disabled={loading} onClick={() => doGenerate(false)}>
                {loading ? 'Generating...' : 'Generate hook'}
              </button>
            </footer>
          </section>
        )}

        {screen === 'saved' && (
          <section className="vault screen-panel">
            <div className="stats-row">
              <div>
                <span className="eyebrow">Vault</span>
                <h2>Saved hooks</h2>
              </div>
              <div className="count-pill">{saved.length}</div>
            </div>

            <div className="vault-tools">
              <label className="search-field">
                <Icon name="search" size={17} />
                <input value={vaultQuery} onChange={(e) => setVaultQuery(e.target.value)} placeholder="Search hooks" />
              </label>
              <div className="chip-row compact" aria-label="Vault filter">
                {CHIPS.map((c) => (
                  <button key={c.key} type="button" className={vaultFilter === c.key ? 'active' : ''} onClick={() => setVaultFilter(c.key)}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="scroll-area vault-list">
              {saved.length === 0 ? (
                <div className="empty-state">
                  <Icon name="bookmark" size={34} />
                  <h3>Your vault is empty</h3>
                  <p>Save your strongest hooks from the lab and they will collect here for later.</p>
                </div>
              ) : filteredSaved.length === 0 ? (
                <div className="empty-state small">
                  <Icon name="search" size={30} />
                  <h3>No matches</h3>
                  <p>Try another word or switch the angle filter.</p>
                </div>
              ) : (
                filteredSaved.map((s, i) => {
                  const savedMeta = CAT_META[s.catKey] || CAT_META.PSYCH;
                  return (
                    <article className="saved-card" key={s.hook + i}>
                      <div className="idea-meta">
                        <span className="category-tag" style={{ '--tag': savedMeta.color }}>{savedMeta.label}</span>
                        <span>{(s.format || '').toUpperCase()} / {s.duration}</span>
                        <button type="button" onClick={() => removeSaved(s.hook)} aria-label="Remove saved hook">
                          <Icon name="x" size={18} />
                        </button>
                      </div>
                      <h3>{s.hook}</h3>
                      <div className="saved-actions">
                        <button type="button" onClick={() => openSaved(s)}>Open</button>
                        <button type="button" onClick={() => copyHook(s)}>Copy hook</button>
                        <button type="button" onClick={() => copyFullScript(s)}>Copy script</button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        )}

        <nav className="bottom-nav" aria-label="Main navigation">
          <button type="button" className={screen === 'home' ? 'active' : ''} onClick={() => setScreen('home')}>
            <Icon name="home" size={20} />
            <span>Start</span>
          </button>
          <button type="button" className={screen === 'terminal' ? 'active' : ''} onClick={() => setScreen('terminal')}>
            <Icon name="spark" size={20} />
            <span>Create</span>
          </button>
          <button type="button" className={screen === 'saved' ? 'active' : ''} onClick={() => setScreen('saved')}>
            <Icon name="bookmark" size={20} />
            <span>{saved.length ? `Vault ${saved.length}` : 'Vault'}</span>
          </button>
        </nav>
      </main>
    </PhoneShell>
  );
}
