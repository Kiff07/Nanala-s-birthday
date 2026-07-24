import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Heart, Sparkles, ChevronDown, Play, Volume2, VolumeX, X, Mail } from "lucide-react";
import { ReasonsILoveYou, LoveOMeter, LoveQuiz, FloatingSticker } from "@/components/RomanticExtras";


import hero from "@/assets/hero.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import g7 from "@/assets/g7.jpg";
import g8 from "@/assets/g8.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Birthday Wish — For Lil'love" },
      { name: "description", content: "A little journey, a big question. Happy birthday, my love." },
    ],
  }),
  component: Journey,
});

// ---------- Floating hearts/petals on click ----------
type Particle = { id: number; x: number; y: number; drift: number; emoji: string };

function useParticles() {
  const [items, setItems] = useState<Particle[]>([]);
  const spawn = (x: number, y: number, count = 6) => {
    const next: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: x + (Math.random() - 0.5) * 40,
      y,
      drift: (Math.random() - 0.5) * 200,
      emoji: ["🌸", "💗", "✨", "🌷"][Math.floor(Math.random() * 4)],
    }));
    setItems((s) => [...s, ...next]);
    setTimeout(() => {
      setItems((s) => s.filter((p) => !next.find((n) => n.id === p.id)));
    }, 3500);
  };
  const layer = (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute text-2xl select-none"
          style={
            {
              left: p.x,
              top: p.y,
              ["--drift" as string]: `${p.drift}px`,
              animation: "float-up 3.2s ease-out forwards",
            } as React.CSSProperties
          }
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
  return { spawn, layer };
}

// ---------- Sparkle dust background ----------
function Sparkles3D() {
  const dots = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 3,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            boxShadow: "0 0 8px rgba(255,255,255,0.8)",
          }}
        />
      ))}
    </div>
  );
}

// ---------- Hero ----------
function Hero({ onStart }: { onStart: () => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden grain">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={hero}
          alt=""
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </motion.div>

      <Sparkles3D />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-script text-3xl md:text-4xl text-rose-deep mb-6"
          style={{ color: "var(--rose-deep)" }}
        >
          Happy Birthday,
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="text-display text-6xl md:text-8xl lg:text-9xl font-semibold leading-[0.95] tracking-tight"
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "var(--gradient-rose-gold)",
            }}
          >
            Lil'love
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-8 max-w-xl text-base md:text-lg text-foreground/70 font-light"
        >
          I made you something. It's a tiny journey — a few memories, a few
          confessions, and one rather important question at the end.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          onClick={onStart}
          className="group relative mt-12 inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground animate-pulse-glow"
          style={{ backgroundImage: "var(--gradient-rose-gold)" }}
        >
          <Sparkles className="h-4 w-4" />
          Open Your Gift
          <span className="absolute inset-0 rounded-full animate-shimmer opacity-30 pointer-events-none" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-foreground/60"
        >
          <span>scroll, slowly</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---------- Photo gallery ----------
const PHOTOS = [
  { src: g1, caption: "L'élégance dans tout les détails", span: "row-span-2" },
  { src: g2, caption: "Mamy kely xD", span: "" },
  { src: g5, caption: "beautifull girl 💗", span: "row-span-2" },
  { src: g3, caption: "up up slaaayy", span: "row-span-2" },
  { src: g4, caption: "every flower is for you", span: "" },
  { src: g6, caption: "my star", span: "col-span-2" },
  { src: g8, caption: "petals — soft, like you", span: "" },
  { src: g7, caption: "haven't the words, just love U ", span: "" },
];

