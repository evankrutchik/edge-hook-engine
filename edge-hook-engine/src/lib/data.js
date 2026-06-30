// ── EDGE — content data, prompt building, parsing & fallback library ──

export const STORAGE_KEY = 'edge_app_v1';

export const CAT_META = {
  PSYCH:  { label: 'PSYCHOLOGY',  color: '#1FB85A' },
  ROOKIE: { label: 'ROOKIE FIX',  color: '#FF7A2F' },
  LIFE:   { label: 'A DAY IN',    color: '#2E6BFF' },
  MYTH:   { label: 'MYTH BUST',   color: '#FF4FA3' },
  ALL:    { label: 'ALL',         color: '#C2F23C' },
};

export const ANGLE_DESC = {
  PSYCH:  'the mindset, psychology, emotional discipline, or habits behind doing well in this niche',
  ROOKIE: 'a specific, common beginner mistake in this niche and exactly how to fix it',
  LIFE:   'an authentic, behind-the-scenes "day in the life" angle for someone in this niche',
  MYTH:   'busting a popular myth, misconception, or bad take in this niche',
};

export const CHIPS = [
  { key: 'ALL',    label: 'ALL' },
  { key: 'PSYCH',  label: 'PSYCH' },
  { key: 'ROOKIE', label: 'ROOKIE' },
  { key: 'LIFE',   label: 'LIFE' },
  { key: 'MYTH',   label: 'MYTH' },
];

export const NICHE_CHIPS = [
  'Day Trading', 'Personal Finance', 'Fitness', 'Real Estate', 'Cooking',
  'Tech & AI', 'Beauty', 'Gaming', 'Travel', 'Small Business',
];

export const TONES = [
  { key: 'nobs',      label: 'No-BS expert',     desc: 'Direct, contrarian, no fluff',   prompt: 'a no-BS, genuinely expert mentor — direct, a little contrarian, calm, never hypey or scammy, no get-rich-quick energy' },
  { key: 'relatable', label: 'Relatable & real', desc: 'Honest, warm, in the trenches',  prompt: 'a relatable creator sharing the real, unfiltered journey — warm, honest, a little self-deprecating' },
  { key: 'hype',      label: 'High-energy',      desc: 'Punchy, fast, motivating',       prompt: 'a high-energy, hype creator — punchy, fast, exciting and motivating, but never scammy' },
  { key: 'teacher',   label: 'Calm educator',    desc: 'Clear, simple, trustworthy',     prompt: 'a calm, clear educator who makes complex things simple and builds trust' },
];

export const HYPE = ['Finding the clean angle', 'Writing the opener', 'Tightening the beats', 'Shaping the close'];

