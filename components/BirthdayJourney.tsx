"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Camera,
  Heart,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";

type Milestone = {
  id: string;
  year: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  tone: "vintage" | "gold" | "family" | "voice";
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  frame?: "landscape" | "portrait";
};

const milestones: Milestone[] = [
  {
    id: "childhood",
    year: "Young Days",
    title: "The Boy Who Became Our Strength",
    description:
      "A quiet, thoughtful portrait from the early years, full of the calm and determination that would later guide the whole family.",
    image: "/images/childhood.jpg",
    caption:
      "Before he became Dad, he was this focused young man with a steady gaze and a lifetime of responsibility waiting ahead.",
    tone: "vintage",
  },
  {
    id: "graduation",
    year: "Proud Moment",
    title: "Sharp, Confident, Ready",
    description:
      "Dressed with grace and confidence, this moment captures the dignity, discipline, and self-belief he carried into every chapter.",
    image: "/images/graduation.jpg",
    caption:
      "That classic suit, that composed smile, and the quiet pride of a man who always stood tall.",
    tone: "gold",
    imagePosition: "center top",
    frame: "portrait",
  },
  {
    id: "career",
    year: "Life Outside",
    title: "Steady In Every Crowd",
    description:
      "Even in the middle of a busy day and a moving crowd, he has that grounded presence: calm, practical, and unmistakably himself.",
    image: "/images/career.jpg",
    caption:
      "A real-life frame, unposed and honest, showing the simple strength he brings wherever he goes.",
    tone: "gold",
  },
  {
    id: "quiet-strength",
    year: "Rooted",
    title: "Quiet Strength",
    description:
      "A thoughtful moment against an earthy backdrop, showing the calm confidence and grounded nature that make him so special.",
    image: "/images/quiet-strength.jpg",
    caption:
      "Strength does not always need a loud pose. Sometimes it is just Dad standing naturally, steady and sincere.",
    tone: "gold",
  },
  {
    id: "temple-blessing",
    year: "Blessings",
    title: "Peace, Faith & Grace",
    description:
      "A peaceful temple moment, carrying the warmth of devotion, humility, and the blessings he has always brought into the family.",
    image: "/images/temple-blessing.jpg",
    caption:
      "A quiet pause with faith around him, reminding us of the simple grace he carries every day.",
    tone: "family",
  },
  {
    id: "vacations",
    year: "Sweet Break",
    title: "Juice, Jokes & That Smile",
    description:
      "A casual moment with a drink in hand and warmth on his face, exactly the kind of memory that turns into a family favorite.",
    image: "/images/vacation.jpg",
    caption:
      "Some photos do not need a big occasion. They just catch Dad being cheerful, playful, and completely lovable.",
    tone: "family",
    imagePosition: "center top",
    frame: "portrait",
  },
  {
    id: "family",
    year: "Together",
    title: "A Warm Day With Family",
    description:
      "A bright little family moment at the table, the kind of ordinary outing that becomes precious because everyone is together.",
    image: "/images/family.jpg",
    caption:
      "Smiles, soft light, and the comfort of being beside the people who make life feel full.",
    tone: "family",
  },
  {
    id: "voice",
    year: "Reflections",
    title: "A Mirror Full Of Memories",
    description:
      "A playful mirror selfie with the people who love him most. Press play for a little time capsule of Dad's stories.",
    image: "/images/story.jpg",
    caption:
      "A reflection that says everything: family around him, laughter nearby, and memories worth replaying.",
    tone: "voice",
  },
];

const familyMessages = [
  "Your wisdom still guides every big decision.",
  "Thank you for making home feel safe and joyful.",
  "Your laugh is our favorite family soundtrack.",
  "You taught us patience, courage, and kindness.",
  "Every story is better when you tell it.",
  "We love you daddy.",
];

const BACKGROUND_MUSIC_START_SECONDS = 52;

const previewPhotos = [
  { src: "/images/childhood.jpg", alt: "Young portrait", className: "left-8 top-24 rotate-[-9deg]" },
  { src: "/images/family.jpg", alt: "Family memory", className: "right-10 top-28 rotate-[8deg]" },
  { src: "/images/story.jpg", alt: "Mirror family photo", className: "bottom-16 left-16 rotate-[7deg]" },
  { src: "/images/vacation.jpg", alt: "Joyful moment", className: "bottom-20 right-20 rotate-[-7deg]" },
];

