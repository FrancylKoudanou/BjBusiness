import { useLayoutEffect, useRef, useState } from "react";
import { DieCutSticker } from "@/components/ui/VectorStickers";

// CSS scopée à .oh — calée sur le Design System BJ Business (#F4F0E8 / #202522 / #E76A38 / #FFFFFF)
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{
  --bg:#F4F0E8;
  --tx:#202522;
  --mut:rgba(32,37,34,.62);
  --card:#FFFFFF;
  --line:rgba(32,37,34,.16);
  --btn:#E76A38;
  --btntx:#FFFFFF;
  --glass1:rgba(255,255,255,.82);
  --glass2:rgba(255,255,255,.96);
  --bk:#E6E0D3;
  --ink:#202522;
  --sm:rgba(32,37,34,.66);
  position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:var(--bg);
}
.oh .stage{
  position:absolute;left:0;top:0;width:1440px;height:981px;
  transform:scale(var(--oh-s,1));transform-origin:0 0;
  font-family:var(--bj-font-sans,"Inter",system-ui,sans-serif);
  color:var(--tx);-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400;
}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* Titre principal — Sora / Manrope */
.oh .head-stack{display:contents}
.oh .h1{left:0;right:0;top:84px;text-align:center;font-family:var(--bj-font-display,"Sora","Manrope",sans-serif);color:var(--tx)}
.oh .h1 span{display:block;font-size:84px;line-height:84px;letter-spacing:-.045em}
.oh .h1 .l1{font-weight:600;color:#202522;animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .15s both}
.oh .h1 .l2{font-weight:400;color:#E76A38;animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .32s both}
.oh .sub{left:0;right:0;top:274px;text-align:center;font-size:17.5px;line-height:25px;color:var(--mut);letter-spacing:-.01em;animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .48s both}
.oh .btns{left:0;right:0;top:352px;display:flex;justify-content:center;gap:14px;animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .btn{height:48px;padding:0 26px;border-radius:24px;display:inline-flex;align-items:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer;border:none;transition:transform .2s,background-color .2s,box-shadow .2s}
.oh .go{background:var(--btn);color:var(--btntx);box-shadow:0 12px 26px -12px rgba(231,106,56,.72)}
.oh .go:hover{background:#D35928;transform:translateY(-1px)}
.oh .watch{background:var(--card);color:var(--tx);box-shadow:inset 0 0 0 1px var(--line)}
.oh .watch:hover{background:#FAF8F3;box-shadow:inset 0 0 0 1px rgba(32,37,34,.32)}
.oh .btn svg{width:13px;height:13px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go:hover svg{transform:translateX(3px)}

/* Scène 3D */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;object-fit:contain;object-position:bottom center;transform:translateZ(0);animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .man-fallback{position:absolute;left:459px;top:470px;width:520px;height:511px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;transform:translateZ(0);animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d;animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .65s both}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(32,37,34,.22);clip-path:inset(0 0 50% 0);animation:oh-facein 1.2s ease .9s both}
.oh .st{position:absolute;overflow:hidden;animation:oh-facein 1.2s ease .9s both}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,var(--glass1),var(--glass2) 42%,var(--glass1));box-shadow:inset 0 0 0 1px rgba(255,255,255,.84)}
.oh .pn.tile{box-shadow:inset 0 0 0 2px rgba(255,255,255,.72);background-size:cover;background-position:center}
.oh .pn.drk{background:linear-gradient(110deg,#202522,#2E3531 65%,#433229);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.oh .pn .ct{position:absolute;inset:0;display:flex;align-items:center;gap:11px;padding:10px 16px;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:var(--bk)!important;background-image:none!important;box-shadow:none}

/* Icônes & typographie structurée dans les panneaux de l'anneau */
.oh .pn i{
  flex:0 0 30px;width:30px;height:30px;border-radius:10px;
  display:grid;place-items:center;font-style:normal;border:1.5px solid rgba(255,255,255,.9);
  box-shadow:0 4px 10px -4px rgba(32,37,34,.28);
}
.oh .pn.drk i{border-color:rgba(255,255,255,.22)}
.oh .pn i svg{width:16px;height:16px}
.oh .pn .txt{min-width:0;flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:2px}
.oh .pn b{font-family:var(--bj-font-display,"Sora",sans-serif);font-size:15.5px;font-weight:600;letter-spacing:-.025em;color:var(--ink);line-height:1.15;white-space:nowrap}
.oh .pn small{font-size:10.5px;line-height:1.25;color:var(--sm);white-space:normal}
.oh .pn.drk b{color:#FAF8F3}
.oh .pn.drk small{color:rgba(244,240,232,.76)}
.oh .ic-t{background:#E76A38;color:#FFFFFF}
.oh .ic-d{background:#202522;color:#F4F0E8}
.oh .ic-i{background:#F4F0E8;color:#202522}
.oh .ic-o{background:linear-gradient(145deg,#F08A5D,#E76A38);color:#FFFFFF}

.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:var(--line);stroke-width:1.1}

/* Cartes flottantes */
.oh .card{position:absolute;border-radius:24px;background:var(--card);box-shadow:0 0 0 1px rgba(32,37,34,.09),0 24px 44px -22px rgba(32,37,34,.24)}
.oh .cardL{left:108px;top:256px;width:224px;height:208px;transform:rotate(-6deg);animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) .95s both}
.oh .cardR{left:1114px;top:360px;width:214px;height:192px;transform:rotate(8deg);animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.1s both}
.oh .fl{position:absolute;inset:0}
.oh .cardL .fl{animation:oh-fa 6s ease-in-out 2.1s infinite}
.oh .cardR .fl{animation:oh-fb 6.8s ease-in-out 2.5s infinite}
.oh .card h4{position:absolute;font-family:var(--bj-font-display,"Sora",sans-serif);font-size:17px;line-height:21px;font-weight:600;letter-spacing:-.025em;color:var(--tx)}
.oh .card p{position:absolute;font-size:13.5px;line-height:17.5px;color:var(--mut);letter-spacing:-.01em}
.oh .cardL h4{left:26px;top:82px}.oh .cardL p{left:26px;top:132px}
.oh .cardR h4{left:24px;top:80px}.oh .cardR p{left:24px;top:130px}
.oh .cardL .sticker-pos{position:absolute;left:22px;top:24px}
.oh .stack{position:absolute;left:24px;top:26px;display:flex}
.oh .stack i{
  width:30px;height:30px;border-radius:50%;box-shadow:0 0 0 2px var(--card);margin-right:-8px;
  display:grid;place-items:center;font-style:normal;font-family:var(--bj-font-mono,monospace);font-size:9.5px;font-weight:600;color:#202522;
}
.oh .stack i.plus,.oh .avs i.plus{background:#FFFFFF;color:#E76A38;font-size:16px;font-weight:600}

/* Badge circulaire rotatif — sans aucune bordure ni carré autour */
.oh .badge{left:1256px;top:148px;width:94px;height:94px;box-shadow:none;border:none;outline:none;background:transparent;animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) .95s both}
.oh .badge .oh-badge-ring{width:94px;height:94px;display:block;box-shadow:none;border:none;outline:none;background:transparent;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--bj-font-mono,monospace);font-size:8px;font-weight:600;letter-spacing:.17em;fill:var(--tx)}
.oh .badge .star{position:absolute;left:32.5px;top:32.5px;width:29px;height:29px;color:#E76A38;animation:oh-twinkle 4s ease-in-out 2s infinite}

/* Coins bas gauche / droite */
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.15s both}
.oh .tline,.oh .bline{height:2px;border-radius:1px;background:var(--line)}
.oh .tline{left:84px;top:731px;width:29px}
.oh .bline{left:1224px;top:814px;width:28px}
.oh .trusted{left:84px;top:747px;font-size:15px;line-height:20px;color:var(--mut);letter-spacing:-.01em}
.oh .trusted strong{font-family:var(--bj-font-mono,monospace);color:#202522;font-weight:600}
.oh .avs{left:84px;top:804px;display:flex}
.oh .avs i{
  width:32px;height:32px;border-radius:50%;box-shadow:0 0 0 2.5px var(--bg);margin-right:-8px;
  display:grid;place-items:center;font-style:normal;font-family:var(--bj-font-mono,monospace);font-size:10px;font-weight:600;color:#202522;
  animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both;
}
.oh .avs i:nth-child(1){animation-delay:1.35s}.oh .avs i:nth-child(2){animation-delay:1.43s}.oh .avs i:nth-child(3){animation-delay:1.51s}.oh .avs i:nth-child(4){animation-delay:1.59s}.oh .avs i:nth-child(5){animation-delay:1.68s}
.oh .calm{left:1270px;top:808px;font-size:15.5px;line-height:19.5px;color:var(--mut);letter-spacing:-.01em}
.oh .brs{left:1271px;top:770px;width:22px;height:24px;color:#E76A38;animation:oh-twinkle 4s ease-in-out 2s infinite}

@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-fa{0%,100%{translate:0 0}50%{translate:0 -9px}}
@keyframes oh-fb{0%,100%{translate:0 0}50%{translate:0 -8px}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}
@media (max-width:767px){
  .oh{
    height:auto !important;
    min-height:100svh;
    display:flex;
    flex-direction:column;
    justify-content:stretch;
  }
  .oh .stage{
    position:relative;
    left:auto;
    top:auto;
    width:100%;
    height:auto;
    min-height:100svh;
    transform:none !important;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    padding:24px 16px 86px;
    gap:20px;
  }
  .oh .head-stack{
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:12px;
    width:100%;
    flex:0 0 auto;
  }
  .oh .h1,.oh .sub,.oh .btns{
    position:relative;
    left:auto;
    right:auto;
    top:auto;
    width:100%;
  }
  .oh .h1 span{
    font-size:clamp(30px,8.2vw,40px);
    line-height:1.08;
  }
  .oh .sub{
    font-size:14.5px;
    line-height:1.48;
    max-width:340px;
    margin-inline:auto;
  }
  .oh .btns{
    margin-top:4px;
    flex-wrap:wrap;
    gap:10px;
  }
  .oh .btn{
    height:44px;
    padding:0 20px;
    font-size:14px;
  }
  .oh .scene{
    position:relative;
    left:auto;
    right:auto;
    top:auto;
    bottom:auto;
    width:100%;
    height:calc(520px * var(--oh-mob-s,0.48));
    min-height:0;
    flex:0 0 auto;
    perspective:1980px;
    perspective-origin:50% 54%;
    overflow:visible;
  }
  .oh .world{
    left:50%;
    right:auto;
    top:0;
    bottom:auto;
    width:1440px;
    height:981px;
    margin-left:-720px;
    margin-top:-460px;
    transform:scale(var(--oh-mob-s,0.48));
    transform-origin:720px 460px;
  }
  .oh .lines,.oh .cardL,.oh .cardR,.oh .badge,.oh .tline,.oh .bline,.oh .avs,.oh .brs,.oh .trusted,.oh .calm{
    display:none;
  }
}
@media (prefers-reduced-motion:reduce){.oh *{animation:none!important}}
`;

const TILES: Record<string, string> = {
  a: 'url("/images/tile-factory.svg")',
  b: 'url("/images/tile-port.svg")',
  c: 'url("/images/tile-corridor.svg")',
};

const RING_ICONS: Record<string, string> = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.5-2.9 8.4-7 9.5-4.1-1.1-7-5-7-9.5V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  ship: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16l2 4h14l2-4"/><path d="M5 16V9h14v7"/><path d="M9 9V5h6v4"/></svg>`,
  package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5"/><path d="M12 12v9"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/></svg>`,
  customs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 3h9l4 4v14H6V3Z"/><path d="M9 12h6M9 16h4"/></svg>`,
  factory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V10l6 4V10l6 4V10l6 4v6H3Z"/><path d="M18 10V4h3v6"/></svg>`,
  route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 17.5C14 17 10 7 15.5 6.5" stroke-dasharray="3 2.5"/></svg>`,
};

type RingCardData = [string, string, string, string];
type Panel = [number, number, number, number, string, (RingCardData | string)?];

const P: Panel[] = [
  [-18, 37, -34, 86, "card", ["ic-t", "search", "Sourcing", "Trouvez la bonne usine."]],
  [-3, 36, 98, 82, "card", ["ic-d", "shield", "Qualité", "Contrôle avant départ."]],
  [46, 41, 40, 82, "card", ["ic-o", "ship", "Fret", "Mer et air, au meilleur prix."]],
  [-54, 26, 86, 84, "tile", "a"],
  [44, 26, 152, 74, "tile", "b"],
  [-96, 40, -30, 86, "card", ["ic-i", "package", "Échantillons", "Testez avant commande."]],
  [108, 37, -26, 86, "drk-card", ["ic-t", "factory", "Direct usine", "Zéro intermédiaire."]],
  [-104, 24, 90, 76, "tile", "c"],
  [114, 39, 108, 82, "card", ["ic-t", "card", "Paiement", "Sécurisé étape par étape."]],
  [155, 37, -30, 84, "card", ["ic-d", "customs", "Douane", "Dédouanement géré."]],
  [-151, 38, -28, 84, "card", ["ic-o", "route", "Suivi live", "De l’usine à votre port."]],
  [-144, 24, 70, 72, "tile", "a"],
  [178, 25, 66, 72, "tile", "b"],
  [-176, 36, 160, 74, "card", ["ic-i", "shield", "Tarifs clairs", "Commission 3% à 8%."]],
];

function inner(k: string, x: RingCardData | string | undefined, W: string, H: number) {
  if ((k === "card" || k === "drk-card") && Array.isArray(x)) {
    const iconSvg = RING_ICONS[x[1]] || "";
    const surfaceClass = k === "drk-card" ? "drk" : "glass";
    return `<div class="pn ${surfaceClass}" style="width:${W}px;height:${H}px"><div class="ct"><i class="${x[0]}">${iconSvg}</i><div class="txt"><b>${x[2]}</b><small>${x[3]}</small></div></div></div>`;
  }
  if (k === "tile" && typeof x === "string") {
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:${TILES[x]}"></div>`;
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
  </svg>
);

const COUNTRIES = [
  { t: "CN", bg: "#E76A38", fg: "#FFFFFF" },
  { t: "TG", bg: "#E7E1D4", fg: "#202522" },
  { t: "CI", bg: "#202522", fg: "#F4F0E8" },
  { t: "SN", bg: "#FAF8F3", fg: "#202522" },
];

const CLIENTS = [
  { t: "AB", bg: "#E76A38", fg: "#FFFFFF" },
  { t: "KD", bg: "#202522", fg: "#F4F0E8" },
  { t: "MN", bg: "#E7E1D4", fg: "#202522" },
  { t: "SO", bg: "#FFFFFF", fg: "#202522" },
];

export interface OrbitHeroProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  manSrc?: string;
  ringSeconds?: number;
  className?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function OrbitHero({
  titleLine1 = "L’histoire a commencé avec",
  titleLine2 = "une simple question :",
  subtitle = "Pourquoi passer par dix intermédiaires\nquand on peut aller directement à l’usine ?",
  primaryCta = "Demander un devis",
  primaryHref = "#devis",
  secondaryCta = "Comment ça marche",
  secondaryHref = "#comment-ca-marche",
  manSrc = "/images/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp",
  ringSeconds = 46,
  className,
  onPrimaryClick,
  onSecondaryClick,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const [imageMissing, setImageMissing] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      const vh = window.innerHeight || 740;
      el.style.setProperty("--oh-s", String(w / 1440));
      const mobScale = Math.max(0.42, Math.min(0.58, (w - 16) / 760, (vh * 0.44) / 520));
      el.style.setProperty("--oh-mob-s", String(mobScale));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const spin = spinRef.current;
    if (!spin || !spin.parentNode) return;
    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    const rad = Math.PI / 180;

    spin.innerHTML = "";
    spin.parentNode.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode.insertBefore(path, spin);

    const panels = P.map((p) => {
      const phi = p[0];
      const arc = p[1];
      const y = p[2];
      const H = p[3];
      const k = p[4];
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;

      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner(k, p[5], W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos((p.phi + a) * rad) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };

    place(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => path.remove();
    }

    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  const sub = subtitle.split("\n");

  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{CSS}</style>

      <div className="stage">
        <div className="head-stack">
          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>

          <p className="abs sub">
            {sub.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>

          <div className="abs btns">
            <button
              type="button"
              className="btn go"
              onClick={() => {
                if (onPrimaryClick) onPrimaryClick();
                else window.location.hash = primaryHref;
              }}
            >
              {primaryCta} <Arrow />
            </button>
            <button
              type="button"
              className="btn watch"
              onClick={() => {
                if (onSecondaryClick) onSecondaryClick();
                else window.location.hash = secondaryHref;
              }}
            >
              {secondaryCta}
            </button>
          </div>
        </div>

        <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
          <path d="M219 446C219 540 300 680 590 712" />
          <path d="M1216 548C1214 620 1100 700 870 716" />
        </svg>

        <div className="abs scene" aria-hidden="true">
          <div className="world">
            {!imageMissing ? (
              <img
                className="man"
                src={manSrc}
                alt=""
                width={720}
                height={537}
                decoding="async"
                {...({ fetchpriority: "high" } as Record<string, string>)}
                onError={() => setImageMissing(true)}
              />
            ) : (
              <div className="man-fallback">
                <svg viewBox="0 0 360 390" className="w-[380px] h-[410px]" fill="none">
                  <ellipse cx="180" cy="382" rx="146" ry="44" fill="#202522" fillOpacity="0.1" />
                  <path
                    d="M66 390 C78 312 126 276 180 276 C234 276 282 312 294 390 Z"
                    fill="#202522"
                  />
                  <circle cx="180" cy="176" r="68" fill="#202522" />
                  <circle cx="180" cy="176" r="56" fill="#2C322E" />
                </svg>
              </div>
            )}
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        {/* Carte flottante gauche avec sticker vectoriel (sans emoji) */}
        <div className="card cardL">
          <div className="fl">
            <div className="sticker-pos">
              <DieCutSticker glyph="factory" label="USINE" tone="terracotta" rotate="0deg" />
            </div>
            <h4>
              Direct usine.
              <br />
              Zéro intermédiaire.
            </h4>
            <p>
              Des prix d’usine,
              <br />
              sans marges cachées.
            </p>
          </div>
        </div>

        {/* Carte flottante droite */}
        <div className="card cardR">
          <div className="fl">
            <span className="stack">
              {COUNTRIES.map((c) => (
                <i key={c.t} style={{ background: c.bg, color: c.fg }}>
                  {c.t}
                </i>
              ))}
              <i className="plus">+</i>
            </span>
            <h4>
              Un seul contact,
              <br />
              de Chine à chez vous.
            </h4>
            <p>
              Suivi de commande
              <br />
              en temps réel.
            </p>
          </div>
        </div>

        {/* Badge rotatif (aucun carré ni bordure autour) */}
        <div className="abs badge" aria-hidden="true">
          <svg className="oh-badge-ring" viewBox="0 0 90 90">
            <defs>
              <path
                id="oh-circ"
                d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
                fill="none"
                stroke="none"
              />
            </defs>
            <text>
              <textPath href="#oh-circ" startOffset="0" textLength="222">
                DE L’USINE À VOTRE PORT • CHINE – AFRIQUE •
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="currentColor" />
          </svg>
        </div>

        {/* Coins bas */}
        <span className="abs tline corner" />
        <p className="abs trusted corner">
          <strong>+500</strong> importateurs africains
          <br />
          nous font confiance.
        </p>
        <div className="abs avs">
          {CLIENTS.map((c) => (
            <i key={c.t} style={{ background: c.bg, color: c.fg }}>
              {c.t}
            </i>
          ))}
          <i className="plus">+</i>
        </div>

        <svg className="abs brs" viewBox="-11 -12 22 24" aria-hidden="true">
          <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="currentColor" />
        </svg>
        <span className="abs bline corner" />
        <p className="abs calm corner">
          Moins d’intermédiaires.
          <br />
          Plus de marge.
        </p>
      </div>
    </section>
  );
}

export default OrbitHero;