const INTENT_PRESETS = [
  {
    match: /trad|stock|invest|forex|crypto|option|futures|ticker|chart/,
    label: 'trading',
    cards: {
      PSYCH: { title: 'Trading psychology', desc: 'Discipline, patience, tilt, and emotional control.' },
      ROOKIE: { title: 'Beginner trade traps', desc: 'The costly habits new traders repeat.' },
      LIFE: { title: 'A real trading day', desc: 'Routine, prep, waiting, and execution.' },
      MYTH: { title: 'Trading myths', desc: 'Bad advice, false beliefs, and market misconceptions.' },
    },
  },
  {
    match: /finance|money|budget|wealth|credit|saving|debt/,
    label: 'finance',
    cards: {
      PSYCH: { title: 'Money mindset', desc: 'Behavior, discipline, fear, and delayed gratification.' },
      ROOKIE: { title: 'Beginner money mistakes', desc: 'The small habits that quietly drain progress.' },
      LIFE: { title: 'Real finance routine', desc: 'Budgeting, tracking, planning, and decision-making.' },
      MYTH: { title: 'Finance myths', desc: 'Common money takes that sound smart but fail.' },
    },
  },
  {
    match: /fit|gym|workout|health|weight|muscle|nutrition/,
    label: 'fitness',
    cards: {
      PSYCH: { title: 'Fitness mindset', desc: 'Consistency, identity, motivation, and discipline.' },
      ROOKIE: { title: 'Beginner form fixes', desc: 'Training errors that slow results or cause setbacks.' },
      LIFE: { title: 'A real training day', desc: 'Meals, workouts, recovery, and habit structure.' },
      MYTH: { title: 'Fitness myths', desc: 'Bad gym advice, diet myths, and fake shortcuts.' },
    },
  },
  {
    match: /real estate|realtor|property|mortgage|home|rental/,
    label: 'real estate',
    cards: {
      PSYCH: { title: 'Buyer psychology', desc: 'Trust, urgency, fear, and decision triggers.' },
      ROOKIE: { title: 'First-time buyer mistakes', desc: 'The errors clients make before they know better.' },
      LIFE: { title: 'A real agent day', desc: 'Showings, calls, follow-ups, and behind-the-scenes work.' },
      MYTH: { title: 'Real estate myths', desc: 'Market beliefs and bad advice worth challenging.' },
    },
  },
  {
    match: /cook|food|recipe|chef|baking|meal/,
    label: 'cooking',
    cards: {
      PSYCH: { title: 'Kitchen confidence', desc: 'Taste, timing, fear, and getting comfortable cooking.' },
      ROOKIE: { title: 'Cooking mistakes', desc: 'Simple errors that ruin flavor, texture, or timing.' },
      LIFE: { title: 'A real kitchen day', desc: 'Prep, cooking flow, cleanup, and practical meals.' },
      MYTH: { title: 'Food myths', desc: 'Common cooking beliefs that need a better explanation.' },
    },
  },
  {
    match: /tech|ai|software|code|app|saas|startup/,
    label: 'tech',
    cards: {
      PSYCH: { title: 'Builder psychology', desc: 'Focus, speed, taste, and shipping through uncertainty.' },
      ROOKIE: { title: 'Beginner tech mistakes', desc: 'Bad assumptions, bloated builds, and avoidable friction.' },
      LIFE: { title: 'A real build day', desc: 'Planning, testing, iteration, and shipping decisions.' },
      MYTH: { title: 'Tech myths', desc: 'Overhyped tools, AI takes, and product misconceptions.' },
    },
  },
  {
    match: /beauty|makeup|skin|hair|fashion|style/,
    label: 'beauty',
    cards: {
      PSYCH: { title: 'Beauty confidence', desc: 'Identity, self-expression, and trust-building.' },
      ROOKIE: { title: 'Beginner routine fixes', desc: 'Common product, technique, and order mistakes.' },
      LIFE: { title: 'A real routine day', desc: 'Prep, product choices, touch-ups, and honest results.' },
      MYTH: { title: 'Beauty myths', desc: 'Trends, product claims, and advice worth questioning.' },
    },
  },
  {
    match: /game|gaming|stream|twitch|esport/,
    label: 'gaming',
    cards: {
      PSYCH: { title: 'Player psychology', desc: 'Tilt, confidence, patience, and decision-making.' },
      ROOKIE: { title: 'Beginner gameplay mistakes', desc: 'The habits that keep players stuck.' },
      LIFE: { title: 'A real creator session', desc: 'Practice, recording, edits, wins, and losses.' },
      MYTH: { title: 'Gaming myths', desc: 'Common takes about skill, gear, and improvement.' },
    },
  },
  {
    match: /travel|trip|hotel|flight|nomad|vacation/,
    label: 'travel',
    cards: {
      PSYCH: { title: 'Travel psychology', desc: 'Desire, fear, planning stress, and discovery.' },
      ROOKIE: { title: 'Travel mistakes', desc: 'Planning errors that cost time, money, or comfort.' },
      LIFE: { title: 'A real travel day', desc: 'Transit, logistics, food, moments, and reality.' },
      MYTH: { title: 'Travel myths', desc: 'Destination hype, budget myths, and bad advice.' },
    },
  },
  {
    match: /business|entrepreneur|agency|sales|marketing|brand/,
    label: 'business',
    cards: {
      PSYCH: { title: 'Founder psychology', desc: 'Focus, confidence, risk, and decision fatigue.' },
      ROOKIE: { title: 'Business mistakes', desc: 'Early errors in offers, sales, pricing, and execution.' },
      LIFE: { title: 'A real workday', desc: 'Calls, delivery, follow-ups, and the unglamorous parts.' },
      MYTH: { title: 'Business myths', desc: 'Bad startup advice and social media business takes.' },
    },
  },
];

export function getIntentCards(niche) {
  const raw = (niche || '').trim();
  const normalized = raw.toLowerCase();
  const preset = INTENT_PRESETS.find((item) => item.match.test(normalized));
  const subject = preset?.label || raw || 'your niche';
  const fallback = {
    PSYCH: { title: `${subject} mindset`, desc: 'Beliefs, habits, discipline, and emotional triggers.' },
    ROOKIE: { title: `${subject} mistakes`, desc: 'Beginner errors your audience wants to avoid.' },
    LIFE: { title: `A real ${subject} day`, desc: 'Behind-the-scenes moments that build trust.' },
    MYTH: { title: `${subject} myths`, desc: 'Common misconceptions worth challenging.' },
  };
  const cards = preset?.cards || fallback;
  return ['PSYCH', 'ROOKIE', 'LIFE', 'MYTH'].map((key) => ({
    key,
    ...cards[key],
    color: CAT_META[key].color,
  }));
}