function Gallery({ onTap }: { onTap: (e: React.MouseEvent) => void }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
            chapter one
          </p>
          <h2 className="text-display text-5xl md:text-6xl font-semibold">
            Our story, in pictures
          </h2>
          <p className="mt-4 text-foreground/60 max-w-md mx-auto">
            A handful of moments I keep replaying in my head. Tap any of them.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {PHOTOS.map((p, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={(e: React.MouseEvent) => {
                onTap(e);
                setOpen(i);
              }}
              className={`group relative overflow-hidden rounded-2xl ${p.span}`}
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute bottom-3 left-3 right-3 text-script text-lg text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 text-left">
                {p.caption}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-md p-6"
            style={{ backgroundColor: "oklch(0.2 0.05 320 / 0.85)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <img
                src={PHOTOS[open].src}
                alt=""
                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
              />
              <p className="text-script text-2xl text-center text-cream mt-4" style={{ color: "var(--cream)" }}>
                {PHOTOS[open].caption}
              </p>
              <button
                onClick={() => setOpen(null)}
                className="absolute -top-12 right-0 text-cream/80 hover:text-cream"
              >
                <X className="h-6 w-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ---------- Video showcase ----------
function VideoShowcase() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
            chapter two
          </p>
          <h2 className="text-display text-5xl md:text-6xl font-semibold">Moments in motion</h2>
          <p className="mt-4 text-foreground/60 max-w-md mx-auto">
            Some things just can't sit still in a photo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative aspect-video rounded-3xl overflow-hidden grain"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <img src={g6} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-deep/30 via-transparent to-lavender/30"
            style={{
              backgroundImage:
                "linear-gradient(to top right, oklch(0.66 0.16 12 / 0.35), transparent, oklch(0.82 0.07 305 / 0.4))",
            }}
          />

          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <span className="glass flex h-24 w-24 items-center justify-center rounded-full text-rose-deep transition-transform group-hover:scale-110">
                <Play className="h-8 w-8 ml-1 fill-current" style={{ color: "var(--rose-deep)" }} />
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-cream gap-4" style={{ color: "var(--cream)" }}>
              <Heart className="h-16 w-16 animate-pulse fill-current" style={{ color: "var(--rose-deep)" }} />
              <p className="text-script text-3xl">[your video plays here]</p>
              <p className="text-xs opacity-70 max-w-xs text-center">
                Replace this placeholder with a YouTube/Vimeo embed or a &lt;video&gt; tag in src/routes/index.tsx
              </p>
              <button
                onClick={() => setMuted(!muted)}
                className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Love letters ----------
const LETTERS = [
  {
    title: "the first time",
    body: "Je me souviens toujours de la date de notre tout 1er et 2e kiss xD. C'etait adorable et si intense. T'es si magnifique",
  },
  {
    title: "things I love",
    body: "Your hand in mine. I love how our fingers fit like they've known each other forever. Our hug, I put the noise of the world down, and I just breathe you in.",
  },
  {
    title: "a small confession",
    body: "I didn't expect this: but falling for you is the most beautiful thing that's ever happened to me. I need to tell you, I'm better on the days I get to hold your hand",
  },
  {
    title: "a promise",
    body: "I can't promise to be perfect. But I can promise good moment(refa manaiky enao xD), terrible jokes, and someone who looks at you like you hung the moon — because, kikie kiff, you did.",
  },
];

function LoveLetters({ onTap }: { onTap: (e: React.MouseEvent) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-script text-2xl mb-2" style={{ color: "var(--rose-deep)" }}>
            chapter three
          </p>
          <h2 className="text-display text-5xl md:text-6xl font-semibold">
            Whispers of my heart
          </h2>
          <p className="mt-4 text-foreground/60 max-w-md mx-auto">
            Four envelopes. Open them in any order.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LETTERS.map((l, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
              onClick={(e: React.MouseEvent) => {
                onTap(e);
                setOpen(i);
              }}
              className="glass relative rounded-2xl p-8 text-left grain overflow-hidden"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(1 0 0 / 0.7), oklch(0.96 0.05 30 / 0.55))",
              }}
            >
              <div
                className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-50 blur-2xl"
                style={{ background: "var(--gradient-rose-gold)" }}
              />
              <Mail className="h-6 w-6 mb-4" style={{ color: "var(--rose-deep)" }} />
              <h3 className="text-script text-3xl mb-2" style={{ color: "var(--rose-deep)" }}>
                {l.title}
              </h3>
              <p className="text-sm text-foreground/60">tap to read →</p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ backgroundColor: "oklch(0.2 0.05 320 / 0.7)", backdropFilter: "blur(12px)" }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, rotateX: -20 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 22 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="glass relative max-w-lg w-full rounded-3xl p-10 grain"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.99 0.01 80 / 0.95), oklch(0.96 0.05 30 / 0.85))",
              }}
            >
              <h3 className="text-script text-4xl mb-6" style={{ color: "var(--rose-deep)" }}>
                {LETTERS[open].title}
              </h3>
              <p className="text-lg leading-relaxed text-foreground/85 font-light">
                {LETTERS[open].body}
              </p>
              <p className="text-script text-2xl mt-8 text-right" style={{ color: "var(--rose-deep)" }}>
                — yours
              </p>
              <button
                onClick={() => setOpen(null)}
                className="absolute top-4 right-4 text-foreground/40 hover:text-foreground/80"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ---------- The proposal ----------
function Proposal({
  onYes,
  onTap,
}: {
  onYes: () => void;
  onTap: (e: React.MouseEvent) => void;
}) {
  const [pleas, setPleas] = useState(0);
  const tauntLabels = [
    "let me think…",
    "are you sure sure?",
    "EEEE Rianaaaalaaaaa T^T",
    "okay now you HAVE to say yes",
  ];

  return (
    <section
      className="relative py-40 px-6 overflow-hidden"
      style={{ background: "var(--gradient-night)" }}
    >
      <Sparkles3D />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.66 0.16 12 / 0.25), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-script text-2xl mb-4"
          style={{ color: "var(--gold)" }}
        >
          chapter four — the big one
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-display text-5xl md:text-7xl font-semibold leading-tight"
          style={{ color: "var(--cream)" }}
        >
          Will you make me{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(120deg, oklch(0.88 0.09 25), oklch(0.83 0.11 75))",
            }}
          >
            the happiest person
          </span>{" "}
          and be my girlfriend?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-8 text-base md:text-lg font-light max-w-xl mx-auto"
          style={{ color: "oklch(0.99 0.005 80 / 0.7)" }}
        >
          {pleas === 0 ? (
            <>
              I know I can be a bit of a chaos goblin who sends memes at 3am — but
              I promise to bring you pizza, listen properly, and laugh at all
              your jokes (even the bad ones)… if you say yes.
            </>
          ) : (
            <>
              {tauntLabels[Math.min(pleas - 1, tauntLabels.length - 1)]} — but I'll
              keep asking. Possibly forever.
            </>
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={(e: React.MouseEvent) => {
              onTap(e);
              onYes();
            }}
            className="group relative inline-flex items-center gap-3 rounded-full px-12 py-5 text-lg font-semibold text-primary-foreground animate-pulse-glow"
            style={{ backgroundImage: "var(--gradient-rose-gold)" }}
          >
            <Heart className="h-5 w-5 fill-current" />
            YES!
          </button>

          <motion.button
            key={pleas}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 0.94, 1] }}
            onClick={() => setPleas((p) => p + 1)}
            className="rounded-full px-8 py-5 text-sm font-medium border transition-colors"
            style={{
              borderColor: "oklch(1 0 0 / 0.2)",
              color: "oklch(0.99 0.005 80 / 0.7)",
            }}
          >
            {pleas === 0 ? "hmm, let me think…" : tauntLabels[Math.min(pleas - 1, tauntLabels.length - 1)]}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Celebration ----------
function Celebration() {
  const [score, setScore] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const goal = 7;
  const done = score >= goal;

  const moveHeart = () => {
    setScore((s) => s + 1);
    setPos({
      x: 10 + Math.random() * 80,
      y: 15 + Math.random() * 70,
    });
  };

  const confetti = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        emoji: ["💗", "🌸", "✨", "🎀", "💕"][i % 5],
        size: 1.2 + Math.random() * 1.5,
      })),
    [],
  );

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden"
      style={{ background: "var(--gradient-dawn)" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {confetti.map((c) => (
          <span
            key={c.id}
            className="absolute bottom-0"
            style={{
              left: `${c.left}%`,
              fontSize: `${c.size}rem`,
              animation: `float-up ${4 + c.delay}s ${c.delay}s ease-out infinite`,
              ["--drift" as string]: `${(Math.random() - 0.5) * 200}px`,
            } as React.CSSProperties}
          >
            {c.emoji}
          </span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, type: "spring" }}
        className="relative z-10 text-center max-w-2xl w-full"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          <Heart className="h-20 w-20 fill-current mx-auto" style={{ color: "var(--rose-deep)" }} />
        </motion.div>

        <p className="text-script text-3xl mt-6 mb-2" style={{ color: "var(--rose-deep)" }}>
          and just like that —
        </p>
        <h2 className="text-display text-5xl md:text-7xl font-semibold leading-tight">
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-rose-gold)" }}
          >
            Best birthday ever.
          </span>
        </h2>
        <p className="mt-6 text-lg text-foreground/70 max-w-md mx-auto font-light">
          Our adventure begins. I'm going to spend the rest of it trying to deserve today.
        </p>

        <div className="mt-12 glass rounded-2xl p-6 max-w-md mx-auto">
          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6"
            >
              <p className="text-script text-3xl" style={{ color: "var(--rose-deep)" }}>
                you caught them all 💞
              </p>
              <p className="mt-3 text-sm text-foreground/70">
                just like you caught my heart — effortlessly. Muaaaaaah
              </p>
            </motion.div>
          ) : (
            <>
              <p className="text-xs uppercase tracking-widest text-foreground/60">
                catch {goal} little hearts 💗
              </p>
              <p className="text-script text-2xl mt-1" style={{ color: "var(--rose-deep)" }}>
                {score} / {goal}
              </p>
              <div className="relative mt-4 h-56 rounded-xl bg-background/40 overflow-hidden">
                <motion.button
                  type="button"
                  onClick={moveHeart}
                  animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  whileTap={{ scale: 0.7 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-4xl select-none"
                  aria-label="catch the heart"
                >
                  💗
                </motion.button>
              </div>
              <p className="mt-3 text-xs text-foreground/50">
                tap each heart before it runs away 🏃‍♀️
              </p>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
}

// ---------- Footer ----------
function SiteFooter() {
  return (
    <footer className="relative z-10 py-8 px-6 text-center border-t border-border/30 bg-background/40">
      <p className="text-sm text-foreground/60">
        made with <span style={{ color: "var(--rose-deep)" }}>💗</span> by{" "}
        <span className="text-script text-xl align-middle" style={{ color: "var(--rose-deep)" }}>
          Kiff
        </span>
      </p>
    </footer>
  );
}

// ---------- Main ----------
function Journey() {
  const [started, setStarted] = useState(false);
  const [proposed, setProposed] = useState(false);
  const { spawn, layer } = useParticles();

  useEffect(() => {
    if (proposed) {
      // burst
      for (let i = 0; i < 6; i++) {
        setTimeout(
          () => spawn(window.innerWidth / 2, window.innerHeight / 2, 12),
          i * 120,
        );
      }
    }
  }, [proposed]);

  const handleTap = (e: React.MouseEvent) => spawn(e.clientX, e.clientY, 4);

  return (
    <main className="relative w-full overflow-x-hidden">
      {layer}
      <FloatingSticker />

      <Hero
        onStart={() => {
          setStarted(true);
          setTimeout(
            () =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" }),
            50,
          );
        }}
      />
      {(started || true) && (
        <>
          <Gallery onTap={handleTap} />
          <VideoShowcase />
          <LoveLetters onTap={handleTap} />
          <ReasonsILoveYou />
          <LoveQuiz />
          <LoveOMeter />

          <Proposal
            onYes={() => {
              setProposed(true);
              setTimeout(
                () =>
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth",
                  }),
                200,
              );
            }}
            onTap={handleTap}
          />
          {proposed && <Celebration />}
        </>
      )}
      <SiteFooter />
    </main>
  );
}
