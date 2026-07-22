import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Shuffle, HelpCircle, Pizza, Coffee, Cookie } from "lucide-react";

// Cute GIFs (Giphy CDN — direct media URLs)
const GIFS = {
  catHug: "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",
  bunnyKiss: "https://media.giphy.com/media/Lq0AaORZdf02k/giphy.gif",
  hearts: "https://media.giphy.com/media/3o7TKsQ8UQ0MWAEZNu/giphy.gif",
  dance: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
  blush: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  panda: "https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif",
  catLove: "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
};

// ---------- Pourquoi je t'aime ----------
const REASONS = [
  "Parce que tu ris à mes blagues nulles (et ça, c'est de l'amour).",
  "Parce que tu voles toujours la couverture, mais je te pardonne.",
  "Parce que tu sens bon même après une journée de 14h.",
  "Parce que tu me parles comme à un bébé et j'adore secrètement ça.",
  "Parce que tu manges mes frites mais tu dis que tu n'as pas faim.",
  "Parce que ton sourire répare ma semaine entière.",
  "Parce que tu chantes faux et que c'est ma chanson préférée.",
  "Parce que tu m'écoutes raconter la même histoire 4 fois.",
  "Parce que tu es mon endroit préféré, peu importe la ville.",
  "Parce que tu me rends ridicule, et fier de l'être.",
  "Parce que tu m'as appris ce que veut dire « à la maison ».",
  "Parce que même quand tu boudes, tu es trop mignonne.",
];

export function ReasonsILoveYou() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1 + Math.floor(Math.random() * (REASONS.length - 1))) % REASONS.length);

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
            chapitre bonus
          </p>
          <h2 className="text-display text-5xl md:text-6xl font-semibold">
            Pourquoi je t'aime <span style={{ color: "var(--rose-deep)" }}>(épisode {idx + 1})</span>
          </h2>
          <p className="mt-4 text-foreground/60 max-w-md mx-auto">
            Appuie sur le bouton autant de fois que tu veux. Spoiler : il y en a beaucoup trop.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-8 grain relative overflow-hidden"
          >
            <Sparkles className="h-6 w-6 mb-4" style={{ color: "var(--rose-deep)" }} />
            <AnimatePresence mode="wait">
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-2xl md:text-3xl text-script leading-snug"
                style={{ color: "var(--rose-deep)" }}
              >
                « {REASONS[idx]} »
              </motion.p>
            </AnimatePresence>

            <button
              onClick={next}
              className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground"
              style={{ backgroundImage: "var(--gradient-rose-gold)" }}
            >
              <Shuffle className="h-4 w-4" />
              Encore une raison
            </button>
          </motion.div>

          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 18 }}
            className="rounded-3xl overflow-hidden aspect-square"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <img
              src={Object.values(GIFS)[idx % 7]}
              alt="cute"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- Love-o-meter ----------