export const BANK = {
  PSYCH: [
    { hook: "I made $4,000 today and felt absolutely nothing. That's the entire goal.",
      score: 94,
      angle: "Leads with a flex, then subverts it — viewers expect celebration and get cold discipline, which forces them to keep watching.",
      beats: ["Open mid-scene, calm, closing the laptop. No music drop.","'If a green day still gives you a dopamine hit, you're gambling.'","Highs and lows run on the same circuit — kill both or they'll kill your account.","Show the boring process: planned size, planned exit, done by 10am.","'Boredom is the price of consistency. I got bored years ago.'"],
      cta: "Comment 'BORING' if you're ready to trade like it's a job, not a casino." },
    { hook: "Your strategy isn't broken. Your patience is.",
      score: 91,
      angle: "Reframes losses as a discipline problem instead of a system problem — uncomfortable and true, so people stay to defend or fix themselves.",
      beats: ["Show a clean chart with your exact setup highlighted.","'You took the trade three candles early. Again.'","Most blown accounts aren't bad strategies — they're good strategies run by an impatient person.","The drill: you may only enter after the candle closes. 30 days, no exceptions.","'Master waiting and you beat 90% of people with better tools.'"],
      cta: "Save this and reread it before your next session." },
    { hook: "The most profitable thing I do all day is nothing.",
      score: 89,
      angle: "A direct contradiction of hustle culture — the pattern interrupt is the whole hook.",
      beats: ["Time-lapse of you sitting, watching, not clicking.","'No setup, no trade. That's not laziness, that's the edge.'","Overtrading is how good traders donate money to patient ones.","Count: 6 trades last week. 6. All A+ setups.","'Sitting on your hands is a skill. Build it.'"],
      cta: "How many trades did YOU take today? Be honest in the comments." },
  ],
  ROOKIE: [
    { hook: "If you're still moving your stop loss, you don't have a strategy — you have a prayer.",
      score: 93,
      angle: "Names the single most common account-killer in one stinging line; viewers self-identify and need the fix.",
      beats: ["'You set a stop. Price came for it. You moved it. Be honest.'","Every time you move a stop you're saying the market is wrong and you're right.","The market does not care about your entry price.","Fix: the stop goes in WITH the entry and it does not move. Ever.","'A small loss you planned beats a big loss you hoped out of.'"],
      cta: "Drop your worst stop-loss story below. We've all got one." },
    { hook: "I lost $11k in my first year so you can skip the tuition.",
      score: 90,
      angle: "Vulnerable + generous framing buys instant trust, then delivers a concrete lesson list people screenshot.",
      beats: ["'Here's exactly what that $11k bought me.'","Mistake 1: position sizing off vibes instead of a fixed % of account.","Mistake 2: revenge trading after a red morning.","Mistake 3: no journal, so I repeated the same loss for months.","'You can pay with money or pay attention. Pick one.'"],
      cta: "Follow so the next one costs you $0." },
    { hook: "Nobody blows their account on one trade. They blow it on 'just one more'.",
      score: 88,
      angle: "Reframes blowups as a behavior loop, not a single event — relatable to anyone who's overtraded.",
      beats: ["Show the spiral: small loss, 'make it back', bigger size, bigger loss.","The market didn't take your account. The 4th trade did.","Hard rule: 2 losses and the platform closes for the day.","Set a daily max loss and let it babysit your worst self.","'Discipline is just decisions you made before you got emotional.'"],
      cta: "What's your daily max-loss rule? Comment it to make it real." },
  ],
  LIFE: [
    { hook: "9:28am. Coffee's cold, charts are loading, and I'll probably take zero trades today.",
      score: 88,
      angle: "Subverts the lambo/lifestyle-trader trope with boring reality — the authenticity is the hook.",
      beats: ["Real desk, real morning, no Dubai balcony.","Pre-market routine: levels marked, alerts set, news checked.","'90% of my edge is being ready and then being patient.'","Most days the right play is to sit on my hands.","'Boring is profitable. Exciting is expensive.'"],
      cta: "Follow for the un-sexy version of this job." },
    { hook: "A day in my life as a 'full-time trader': I traded for 14 minutes.",
      score: 87,
      angle: "The number does the work — it's so low it stops the scroll and reframes what the job actually is.",
      beats: ["Timestamp the day: up at 7, done before 11.","The 14 minutes were two setups I'd waited all week for.","Rest of the day: gym, journal, study old charts.","'The screen time isn't the work. The waiting is.'","Show the P&L — quietly green, no confetti."],
      cta: "Comment what you THOUGHT this job looked like." },
    { hook: "Everyone shows the wins. Here's the random Tuesday nobody posts.",
      score: 86,
      angle: "Promises the hidden, unglamorous truth — curiosity gap plus anti-highlight-reel honesty.",
      beats: ["No trades by lunch, market's chop, I'm bored.","Resisting the urge to force something just for content.","Journaling a setup that almost triggered but didn't.","'Flat days are wins. You kept your money.'","End: close laptop, go for a walk. That's the day."],
      cta: "Save this for the days the market gives you nothing." },
  ],
  MYTH: [
    { hook: "'Trading is just gambling.' Cool — name a casino that lets you set a stop loss.",
      score: 90,
      angle: "Flips a common dismissal back on the critic with a sharp logical jab; provokes comments from both sides.",
      beats: ["Gamblers play negative expectancy by design. Traders can build positive.","Casino: fixed odds against you. Market: you choose your risk-to-reward.","A gambler can't fold a losing hand mid-deal. You can cut a trade in one click.","Is it gambling with no plan and no risk control? Yes — so don't trade like that.","'It's only gambling if you trade like a gambler.'"],
      cta: "Tag someone who still says this." },
    { hook: "'You need $25k to start trading.' Wrong — and the real rule is dumber than that.",
      score: 89,
      angle: "Corrects a widespread myth and teases a specific rule, opening a curiosity gap.",
      beats: ["The $25k figure is the PDT rule for a specific account type — not a starting requirement.","You can learn and trade small with far less.","The real bottleneck isn't capital, it's a tested process.","Blowing $25k with no plan is worse than learning on $500.","'Earn the right to size up. Don't buy it.'"],
      cta: "Comment your starting number — no judgment." },
    { hook: "'Indicators are useless.' They are — if you stack nine of them on one chart.",
      score: 87,
      angle: "Agrees, then twists — disarms the hardliners and the indicator-addicts at once.",
      beats: ["Show a chart buried under 9 indicators. Unreadable.","Indicators don't predict. They describe what already happened.","Pick one or two that match how you actually trade.","Price and volume first. Everything else is a footnote.","'A clean chart beats a Christmas tree.'"],
      cta: "How many indicators are on YOUR chart right now? Be honest." },
  ],
};