function Typewriter({ active }: { active: boolean }) {
  const phrase = "Happy Birthday, Daddy!";
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active) return;
    setText("");
    const timers = phrase.split("").map((_, index) =>
      window.setTimeout(() => setText(phrase.slice(0, index + 1)), 85 * index)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [active]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center">
      {text}
      <span className="ml-1 h-[0.9em] w-[2px] animate-pulse bg-rose-300" />
    </span>
  );
}

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 44 }, (_, index) => ({
        id: index,
        left: `${(index * 23) % 100}%`,
        delay: (index % 12) * 0.42,
        duration: 9 + (index % 8),
        size: 4 + (index % 5) * 2,
        color:
          index % 3 === 0
            ? "rgba(226,184,87,.78)"
            : index % 3 === 1
              ? "rgba(244,114,182,.62)"
              : "rgba(255,255,255,.52)",
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute -top-10 rounded-full"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
          }}
          animate={{
            y: ["0vh", "112vh"],
            x: [0, particle.id % 2 ? 28 : -28, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0.85, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function CelebrationDecor() {
  const balloons = [
    { left: "7%", top: "18%", color: "from-[#E2B857] to-amber-300", delay: 0 },
    { left: "88%", top: "16%", color: "from-rose-400 to-rose-600", delay: 0.8 },
    { left: "13%", top: "68%", color: "from-white to-slate-300", delay: 1.4 },
    { left: "82%", top: "70%", color: "from-[#E2B857] to-yellow-200", delay: 2.1 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {balloons.map((balloon, index) => (
        <motion.div
          key={`${balloon.left}-${balloon.top}`}
          className="absolute hidden lg:block"
          style={{ left: balloon.left, top: balloon.top }}
          animate={{ y: [0, -18, 0], rotate: [-2, 3, -2] }}
          transition={{
            duration: 5.5 + index * 0.7,
            delay: balloon.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className={`relative h-24 w-20 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${balloon.color} shadow-2xl shadow-black/30 ring-1 ring-white/25 xl:h-32 xl:w-26`}
          >
            <div className="absolute left-4 top-4 h-8 w-4 rounded-full bg-white/35 blur-[1px]" />
            <div className="absolute bottom-[-8px] left-1/2 h-0 w-0 -translate-x-1/2 border-l-[7px] border-r-[7px] border-t-[10px] border-l-transparent border-r-transparent border-t-current text-amber-200/80" />
          </div>
          <div className="mx-auto h-28 w-px bg-gradient-to-b from-white/55 to-transparent" />
        </motion.div>
      ))}

      <motion.div
        className="absolute left-[-6rem] top-[14%] hidden h-28 w-[34rem] rotate-[-18deg] rounded-full border-t border-[#E2B857]/25 lg:block"
        animate={{ x: [0, 24, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-7rem] top-[44%] hidden h-32 w-[38rem] rotate-[17deg] rounded-full border-t border-rose-300/22 lg:block"
        animate={{ x: [0, -24, 0], opacity: [0.35, 0.68, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function BeginOverlay({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/62 px-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="max-w-md rounded-[28px] border border-white/15 bg-white/10 p-7 text-center shadow-2xl shadow-black/40 backdrop-blur-2xl"
        initial={{ y: 24, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 18, scale: 0.98, opacity: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E2B857]/18 text-[#E2B857]">
          <Volume2 size={26} />
        </div>
        <h2 className="font-serif text-3xl text-white">Dad, turn your sound up</h2>
        <p className="mt-3 text-sm leading-6 text-slate-200">
          Click here to begin the journey with music, memories, and a little
          birthday magic.
        </p>
        <button
          onClick={onBegin}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#E2B857] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-slate-950 shadow-lg shadow-[#E2B857]/20 transition hover:-translate-y-0.5 hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-[#E2B857]/70"
        >
          <Sparkles size={18} />
          Begin
        </button>
      </motion.div>
    </motion.div>
  );
}

function Landing({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(226,184,87,.22),transparent_31%),radial-gradient(circle_at_20%_75%,rgba(225,29,72,.18),transparent_28%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0F172A] to-transparent" />
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {previewPhotos.map((photo, index) => (
          <motion.div
            key={photo.src}
            className={`absolute w-36 rounded-[5px] bg-stone-100 p-2.5 pb-7 shadow-2xl shadow-black/35 xl:w-48 ${photo.className}`}
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 0.9, y: [0, -10, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 + index * 0.12 },
              y: { duration: 5 + index, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 0.8, delay: 0.45 + index * 0.12 },
            }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
              <Image src={photo.src} alt={photo.alt} fill sizes="144px" className="object-cover" />
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="relative z-10 mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.p
          className="mb-5 text-lg text-slate-300 sm:text-2xl"
          animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -8] }}
          transition={{ duration: 3.3, times: [0, 0.2, 0.82, 1] }}
        >
          To the man who taught us how to stand...
        </motion.p>
        <h1 className="text-balance font-serif text-5xl leading-tight text-white drop-shadow-2xl sm:text-7xl lg:text-8xl">
          <Typewriter active />
          <span className="ml-3 text-rose-400">🎉</span>
        </h1>
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-black/20 backdrop-blur-xl transition hover:border-[#E2B857]/50 hover:text-[#E2B857]"
          >
            <RotateCcw size={17} />
            Replay Journey
          </button>
          <motion.div
            className="text-[#E2B857]/80"
            animate={{ y: [0, 8, 0], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function PolaroidPhoto({
  milestone,
  onClick,
}: {
  milestone: Milestone;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      layoutId={`photo-${milestone.id}`}
      onClick={onClick}
      className="group relative block w-full rotate-[-1.2deg] rounded-[6px] bg-gradient-to-b from-stone-50 to-stone-200 p-3 pb-9 text-left shadow-2xl shadow-black/35 ring-1 ring-black/10 transition hover:rotate-0 focus:outline-none focus:ring-2 focus:ring-[#E2B857]"
      whileHover={{ y: -5 }}
    >
      <span className="absolute left-1/2 top-0 z-10 h-7 w-20 -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] rounded-[2px] bg-[#E2B857]/35 shadow-sm backdrop-blur-sm" />
      <div
        className={`relative overflow-hidden rounded-[3px] bg-slate-800 ${
          milestone.frame === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={milestone.image}
          alt={milestone.title}
          fill
          sizes="(max-width: 768px) 85vw, 360px"
          style={{ objectPosition: milestone.imagePosition ?? "center" }}
          className={`${
            milestone.imageFit === "contain" ? "object-contain" : "object-cover"
          } transition duration-700 group-hover:scale-105 ${
            milestone.tone === "vintage" ? "grayscale sepia" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 to-transparent" />
      </div>
      <p className="mt-4 text-center font-serif text-sm text-slate-700">
        {milestone.title}
      </p>
    </motion.button>
  );
}

function VoiceNote({
  onVoiceStart,
  onVoiceStop,
}: {
  onVoiceStart: () => void;
  onVoiceStop: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing) return;
    onVoiceStart();
    const interval = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          setPlaying(false);
          return 100;
        }
        return value + 2.5;
      });
    }, 120);
    return () => {
      window.clearInterval(interval);
      onVoiceStop();
    };
  }, [playing, onVoiceStart, onVoiceStop]);

  const toggle = () => {
    if (progress >= 100) setProgress(0);
    setPlaying((value) => !value);
  };

  return (
    <div className="mt-6 rounded-2xl border border-rose-300/25 bg-gradient-to-br from-rose-500/15 to-white/[0.04] p-4 shadow-inner shadow-white/5">
      <button
        onClick={toggle}
        className="flex w-full items-center gap-4 text-left"
        type="button"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-400 text-white shadow-lg shadow-rose-500/20">
          {playing ? <Pause size={19} /> : <Play size={19} fill="currentColor" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-white">Play Dad's 1980 Story</span>
          <span className="mt-2 block h-2 overflow-hidden rounded-full bg-white/12">
            <motion.span
              className="block h-full rounded-full bg-[#E2B857]"
              animate={{ width: `${progress}%` }}
            />
          </span>
        </span>
        <Music2 className="hidden text-rose-200 sm:block" size={22} />
      </button>
    </div>
  );
}

function MilestoneCard({
  milestone,
  index,
  onPhotoClick,
  onVoiceStart,
  onVoiceStop,
}: {
  milestone: Milestone;
  index: number;
  onPhotoClick: (milestone: Milestone) => void;
  onVoiceStart: () => void;
  onVoiceStop: () => void;
}) {
  const isLeft = index % 2 === 0;
  const glow = milestone.tone === "gold";

  return (
    <motion.article
      className={`relative grid items-center gap-7 md:grid-cols-[1fr_86px_1fr] ${
        isLeft ? "" : "md:[&_.copy]:col-start-3 md:[&_.photo]:col-start-1 md:[&_.photo]:row-start-1"
      }`}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-18% 0px" }}
      transition={{ duration: 0.75, ease: "easeOut" }}
    >
      <div className={`copy ${isLeft ? "md:text-right" : "md:text-left"}`}>
        <div
          className={`relative overflow-hidden rounded-[24px] border bg-gradient-to-br from-white/[0.12] via-white/[0.07] to-white/[0.035] p-6 shadow-2xl shadow-black/25 backdrop-blur-xl ${
            glow
              ? "border-[#E2B857]/45 ring-1 ring-[#E2B857]/25"
              : "border-white/12"
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#E2B857]/10 blur-2xl" />
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#E2B857]">
            {milestone.year}
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl text-white sm:text-4xl">
            {milestone.title}
          </h2>
          <p
            className={`mt-4 leading-7 text-slate-300 ${
              milestone.tone === "family" ? "font-medium italic text-rose-50/90" : ""
            }`}
          >
            {milestone.description}
          </p>
          <div className={`mt-6 h-px bg-gradient-to-r ${isLeft ? "md:from-transparent" : ""} from-[#E2B857]/55 via-white/10 to-transparent`} />
          {milestone.tone === "voice" && (
            <VoiceNote onVoiceStart={onVoiceStart} onVoiceStop={onVoiceStop} />
          )}
        </div>
      </div>

      <div className="absolute left-0 top-2 z-10 h-6 w-6 rounded-full border-[5px] border-slate-950 bg-[#E2B857] shadow-[0_0_34px_rgba(226,184,87,.85)] md:static md:mx-auto" />

      <div className="photo pl-10 md:pl-0">
        <PolaroidPhoto
          milestone={milestone}
          onClick={() => onPhotoClick(milestone)}
        />
      </div>
    </motion.article>
  );
}

function PhotoLightbox({
  selected,
  onClose,
}: {
  selected: Milestone | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {selected && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/78 p-5 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            layoutId={`photo-${selected.id}`}
            className="w-full max-w-4xl rounded-[6px] bg-stone-100 p-4 pb-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="90vw"
                style={{ objectPosition: selected.imagePosition ?? "center" }}
                className={`${
                  selected.imageFit === "contain" ? "object-contain" : "object-cover"
                } ${selected.tone === "vintage" ? "grayscale sepia" : ""}`}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-2 pt-5 text-center"
            >
              <p className="font-serif text-2xl text-slate-900">
                {selected.year} · {selected.title}
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-700">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FinalSection({ onReplay }: { onReplay: () => void }) {
  const finalPhotos = milestones.map((milestone) => ({
    src: milestone.image,
    alt: milestone.title,
  }));

  return (
    <section className="relative overflow-hidden px-5 py-28 text-center sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(226,184,87,.26),transparent_35%),radial-gradient(circle_at_50%_78%,rgba(225,29,72,.18),transparent_34%),linear-gradient(180deg,transparent,rgba(225,29,72,.12))]" />
      <div className="absolute inset-0 opacity-100">
        {finalPhotos.map((photo, index) => (
          <motion.div
            key={photo.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1, 0] }}
            transition={{
              duration: 28,
              delay: index * 3.5,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.124, 0.125, 0.999, 1],
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="scale-110 object-cover blur-[1px] saturate-[0.85]"
            />
            <div className="absolute inset-0 bg-[#0F172A]/72" />
          </motion.div>
        ))}
      </div>
      <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full border border-[#E2B857]/15" />
      <motion.div
        className="relative z-10 mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-rose-300/20 bg-rose-400/10 text-rose-300 shadow-2xl shadow-rose-500/10 backdrop-blur-xl">
          <Heart size={40} fill="currentColor" />
        </div>
        <h2 className="text-balance font-serif text-5xl leading-tight text-white sm:text-7xl">
          Thank you for everything
          <span className="mt-4 block text-rose-300">We love you daddy ❤️</span>
        </h2>
        <div className="mt-16 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex gap-5 pr-5"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          >
            {[...familyMessages, ...familyMessages].map((message, index) => (
              <div
                key={`${message}-${index}`}
                className="w-64 shrink-0 rotate-[-1deg] rounded-[10px] border border-amber-200/40 bg-amber-100 p-5 text-left text-slate-900 shadow-2xl shadow-black/20 odd:rotate-[1.5deg] odd:bg-rose-100"
              >
                <p className="font-serif text-xl leading-7">{message}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                  Family
                </p>
              </div>
            ))}
          </motion.div>
        </div>
        <button
          onClick={onReplay}
          className="mt-16 inline-flex items-center gap-2 rounded-full border border-[#E2B857]/50 bg-[#E2B857]/12 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E2B857] backdrop-blur-xl transition hover:bg-[#E2B857] hover:text-slate-950"
        >
          <RotateCcw size={17} />
          Replay Journey
        </button>
      </motion.div>
    </section>
  );
}

export default function BirthdayJourney() {
  const [started, setStarted] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Milestone | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.4,
  });
  const lineOpacity = useTransform(scrollYProgress, [0, 0.88, 1], [1, 1, 0]);

  useEffect(() => {
    audioRef.current = new Audio("/music/background.mp3");
    audioRef.current.volume = 0.28;
    const audio = audioRef.current;
    const restartFromMoment = () => {
      audio.currentTime = BACKGROUND_MUSIC_START_SECONDS;
      void audio.play();
    };
    audio.addEventListener("ended", restartFromMoment);
    return () => audio.removeEventListener("ended", restartFromMoment);
  }, []);

  const startJourney = async () => {
    setStarted(true);
    try {
      if (audioRef.current) {
        audioRef.current.currentTime = BACKGROUND_MUSIC_START_SECONDS;
      }
      await audioRef.current?.play();
    } catch {
      // The placeholder can be replaced with a real mp3; the visual journey still begins.
    }
    window.setTimeout(() => {
      document
        .getElementById("timeline")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 420);
  };

  const replayJourney = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quietMusic = () => {
    if (audioRef.current) audioRef.current.volume = 0.1;
  };

  const restoreMusic = () => {
    if (audioRef.current) audioRef.current.volume = 0.28;
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0F172A] text-white selection:bg-[#E2B857] selection:text-slate-950">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_12%_18%,rgba(226,184,87,.12),transparent_28%),radial-gradient(circle_at_86%_8%,rgba(244,63,94,.12),transparent_25%),radial-gradient(circle_at_50%_55%,rgba(14,165,233,.08),transparent_32%),linear-gradient(180deg,#0F172A_0%,#111827_48%,#0F172A_100%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(2,6,23,.72))]" />
      <CelebrationDecor />
      <Particles />
      <LayoutGroup>
        <Landing onReplay={replayJourney} />

        <section
          id="timeline"
          ref={timelineRef}
          className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:py-32"
        >
          <motion.div
            className="mx-auto mb-20 max-w-3xl text-center"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2B857]/25 bg-[#E2B857]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E2B857] backdrop-blur-xl">
              <Camera size={15} />
              Memory Timeline
            </div>
            <h2 className="text-balance font-serif text-4xl text-white sm:text-6xl">
              Every photo, a little piece of home
            </h2>
          </motion.div>
          <div className="relative">
            <motion.div
              className="absolute left-[30px] top-2 h-[calc(100%-2rem)] w-[3px] origin-top rounded-full bg-gradient-to-b from-[#E2B857] via-[#E2B857] to-transparent md:left-1/2 md:-translate-x-1/2"
              style={{ scaleY: smoothProgress, opacity: lineOpacity }}
            />
            <div className="space-y-20 sm:space-y-28">
              {milestones.map((milestone, index) => (
                <MilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  onPhotoClick={setSelectedPhoto}
                  onVoiceStart={quietMusic}
                  onVoiceStop={restoreMusic}
                />
              ))}
            </div>
          </div>
        </section>

        <FinalSection onReplay={replayJourney} />
        <PhotoLightbox selected={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      </LayoutGroup>
      <AnimatePresence>{!started && <BeginOverlay onBegin={startJourney} />}</AnimatePresence>
    </main>
  );
}