export function LoveOMeter() {
  const [val, setVal] = useState(75);
  const verdict =
    val < 30
      ? { text: "Bon… il va falloir qu'on parle. 😤", gif: GIFS.blush }
      : val < 70
      ? { text: "Mignon, mais on peut faire mieux. 😉", gif: GIFS.bunnyKiss }
      : val < 99
      ? { text: "Voilà, c'est presque ça. 💗", gif: GIFS.catLove }
      : val < 150
      ? { text: "OUI. C'est exactement ça. 🥹", gif: GIFS.hearts }
      : { text: "INFINI ET AU-DELÀ 🚀💘", gif: GIFS.dance };

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
          petit test scientifique
        </p>
        <h2 className="text-display text-5xl md:text-6xl font-semibold mb-4">Love-o-mètre</h2>
        <p className="text-foreground/60 mb-12">À quel point tu m'aimes ? (sois honnête, c'est calibré au laser)</p>

        <div className="glass rounded-3xl p-8 md:p-12 grain">
          <motion.div
            key={verdict.text}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 14 }}
            className="mx-auto mb-6 h-40 w-40 rounded-full overflow-hidden"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <img src={verdict.gif} alt="" className="h-full w-full object-cover" />
          </motion.div>

          <div
            className="text-7xl md:text-8xl font-display font-semibold mb-2"
            style={{
              backgroundImage: "var(--gradient-rose-gold)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {val}%
          </div>
          <p className="text-script text-2xl mb-8" style={{ color: "var(--rose-deep)" }}>
            {verdict.text}
          </p>

          <input
            type="range"
            min={0}
            max={200}
            value={val}
            onChange={(e) => setVal(parseInt(e.target.value))}
            className="w-full accent-rose-400 cursor-pointer"
            style={{ accentColor: "var(--rose-deep)" }}
          />
          <div className="flex justify-between text-xs text-foreground/50 mt-2">
            <span>bof</span>
            <span>normal</span>
            <span>beaucoup</span>
            <span>infini</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Quiz d'amour ----------
const QUESTIONS = [
  {
    q: "Notre date parfaite, c'est…",
    options: [
      { label: "🍕 Pizza + film + canapé", icon: Pizza },
      { label: "☕ Café à 3h du mat'", icon: Coffee },
      { label: "🍪 Cookies faits maison", icon: Cookie },
    ],
  },
  {
    q: "Si j'étais un animal, je serais…",
    options: [
      { label: "🐼 Un panda paresseux", icon: HelpCircle },
      { label: "🐱 Un chat dramatique", icon: HelpCircle },
      { label: "🐧 Un pingouin maladroit", icon: HelpCircle },
    ],
  },
  {
    q: "Ce qui te fait fondre chez moi…",
    options: [
      { label: "😏 Mon humour de qualité douteuse", icon: HelpCircle },
      { label: "🤲 Mes câlins niveau pro", icon: HelpCircle },
      { label: "🤷 Tout, soyons honnêtes", icon: HelpCircle },
    ],
  },
];

export function LoveQuiz() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const handle = () => {
    if (step + 1 >= QUESTIONS.length) setDone(true);
    else setStep(step + 1);
  };

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
            mini-quiz (très sérieux)
          </p>
          <h2 className="text-display text-5xl md:text-6xl font-semibold">
            Sommes-nous compatibles ?
          </h2>
        </div>

        <div className="glass rounded-3xl p-8 md:p-10 grain min-h-[420px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xs uppercase tracking-widest text-foreground/50 mb-3">
                  Question {step + 1} / {QUESTIONS.length}
                </p>
                <h3 className="text-display text-3xl md:text-4xl font-semibold mb-8">
                  {QUESTIONS[step].q}
                </h3>
                <div className="grid gap-3">
                  {QUESTIONS[step].options.map((o, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handle}
                      className="text-left rounded-2xl border px-5 py-4 hover:bg-accent/60 transition-colors flex items-center gap-3"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span className="text-lg">{o.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <img
                  src={GIFS.panda}
                  alt=""
                  className="h-40 w-40 object-cover rounded-full mx-auto mb-6"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                />
                <h3 className="text-display text-4xl md:text-5xl font-semibold mb-3">
                  Compatibilité : <span style={{ color: "var(--rose-deep)" }}>112%</span>
                </h3>
                <p className="text-script text-2xl mb-6" style={{ color: "var(--rose-deep)" }}>
                  les statistiques ne mentent jamais ✨
                </p>
                <button
                  onClick={() => {
                    setStep(0);
                    setDone(false);
                  }}
                  className="rounded-full px-6 py-3 text-sm font-medium border"
                  style={{ borderColor: "var(--border)" }}
                >
                  Refaire le test (pour la science)
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ---------- Floating cute sticker that follows scroll ----------
export function FloatingSticker() {
  const [msg, setMsg] = useState<string | null>(null);
  const lines = [
    "psst… tu es magnifique aujourd'hui 🌸",
    "rappel : tu es aimée, beaucoup 💗",
    "ce bouton sert à rien sauf à te faire sourire 🙃",
    "petit bisou virtuel 😘",
    "encore un clic = encore un bisou 💋",
  ];

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2800);
    return () => clearTimeout(t);
  }, [msg]);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1, rotate: -10 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setMsg(lines[Math.floor(Math.random() * lines.length)])}
        className="fixed bottom-6 right-6 z-[90] h-16 w-16 rounded-full overflow-hidden border-4"
        style={{
          borderColor: "var(--cream)",
          boxShadow: "var(--shadow-glow)",
        }}
        aria-label="petit message"
      >
        <img src={GIFS.catHug} alt="" className="h-full w-full object-cover" />
      </motion.button>

      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed bottom-28 right-6 z-[90] glass rounded-2xl px-4 py-3 max-w-[240px] text-sm text-script"
            style={{ color: "var(--rose-deep)" }}
          >
            {msg}
            <Heart className="inline h-3 w-3 ml-1 fill-current" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