export const SEED = {
  catKey: 'PSYCH',
  hook: "I wanted to chase this candle so bad. I didn't, and that was the trade.",
  score: 93,
  format: 'Reel / Short', duration: '20–40s',
  angle: "It starts at the exact urge most traders feel but rarely show, which makes the discipline feel lived instead of preached.",
  beats: [
    "Show a clean chart with the candle already extended.",
    "Say: \"This is where I used to click just because I felt late.\"",
    "Point to the planned entry and explain why the trade was already gone.",
    "Say: \"A missed move is annoying. Chasing it is expensive.\"",
    "Show the journal note or skipped setup screenshot.",
    "End with the decision: no click, no damage.",
  ],
  cta: "Save this for the next time the chart starts pulling you in.",
};

// ── helpers ──
export const platLabel = (p) => (p === 'LONG' ? 'YouTube long-form' : 'TikTok / Reels / Shorts');
export const formatFor = (p) => (p === 'LONG' ? 'YouTube' : 'Reel / Short');
export const durationFor = (p) => (p === 'LONG' ? '8–14 min' : '20–40s');
export const tonePrompt = (k) => { const t = TONES.find((x) => x.key === k); return t ? t.prompt : TONES[0].prompt; };

export function pickRandomCatKey() {
  const keys = ['PSYCH', 'ROOKIE', 'LIFE', 'MYTH'];
  return keys[Math.floor(Math.random() * keys.length)];
}

export function buildPrompt(cat, plat, niche, tone) {
  return `You write short-form scripts for creators. The goal is not polished ad copy. The goal is a line that sounds like a real person caught in a real moment.

Creator's niche: ${niche}
Creator's on-camera persona: ${tonePrompt(tone)}
Content angle for THIS idea: ${ANGLE_DESC[cat]}
Platform: ${platLabel(plat)}

Return ONLY valid minified JSON (no markdown, no commentary) with EXACTLY this shape:
{"hook":"one spoken opening line in the creator's voice, max 110 chars","format":"${formatFor(plat)}","duration":"${durationFor(plat)}","score":<integer 80-97 = estimated hook strength>,"angle":"one sentence explaining why a viewer would keep watching","beats":["5 to 6 short, concrete script beats - mix exact lines to say with actions to show"],"cta":"a natural closing line in the creator's voice"}

Quality bar:
- Make it feel freshly written for this exact creator, not like a template.
- Use one concrete scene, mistake, belief, number, routine, or proof moment from "${niche}".
- Write like someone talking on camera, not a copywriter explaining a lesson.
- First-person is good when it makes the hook feel more honest.
- If the hook could fit any niche after changing one word, reject it and write a more specific one.
- The script beats must be practical enough to film today.
- Avoid recycled examples, generic advice, fake vulnerability, and vague motivational language.
- Avoid AI-sounding phrases like "unlock your potential", "game changer", "the real test", "here is the secret", "nobody talks about", "most people do not realize", and "discipline gets tested".

The hook must be specific to "${niche}" and sound exactly like the persona. No hashtags. No emojis unless one genuinely lands.`;
}

