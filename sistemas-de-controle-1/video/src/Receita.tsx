import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import './receita.css';
import logo from '../../../assets/arte/logo.svg';
import DATA from './receitas.json';
import SYNC from './receitas-sync.json';

const ease = Easing.out(Easing.cubic);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const tex = (s: string, display = false) => katex.renderToString(s, { displayMode: display, throwOnError: false, output: 'html' });
const inl = (html: string) => html.replace(/\$([^$]+)\$/g, (_, t) => tex(t));

type Item = [string, string | null, any];
type Scene = { kick: string; rail: number; items: Item[] };
type Rec = { title: string; steps: string[]; scenes: Scene[] };

function Plano({ b, t, t0 }: { b: any; t: number; t0: number }) {
  const W = 600, H = 260, cx = 360, cy = 130;
  const mx = Math.max(2.5, ...b.p.map((v: number[]) => Math.abs(v[0]) * 1.4));
  const my = Math.max(2.2, ...b.p.map((v: number[]) => Math.abs(v[1]) * 1.9));
  const kx = (cx - 20) / mx, ky = (cy - 20) / my;
  const X = (x: number) => cx + x * kx, Y = (y: number) => cy - y * ky;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect x={0} y={0} width={cx} height={H} fill={b.zones ? 'rgb(116 211 198/.14)' : 'rgb(116 211 198/.06)'} />
      {b.zones && <rect x={cx} y={0} width={W - cx} height={H} fill="rgb(255 129 117/.10)" />}
      {b.zones && <text x={16} y={H - 14} fill="var(--certo)" fontSize={22} fontWeight={700}>estável</text>}
      {b.zones && <text x={W - 16} y={H - 14} fill="var(--errado)" fontSize={22} fontWeight={700} textAnchor="end">instável</text>}
      <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--cinza)" strokeWidth={2} />
      <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--curva)" strokeWidth={3} />
      <text x={W - 8} y={cy - 10} fill="var(--apoio)" fontSize={18} textAnchor="end">Re</text>
      <text x={cx + 10} y={20} fill="var(--apoio)" fontSize={18}>jω</text>
      {b.p.map((v: number[], i: number) => {
        const k = interpolate(t - t0 - 0.3 - i * 0.25, [0, 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        const x = X(v[0]), y = Y(v[1]), d = 12 * k;
        const lab = (v[0] + '').replace('.', ',').replace('-', '−') + (v[1] ? (v[1] > 0 ? ' + ' : ' − ') + (Math.abs(v[1]) + '').replace('.', ',') + 'j' : '');
        return <g key={i} opacity={k}>
          <path d={`M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`} stroke="var(--errado)" strokeWidth={5} strokeLinecap="round" />
          <text x={x + 18} y={y + 7} fill="var(--errado)" fontSize={19} textAnchor="start" stroke="var(--pagina)" strokeWidth={5} paintOrder="stroke">{lab}</text>
        </g>;
      })}
    </svg>
  );
}