export function parseIdea(txt, cat, plat) {
  try {
    let s = String(txt).trim().replace(/```json/gi, '').replace(/```/g, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    const o = JSON.parse(s);
    if (!o || typeof o.hook !== 'string' || !Array.isArray(o.beats) || o.beats.length < 3) return null;
    let score = parseInt(o.score, 10);
    if (!(score >= 70 && score <= 99)) score = 88 + Math.floor(Math.random() * 8);
    return {
      catKey: cat,
      hook: o.hook.trim(),
      score,
      format: typeof o.format === 'string' ? o.format : formatFor(plat),
      duration: typeof o.duration === 'string' ? o.duration : durationFor(plat),
      angle: typeof o.angle === 'string' ? o.angle : '',
      beats: o.beats.slice(0, 6).map((x) => String(x)),
      cta: typeof o.cta === 'string' ? o.cta : '',
    };
  } catch (e) { return null; }
}

function genericFallback(cat, niche, plat, tone) {
  return generateIdea(cat, plat, niche, tone);
}

const TRADING_PROFILE = {
  subject: 'trading',
  person: 'trader',
  scenes: ['pre-market levels on the screen', 'a clean chart with one level marked', 'your hand off the mouse while price moves', 'a journal page next to the keyboard', 'the platform closed after two losses'],
  proof: ['the planned entry, stop, and target written before the trade', 'a screenshot of the setup you skipped', 'a journal note showing the rule you followed', 'the alert that triggered before you clicked', 'a flat day where you protected your account'],
  psych: [
    { trigger: 'price runs without you', skill: 'not chasing the candle', cost: 'turning one missed trade into three bad ones', rule: 'if the candle is already extended, your job is to watch, not rescue the move' },
    { trigger: 'a green morning makes you feel invincible', skill: 'stopping while your brain still wants more', cost: 'giving back the money you already earned', rule: 'after a planned win, walk away for ten minutes before you decide anything' },
    { trigger: 'a loss feels personal', skill: 'taking the next setup only if it still meets the plan', cost: 'revenge sizing your way into a bigger hole', rule: 'two losses means the platform closes, even if the next candle looks perfect' },
    { trigger: 'the setup is almost there', skill: 'waiting for confirmation', cost: 'paying for entries that were never actually valid', rule: 'no close, no trade, no exceptions' },
  ],
  mistakes: [
    { name: 'moving the stop after entry', damage: 'turns a planned loss into an emotional negotiation', fix: 'place the stop with the entry and do not touch it unless the original plan says to' },
    { name: 'sizing up after a red trade', damage: 'makes the next decision about ego instead of edge', fix: 'cut size in half after a loss, or stop for the session' },
    { name: 'entering before the candle closes', damage: 'gets you into trades your own rules would have rejected', fix: 'wait for the close, then decide from the finished candle' },
    { name: 'taking trades because the chart is moving', damage: 'confuses activity with opportunity', fix: 'write the setup name before you enter; if it has no name, it is not a setup' },
    { name: 'changing strategies every red week', damage: 'prevents you from collecting enough data to know what works', fix: 'test one setup for 30 sessions before touching anything else' },
  ],
  days: [
    { frame: 'the day I took zero trades', moment: 'levels were marked, alerts were set, and nothing met the plan', lesson: 'flat is a result when the market is messy' },
    { frame: 'the 14-minute trading day', moment: 'two alerts, one valid setup, one planned exit', lesson: 'screen time is not the same as quality decision-making' },
    { frame: 'the random Tuesday nobody posts', moment: 'chop all morning, one near-entry, no click', lesson: 'protecting capital is still doing the job' },
    { frame: 'the morning after a red day', moment: 'smaller size, fewer trades, written rules beside the laptop', lesson: 'recovery starts with lower emotional load' },
  ],
  myths: [
    { claim: 'Trading is just gambling', truth: 'it becomes gambling when the risk is undefined and the rules change mid-trade' },
    { claim: 'You need a perfect strategy', truth: 'a decent setup with consistent risk control beats a perfect setup you cannot follow' },
    { claim: 'More trades means more opportunity', truth: 'most traders lose money in the extra trades they did not plan for' },
    { claim: 'Indicators tell you what happens next', truth: 'they describe context; your risk plan decides whether the trade is worth taking' },
    { claim: 'You need a huge account to learn', truth: 'size magnifies behavior, so bad habits get more expensive before they get smarter' },
  ],
};

function randomIndex(max) {
  if (max <= 1) return 0;
  try {
    const cryptoObj = globalThis.crypto;
    if (cryptoObj?.getRandomValues) {
      const values = new Uint32Array(1);
      cryptoObj.getRandomValues(values);
      return values[0] % max;
    }
  } catch (e) { /* ignore */ }
  return Math.floor(Math.random() * max);
}

function pick(items) {
  return items[randomIndex(items.length)];
}

function score() {
  return 86 + randomIndex(11);
}

function cleanSubject(niche) {
  return (niche || '').trim() || 'your niche';
}

function profileFor(niche) {
  const subject = cleanSubject(niche);
  if (/trad|stock|invest|forex|crypto|option|futures|ticker|chart/i.test(subject)) return TRADING_PROFILE;
  return {
    subject,
    person: 'creator',
    scenes: [`your ${subject} workspace`, `a real example from ${subject}`, `the note you wish you had earlier`, `the messy part of ${subject} nobody posts`, `a before-and-after moment from ${subject}`],
    proof: [`the exact decision point most beginners miss`, `one small result people can see`, `a mistake you can show on screen`, `the simple checklist you actually use`, `the moment where the advice becomes practical`],
    psych: [
      { trigger: 'progress feels slow', skill: 'staying consistent after the exciting part wears off', cost: 'quitting right before the lesson compounds', rule: 'track one repeatable action before you chase a bigger result' },
      { trigger: 'everyone online looks ahead of you', skill: 'separating comparison from useful feedback', cost: 'copying someone else before you understand your own problem', rule: 'steal the principle, not the exact move' },
      { trigger: 'you want the advanced tactic first', skill: 'mastering the simple foundation', cost: 'building complexity on top of weak basics', rule: 'if you cannot explain the basic version, you are not ready to optimize it' },
      { trigger: 'one bad result makes you question everything', skill: 'reviewing the process before changing the plan', cost: 'resetting too early and never collecting real data', rule: 'do not change the system until you know what actually failed' },
    ],
    mistakes: [
      { name: 'copying advanced advice too early', damage: 'creates complexity before the foundation is stable', fix: 'master the plain version first, then add nuance' },
      { name: 'measuring the wrong thing', damage: 'makes you feel busy while the real result does not move', fix: 'track the one action that actually creates progress' },
      { name: 'switching methods every time it gets boring', damage: 'keeps you from staying long enough to improve', fix: 'commit to one method for a fixed number of reps before judging it' },
      { name: 'hiding the messy part', damage: 'makes your content less believable and less useful', fix: 'show the mistake, the correction, and the result in one sequence' },
    ],
    days: [
      { frame: `a real day in ${subject}`, moment: 'mostly prep, small decisions, and one useful lesson', lesson: 'the unglamorous parts are usually where trust is built' },
      { frame: `the part of ${subject} nobody sees`, moment: 'the reset, the note-taking, the failed first attempt', lesson: 'showing the process makes the result believable' },
      { frame: `the day ${subject} did not go to plan`, moment: 'one mistake, one adjustment, one cleaner second attempt', lesson: 'people trust the creator who can explain the correction' },
      { frame: `a quiet ${subject} workday`, moment: 'no big breakthrough, just the repeatable work', lesson: 'consistency becomes content when you show the details' },
    ],
    myths: [
      { claim: `${subject} is all about talent`, truth: 'the repeatable process matters more than the impressive moment' },
      { claim: `You need expensive tools for ${subject}`, truth: 'better tools help after the basics are already working' },
      { claim: `You have to be naturally confident to win at ${subject}`, truth: 'confidence comes from reps you can review, not from pretending' },
      { claim: `There is one perfect way to do ${subject}`, truth: 'the best method is the one you can repeat and measure' },
    ],
  };
}

function isTradingProfile(profile) {
  return profile.subject === 'trading';
}

function tradingHooksFor(cat, picked) {
  if (cat === 'PSYCH') {
    if (picked.trigger.includes('price runs')) {
      return [
        `I wanted to chase this candle so bad. I didn't, and that was the trade.`,
        `I missed the move. Now the trade is not doing something stupid.`,
        `A missed candle is annoying. Chasing it is expensive.`,
        `This candle ran without me. Old me would have clicked anyway.`,
      ];
    }
    if (picked.trigger.includes('green morning')) {
      return [
        `I was green by 9:47 and still wanted another trade. That's the trap.`,
        `The dangerous part is not being red. It is being green and wanting more.`,
        `Today the win was closing the platform while I still wanted to click.`,
        `I made the money. Then I had to survive the urge to give it back.`,
      ];
    }
    if (picked.trigger.includes('loss feels personal')) {
      return [
        `The loss was fine. My reaction to the loss was the problem.`,
        `I took the red trade. Now the job is not turning it into a red day.`,
        `The market did not insult me. It just hit my stop.`,
        `This is where revenge trading starts looking like "confidence."`,
      ];
    }
    return [
      `This setup was almost there. I clicked anyway. That was the lesson.`,
      `If the candle has not closed, I do not have a signal yet.`,
      `I wanted to be early. Really, I was just guessing.`,
      `No close, no trade. I keep this rule because I know myself.`,
    ];
  }

  if (cat === 'ROOKIE') {
    if (picked.name.includes('moving the stop')) {
      return [
        `I used to move my stop and call it "giving it room." It was just denial.`,
        `Moving the stop after entry is not risk management. It is bargaining.`,
        `The second I move my stop, I am no longer trading my plan.`,
        `I did not need a wider stop. I needed to accept the loss.`,
      ];
    }
    if (picked.name.includes('sizing up')) {
      return [
        `Revenge sizing feels logical for about eight seconds.`,
        `Sizing up after a red trade is how one mistake becomes the whole day.`,
        `I used to make the next trade bigger because my ego was loud.`,
        `After a loss, bigger size is not confidence. It is pressure.`,
      ];
    }
    if (picked.name.includes('candle closes')) {
      return [
        `If you enter before the candle closes, you're not early. You're guessing.`,
        `I used to call it a good entry. The candle was not even done yet.`,
        `Waiting for the close fixed more trades than another indicator ever did.`,
        `The candle has not closed, so the setup has not answered yet.`,
      ];
    }
    if (picked.name.includes('chart is moving')) {
      return [
        `I used to trade every move. That was the problem.`,
        `If the trade has no name before you click, it is probably not a setup.`,
        `The chart moving is not a reason to enter.`,
        `Activity feels productive until you check the journal.`,
      ];
    }
    return [
      `Changing strategies every red week is why you never get real data.`,
      `I kept switching systems, then blamed the system for not working.`,
      `One red week is not enough data to rewrite the whole plan.`,
      `If you change the rules every week, your journal cannot teach you anything.`,
    ];
  }

  if (cat === 'LIFE') {
    if (picked.frame.includes('zero trades')) {
      return [
        `No trades today. The old me would have forced three.`,
        `This was my whole morning: levels, alerts, nothing to click.`,
        `I sat here for two hours and took nothing. Good trading day.`,
        `The most honest trading clip I have today is me not clicking.`,
      ];
    }
    if (picked.frame.includes('14-minute')) {
      return [
        `I traded for 14 minutes today. The rest was waiting and journaling.`,
        `Two alerts, one valid setup, one exit. That was the whole day.`,
        `My trading day was shorter than my coffee run.`,
        `Fourteen minutes of trading, three hours of trying not to interfere.`,
      ];
    }
    if (picked.frame.includes('random Tuesday')) {
      return [
        `Flat day. Closed laptop. Protected account. That is still the job.`,
        `The market gave me chop today, so I gave it nothing back.`,
        `A boring Tuesday is only boring if you think forcing trades is work.`,
        `Today was mostly waiting. That still counts.`,
      ];
    }
    return [
      `Morning after a red day: smaller size, fewer trades, no hero mode.`,
      `After a red day, I do not come back trying to prove anything.`,
      `Today's plan was simple: trade smaller and do less.`,
      `The comeback starts by not making the next morning emotional.`,
    ];
  }

  if (picked.claim.includes('Trading is just gambling')) {
    return [
      `"Trading is gambling" depends on whether your risk was planned before you clicked.`,
      `"Trading is just gambling" is true if you trade with no stop and no plan.`,
      `A casino does not let you pick the stop, target, and position size first.`,
      `It becomes gambling the second your rules change mid-trade.`,
    ];
  }
  if (picked.claim.includes('perfect strategy')) {
    return [
      `"You need a perfect strategy" is a great way to avoid practicing one setup.`,
      `A decent setup you can follow beats a perfect one you keep breaking.`,
      `The perfect strategy did not save me. A repeatable rule did.`,
      `I wasted months looking for perfect instead of collecting clean reps.`,
    ];
  }
  if (picked.claim.includes('More trades')) {
    return [
      `"More trades means more opportunity" is how I used to donate money after 10am.`,
      `More trades did not give me more edge. It gave me more mistakes.`,
      `The extra trade is usually where the day starts leaking.`,
      `Opportunity is not the same thing as another click.`,
    ];
  }
  if (picked.claim.includes('Indicators')) {
    return [
      `"Indicators tell you what happens next" is how you stop reading price.`,
      `Indicators did not make me late. I made myself late by stacking them.`,
      `An indicator is context. It is not permission to ignore risk.`,
      `I had nine indicators and still no plan for the trade.`,
    ];
  }
  return [
    `"You need a huge account" is how beginners make bad habits expensive.`,
    `More size does not make bad habits smarter. It makes them louder.`,
    `A bigger account just scales whatever behavior you already have.`,
    `You do not need more capital to learn why you keep breaking rules.`,
  ];
}

function hookFrom(cat, profile, picked, tone) {
  const subject = profile.subject;
  const mistake = sentenceCase(picked.name);
  const direct = tone === 'nobs' || tone === 'teacher';

  if (isTradingProfile(profile)) {
    return pick(tradingHooksFor(cat, picked));
  }

  const variants = {
    PSYCH: [
      `I almost changed my whole ${subject} plan because one result felt bad.`,
      `The boring part of ${subject} is where I usually find the mistake.`,
      `I used to think I needed a better plan. I needed to stop changing it.`,
      `This is the moment in ${subject} where I usually want to rush.`,
      `One bad result does not mean the whole ${subject} system is broken.`,
      `I caught myself comparing again. It made the next move worse.`,
      direct ? `If ${picked.trigger}, pause before you touch the plan.` : `I know I am in trouble when ${picked.trigger}.`,
      `The fix was not more motivation. It was one rule I could actually follow.`,
    ],
    ROOKIE: [
      `I used to do this in ${subject} and call it "being consistent." It was not.`,
      `If you're ${picked.name}, the fix is probably simpler than you want.`,
      `I would fix this before buying another ${subject} tool.`,
      `This one ${subject} mistake made everything look harder than it was.`,
      `${mistake} is the kind of mistake that hides as effort.`,
      `I kept ${picked.name} and wondered why the result felt random.`,
      `Before you add more tactics, check if this is already hurting you.`,
      `This is the beginner mistake I would remove first: ${picked.name}.`,
    ],
    LIFE: [
      `A real ${subject} day: ${picked.moment}.`,
      `Today in ${subject} was not pretty. It was useful.`,
      `I almost cut this part out, but this is where the lesson was.`,
      `This is the ${subject} clip that feels too normal to post.`,
      `No big breakthrough today. Just the part that makes the result believable.`,
      `Here is the part of ${subject} I used to hide: ${picked.moment}.`,
      `This looked like a boring ${subject} day until I checked the lesson.`,
      `The useful part of today was smaller than I wanted it to be.`,
    ],
    MYTH: [
      `"${picked.claim}" is the advice I had to unlearn first.`,
      `"${picked.claim}" sounds better online than it works in real life.`,
      `I get why "${picked.claim}" sounds right. It still creates the wrong behavior.`,
      `"${picked.claim}" made me focus on the wrong thing for too long.`,
      `The problem with "${picked.claim}" is what it makes you ignore.`,
      `I believed "${picked.claim}" until the results told on me.`,
      `"${picked.claim}" is a clean sentence. Real life is messier.`,
      `Every time I followed "${picked.claim}", I skipped the part that mattered.`,
    ],
  };
  return pick(variants[cat] || variants.PSYCH);
}

function beatsFrom(cat, profile, picked) {
  const scene = pick(profile.scenes);
  const proof = pick(profile.proof);
  if (cat === 'PSYCH') {
    return [
      `Show ${scene} before you say anything.`,
      `Say: "This is the part where I usually want to break the plan."`,
      `Point to the trigger: ${picked.trigger}.`,
      `Say the cost plainly: "${picked.cost}."`,
      `Give the rule you use now: "${sentenceCase(picked.rule)}."`,
      `Show ${proof} and end with the decision you did not make.`,
    ];
  }
  if (cat === 'ROOKIE') {
    return [
      `Put the mistake on screen: ${picked.name}.`,
      `Say: "I used to think this was normal. It was costing me."`,
      `Show the ordinary version of the mistake, not a dramatic example.`,
      `Explain the damage in one plain line: ${picked.damage}.`,
      `Give the fix like advice to a friend: ${picked.fix}.`,
      `Show ${proof}, then tell them what to check before the next attempt.`,
    ];
  }
  if (cat === 'LIFE') {
    return [
      `Start already in the scene: ${scene}.`,
      `Let the normal moment breathe: ${picked.moment}.`,
      `Say what you almost did differently or almost hid from the video.`,
      `Pull the lesson out of the moment: ${picked.lesson}.`,
      `Show ${proof} as the receipt.`,
      `End with the small decision that made the day cleaner.`,
    ];
  }
  return [
    `Say the belief exactly: "${picked.claim}."`,
    `Admit why it sounds believable for a second.`,
    `Show the part it leaves out: ${picked.truth}.`,
    `Use ${proof} as the visual example.`,
    `Give the replacement rule in one sentence.`,
    `Close with the mistake this belief makes people repeat.`,
  ];
}

function angleFrom(cat, profile, picked) {
  if (cat === 'PSYCH') return `It starts at the messy decision point, so the viewer recognizes the urge before the lesson gets cleaned up.`;
  if (cat === 'ROOKIE') return `It sounds like a lived mistake, then gives the viewer a fix they can try the next time they are in that spot.`;
  if (cat === 'LIFE') return `It makes the quiet, ordinary part of the niche feel worth watching because there is a real decision inside it.`;
  return `It uses a belief the viewer has heard before, then shows the practical detail that belief usually leaves out.`;
}

function ctaFrom(cat, profile) {
  const subject = profile.subject;
  const options = {
    PSYCH: [
      `Save this for the next time ${subject === 'trading' ? 'the chart starts pulling you in' : `${subject} starts feeling urgent`}.`,
      `If you want, I will break down the rule I use for this.`,
      `Watch this again before you make the emotional version of the decision.`,
    ],
    ROOKIE: [
      `Save this and check it before your next attempt.`,
      `If you have done this too, fix it before you add anything else.`,
      `I will break down the cleaner version next.`,
    ],
    LIFE: [
      `Follow if you want the real version of ${subject}.`,
      `Save this for the days the process feels too quiet.`,
      `Show this to someone who thinks the boring part does not count.`,
    ],
    MYTH: [
      `Save this before that advice makes the decision for you.`,
      `Send this to someone who keeps hearing that advice.`,
      `I will do the next bad take after this one.`,
    ],
  };
  return pick(options[cat] || options.PSYCH);
}

function normalizeHook(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function sentenceCase(value) {
  const text = String(value || '');
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function isRepeated(hook, avoidHooks) {
  const normalized = normalizeHook(hook);
  return (avoidHooks || []).some((item) => normalizeHook(item) === normalized);
}

function generateIdea(cat, plat, niche, tone = 'nobs') {
  const profile = profileFor(niche);
  const source = cat === 'PSYCH' ? profile.psych
    : cat === 'ROOKIE' ? profile.mistakes
      : cat === 'LIFE' ? profile.days
        : profile.myths;
  const picked = pick(source);
  return {
    catKey: cat,
    hook: hookFrom(cat, profile, picked, tone),
    score: score(),
    format: formatFor(plat),
    duration: durationFor(plat),
    angle: angleFrom(cat, profile, picked),
    beats: beatsFrom(cat, profile, picked),
    cta: ctaFrom(cat, profile),
  };
}

export function fallbackIdea(cat, plat, niche, avoidHooks = [], tone = 'nobs') {
  const selectedCat = !cat || cat === 'ALL' ? pickRandomCatKey() : cat;
  let candidate = null;
  for (let i = 0; i < 30; i += 1) {
    candidate = genericFallback(selectedCat, niche, plat, tone);
    if (!isRepeated(candidate.hook, avoidHooks)) return candidate;
  }
  return candidate;
}