function Curva({ b, t, t0, s1, s2 }: { b: any; t: number; t0: number; s1: number; s2: number }) {
  const draw = interpolate(t - t0, [0.2, 2.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const m1 = interpolate(t - s1, [0, 0.4], [0, 1], clamp), m2 = interpolate(t - s2, [0, 0.4], [0, 1], clamp);
  return (
    <svg width={b.W} height={b.H} viewBox={`0 0 ${b.W} ${b.H}`}>
      <rect x={b.l} y={b.yb[0]} width={b.r - b.l} height={b.yb[1] - b.yb[0]} fill="rgb(116 211 198/.22)" opacity={m2} />
      <line x1={b.l} y1={b.y0} x2={b.r} y2={b.y0} stroke="var(--cinza)" strokeWidth={2} />
      <line x1={b.l} y1={10} x2={b.l} y2={b.y0} stroke="var(--cinza)" strokeWidth={2} />
      <line x1={b.l} y1={b.y1} x2={b.r} y2={b.y1} stroke="var(--cinza)" strokeDasharray="6 6" strokeWidth={2} />
      <text x={b.l - 10} y={b.y1 + 7} fill="var(--apoio)" fontSize={20} textAnchor="end">1</text>
      <text x={b.r} y={b.H - 6} fill="var(--apoio)" fontSize={18} textAnchor="end">t (s)</text>
      <path d={b.d} fill="none" stroke="var(--curva)" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      <g opacity={m1}>
        <line x1={b.tp[0]} y1={b.tp[1]} x2={b.tp[0]} y2={b.y0} stroke="var(--errado)" strokeDasharray="5 5" strokeWidth={2} />
        <circle cx={b.tp[0]} cy={b.tp[1]} r={7} fill="var(--errado)" />
        <text x={b.tp[0] + 12} y={b.tp[1] - 6} fill="var(--errado)" fontSize={20}>{b.lup}</text>
        <text x={b.tp[0]} y={b.y0 + 24} fill="var(--errado)" fontSize={19} textAnchor="middle">{b.ltp}</text>
      </g>
      <g opacity={m2}>
        <line x1={b.ts} y1={b.y1 - 40} x2={b.ts} y2={b.y0} stroke="var(--certo)" strokeDasharray="5 5" strokeWidth={2} />
        <text x={b.ts} y={b.y0 + 24} fill="var(--certo)" fontSize={19} textAnchor="middle">{b.lts}</text>
        <text x={b.r} y={b.yb[0] - 8} fill="var(--certo)" fontSize={17} textAnchor="end">faixa ±2%</text>
      </g>
    </svg>
  );
}

// Várias linhas no mesmo eixo. "em" = frase da cena (contada a partir do gráfico) em que cada parte entra.
function Graf({ b, t, starts }: { b: any; t: number; starts: number[] }) {
  const k = (em: number, d = 0.4) => interpolate(t - (starts[em] ?? starts[0]), [0.1, 0.1 + d], [0, 1], clamp);
  const cor = (c: string) => `var(--${c})`;
  return (
    <div>
      <svg width={b.W} height={b.H} viewBox={`0 0 ${b.W} ${b.H}`}>
        <defs><clipPath id="area"><rect x={b.l} y={b.tt - 6} width={b.r - b.l} height={b.H - b.tt} /></clipPath></defs>
        <line x1={b.l} y1={b.y0} x2={b.r} y2={b.y0} stroke="var(--cinza)" strokeWidth={2} />
        <line x1={b.l} y1={b.tt} x2={b.l} y2={b.H - 30} stroke="var(--cinza)" strokeWidth={2} />
        {b.ref != null && <line x1={b.l} y1={b.ref} x2={b.r} y2={b.ref} stroke="var(--cinza)" strokeDasharray="6 6" strokeWidth={2} />}
        {b.ref != null && <text x={b.l - 10} y={b.ref + 7} fill="var(--apoio)" fontSize={20} textAnchor="end">1</text>}
        <text x={b.r} y={b.H - 6} fill="var(--apoio)" fontSize={18} textAnchor="end">t (s)</text>
        {b.segs.map((s: any, i: number) => <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={cor(s.c)} strokeWidth={s.w} strokeDasharray={s.w < 4 ? '6 6' : undefined} opacity={k(s.em)} />)}
        <g clipPath="url(#area)">{b.linhas.map((L: any, i: number) => (
          <path key={i} d={L.d} fill="none" stroke={cor(L.c)} strokeWidth={4.5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k(L.em, 2.2)} />))}</g>
        {b.txts.map((x: any, i: number) => <text key={i} x={x.x} y={x.y} fill={cor(x.c)} fontSize={28} fontWeight={700} textAnchor="middle" stroke="var(--pagina)" strokeWidth={6} paintOrder="stroke" opacity={k(x.em)}>{x.s}</text>)}
      </svg>
      <div className="leg">{b.linhas.map((L: any, i: number) => <span key={i} style={{ opacity: k(L.em) }}><i style={{ background: cor(L.c) }} />{L.nome}</span>)}</div>
    </div>
  );
}

function Block({ b, t, t0, rec, starts }: { b: any; t: number; t0: number; rec: Rec; starts: number[] }) {
  const k = interpolate(t - t0, [0, 0.45], [0, 1], { ...clamp, easing: ease });
  const style = { opacity: k, transform: `translateY(${(1 - k) * 22}px)` };
  if (b.t === 'f') return <div className={'rb f' + (b.hl ? ' hl' : '')} style={style} dangerouslySetInnerHTML={{ __html: tex(b.tex, true) }} />;
  if (b.t === 'p') return <div className="rb p" style={style} dangerouslySetInnerHTML={{ __html: inl(b.html) }} />;
  if (b.t === 'box') return <div className="rb box" style={style} dangerouslySetInnerHTML={{ __html: inl(b.html) }} />;
  if (b.t === 'q') return <div className="rb q" style={style}><span className="qt">{b.tag}</span><div dangerouslySetInnerHTML={{ __html: inl(b.html) }} /></div>;
  if (b.t === 'table') return (
    <table className="rb tb" style={style}><tbody>{b.rows.map((r: string[], i: number) => (
      <tr key={i} className={b.hl === 'r' + i ? 'on' : ''}>{r.map((c, j) => i === 0 && b.rows[0][0] === '' || j === 0 ? <th key={j} dangerouslySetInnerHTML={{ __html: c }} /> : <td key={j} className={(b.hl === j && i > 0) || b.hl === 'c' + j ? 'on' : b.hl === j ? 'onh' : ''} dangerouslySetInnerHTML={{ __html: c }} />)}</tr>))}</tbody></table>);
  if (b.t === 'plano') return <div className="rb fig" style={style}><Plano b={b} t={t} t0={t0} /></div>;
  if (b.t === 'graf') return <div className="rb fig" style={style}><Graf b={b} t={t} starts={starts} /></div>;
  if (b.t === 'curva') return <div className="rb fig" style={style}><Curva b={b} t={t} t0={t0} s1={starts[1] ?? t0 + 3} s2={starts[2] ?? t0 + 6} /></div>;
  if (b.t === 'check') return (
    <div className="rb check" style={style}>{rec.steps.map((s, i) => {
      const kk = interpolate(t - t0 - 0.3 - i * 0.35, [0, 0.3], [0, 1], clamp);
      return <div key={i} className="ci" style={{ opacity: 0.25 + 0.75 * kk }}><span className="cn">{kk > 0.5 ? '✓' : i + 1}</span><span dangerouslySetInnerHTML={{ __html: s }} /></div>;
    })}</div>);
  return null;
}

export const Receita: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const rec = (DATA as any)[id] as Rec;
  const sy = (SYNC as any)[id] as { dur: number; times: [number, number][] };
  // achata as frases com índice de cena
  const flat: { sc: number; it: Item; t0: number; t1: number }[] = [];
  rec.scenes.forEach((sc, si) => sc.items.forEach((it) => { const k = flat.length; flat.push({ sc: si, it, t0: sy.times[k][0], t1: sy.times[k][1] }); }));
  const sceneStart = rec.scenes.map((_, si) => flat.find((f) => f.sc === si)!.t0 - (si ? 0.15 : 0.4));
  let si = 0; for (let k = 0; k < sceneStart.length; k++) if (sceneStart[k] <= t) si = k;
  const sc = rec.scenes[si];
  const mine = flat.filter((f) => f.sc === si);
  const starts = mine.map((f) => f.t0);
  let visible = mine.filter((f) => f.it[2] && f.t0 - 0.05 <= t);
  const chk = visible.find((f) => f.it[2].t === 'check');
  if (chk) visible = [chk];
  const fade = interpolate(t - sceneStart[si], [0, 0.35], [0, 1], clamp);
  const fullCheck = visible.some((f) => f.it[2].t === 'check');
  // legenda
  let seg = null as null | typeof flat[0]; for (const f of flat) if (f.t0 - 0.05 <= t) seg = f;
  let caption: React.ReactNode = null;
  if (seg) {
    const text = seg.it[1] || seg.it[0]; const words = text.split(' ');
    const prog = Math.max(0, Math.min(1, (t - seg.t0) / Math.max(0.3, seg.t1 - seg.t0))); let acc = 0;
    caption = words.map((w, i) => { const on = acc / text.length <= prog; acc += w.length + 1; return <React.Fragment key={i}><span className={on ? 'w on' : 'w'}>{w}</span>{' '}</React.Fragment>; });
  }
  const kickY = interpolate(t - sceneStart[si], [0, 0.5], [16, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill className="rframe">
      <Audio src={staticFile('r' + id + '/voz.wav')} />
      <div className="top"><span className="ep">RECEITA {id}</span><span className="ept">{rec.title}</span><Img className="brand" src={logo} /></div>
      <div className="kick" style={{ transform: `translateY(${kickY}px)`, opacity: fade }} dangerouslySetInnerHTML={{ __html: sc.kick }} />
      <div className="rail">
        <div className="rh">Para resolver questões assim:</div>
        {rec.steps.map((s, i) => (
          <div key={i} className={'rs' + (i === sc.rail ? ' on' : '') + (sc.rail > i || sc.rail === -1 && si > 0 && fullCheck ? ' done' : '')}>
            <span className="rn">{sc.rail > i ? '✓' : i + 1}</span><span dangerouslySetInnerHTML={{ __html: s }} />
          </div>))}
      </div>
      <div className="rstage" style={{ opacity: fade }}>
        {visible.map((f, k) => <Block key={k} b={f.it[2]} t={t} t0={f.t0} rec={rec} starts={starts.filter((x) => x >= f.t0)} />)}
      </div>
      <div className="cap"><p>{caption}</p></div>
      <div className="bar"><div style={{ width: `${(100 * frame) / durationInFrames}%` }} />{sceneStart.map((s, k) => <i key={k} style={{ left: `${(100 * s * fps) / durationInFrames}%` }} />)}</div>
    </AbsoluteFill>
  );
};
