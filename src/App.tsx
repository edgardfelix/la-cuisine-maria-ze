import { useEffect, useMemo, useRef, useState } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import { addItem, buildOrderMessage, cartCount, changeQty, knownTotal, type CartItem } from './cart';
import * as M from './data/media';

const WA = '41772217325';

type Dish = { id: string; name: string; desc: string; price: number; cat: string; img: string; tag?: string };

const MENU: Dish[] = [
  { id: 'marmita', name: 'Marmita caseira', desc: 'Acima de dez marmitas, cada uma sai por CHF 12, com acompanhamentos à escolha.', price: 12, cat: 'Marmitas', img: M.marmita, tag: 'Acima de 10' },
  { id: 'paoqueijo', name: 'Pão de queijo', desc: '15 unidades, 750g, com queijo gruyère, grana padano, mozzarella e emmental. Recheados sob encomenda.', price: 10, cat: 'Marmitas', img: M.paoqueijo, tag: 'O melhor de Genebra' },
  { id: 'sopa-grao', name: 'Sopa de grão com espinafre', desc: 'Sopa caseira e tradicional, feita com amor.', price: 10, cat: 'Sopas e caldos', img: M.sopa },
  { id: 'sopa-ervilha', name: 'Sopa de ervilhas', desc: 'Sopa caseira e tradicional, feita com amor.', price: 10, cat: 'Sopas e caldos', img: M.sopa },
  { id: 'sopa-legumes', name: 'Sopa de legumes', desc: 'Sopa caseira e tradicional, feita com amor.', price: 10, cat: 'Sopas e caldos', img: M.sopa },
  { id: 'caldo-frango', name: 'Caldo de frango e milho', desc: 'Caldo cremoso, sabor de casa.', price: 15, cat: 'Sopas e caldos', img: M.caldoverde },
  { id: 'caldo-feijao', name: 'Caldo de feijão com bacon', desc: 'Caldo cremoso, sabor de casa.', price: 15, cat: 'Sopas e caldos', img: M.caldoverde },
  { id: 'caldo-verde', name: 'Caldo verde', desc: 'O clássico português, do jeito tradicional.', price: 15, cat: 'Sopas e caldos', img: M.caldoverde },
  { id: 'esp-costela', name: 'Caldo especial de costela', desc: 'Caldo especial da casa, encorpado e cheio de sabor.', price: 20, cat: 'Sopas e caldos', img: M.camarao, tag: 'Especial' },
  { id: 'esp-mocoto', name: 'Caldo especial de mocotó', desc: 'Caldo especial da casa, encorpado e cheio de sabor.', price: 20, cat: 'Sopas e caldos', img: M.camarao, tag: 'Especial' },
  { id: 'esp-camarao', name: 'Caldo especial de camarão', desc: 'Caldo especial da casa, encorpado e cheio de sabor.', price: 20, cat: 'Sopas e caldos', img: M.camarao, tag: 'Especial' },
  { id: 'esp-marisco', name: 'Caldo especial de marisco', desc: 'Caldo especial da casa, encorpado e cheio de sabor.', price: 20, cat: 'Sopas e caldos', img: M.camarao, tag: 'Especial' },
  { id: 'esp-peixe', name: 'Caldo especial de peixe', desc: 'Caldo especial da casa, encorpado e cheio de sabor.', price: 20, cat: 'Sopas e caldos', img: M.camarao, tag: 'Especial' },
  { id: 'moqueca', name: 'Moqueca', desc: 'Prato brasileiro tradicional, tempero com amor, essência e sabor.', price: 15, cat: 'Pratos', img: M.tilapia },
  { id: 'bac-natas', name: 'Bacalhau com natas', desc: 'Clássico português, cremoso e dourado no forno.', price: 15, cat: 'Pratos', img: M.tilapia },
  { id: 'bac-espiritual', name: 'Bacalhau espiritual', desc: 'Clássico português, leve e cheio de sabor.', price: 15, cat: 'Pratos', img: M.tilapia },
  { id: 'tilapia', name: 'Filé de tilápia com molho de camarão', desc: 'Acompanha arroz soltinho, como na foto da casa.', price: 15, cat: 'Pratos', img: M.tilapia, tag: 'Da foto' },
  { id: 'caril-camarao', name: 'Caril de camarão', desc: 'Molho aromático e camarões no ponto.', price: 15, cat: 'Pratos', img: M.camarao },
  { id: 'ragu-vitela', name: 'Ragu de vitela com legumes', desc: 'Cozido devagar, molho encorpado.', price: 15, cat: 'Pratos', img: M.travessas },
  { id: 'strogonoff', name: 'Strogonoff de frango ou de vitela', desc: 'Cremoso, do jeito que a família gosta.', price: 15, cat: 'Pratos', img: M.travessas },
  { id: 'parmegiana', name: 'Bife ou frango à parmegiana', desc: 'Empanado, molho de tomate e queijo gratinado.', price: 15, cat: 'Pratos', img: M.travessas },
  { id: 'ragu-porco', name: 'Ragu de porco com pimentos', desc: 'Sabor tradicional português.', price: 15, cat: 'Pratos', img: M.travessas },
  { id: 'almondegas', name: 'Almôndegas ao molho de tomate', desc: 'Caseiras, macias e bem temperadas.', price: 15, cat: 'Pratos', img: M.travessas },
  { id: 'sobrecoxa', name: 'Sobrecoxa de frango ao molho de tomate', desc: 'Suculenta, com molho caseiro.', price: 15, cat: 'Pratos', img: M.marmita },
  { id: 'frango-caril', name: 'Frango ao caril', desc: 'Molho aromático e frango macio.', price: 15, cat: 'Pratos', img: M.marmita },
  { id: 'polvo', name: 'Polvo grelhado', desc: 'Da cozinha portuguesa da casa, com ervas frescas.', price: 15, cat: 'Pratos', img: M.polvo },
  { id: 'bolo-abacaxi', name: 'Bolo de abacaxi caramelizado', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
  { id: 'bolo-milho', name: 'Bolo de milho', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
  { id: 'bolo-chocolate', name: 'Bolo de chocolate', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
  { id: 'bolo-cenoura', name: 'Bolo de cenoura com cobertura de chocolate', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
  { id: 'mousse-maracuja', name: 'Mousse de maracujá', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
  { id: 'manjar', name: 'Manjar branco com calda de ameixa', desc: 'Sobremesa caseira da casa.', price: 4, cat: 'Sobremesas', img: M.sobremesas },
];

const CATS = ['Todos', 'Marmitas', 'Sopas e caldos', 'Pratos', 'Sobremesas'];

const fadeUp = keyframes`from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}`;
const breathe = keyframes`0%,100%{transform:scale(1)}50%{transform:scale(1.045)}`;
const shine = keyframes`0%{transform:translateX(-130%) skewX(-18deg)}100%{transform:translateX(240%) skewX(-18deg)}`;
const marquee = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;
const floaty = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}`;
const loadBar = keyframes`from{width:0}to{width:100%}`;

const Global = createGlobalStyle`
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{font-family:Georgia,'Times New Roman',serif;background:#f7efdd;color:#2b1d12;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  img{max-width:100%;display:block}
  button{font-family:inherit;cursor:pointer}
  ::selection{background:#7a1220;color:#fff}
`;

const Loader = styled.div<{ $gone: boolean }>`
  position:fixed;inset:0;z-index:90;background:#173d1e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;
  opacity:${(p) => (p.$gone ? 0 : 1)};pointer-events:${(p) => (p.$gone ? 'none' : 'auto')};transition:opacity .7s ease;
  h2{color:#f7efdd;font-size:clamp(26px,6vw,40px);font-style:italic;text-align:center;padding:0 20px}
  p{color:#f3d27a;letter-spacing:.22em;text-transform:uppercase;font-size:12px;font-family:Arial,sans-serif}
  .bar{width:min(240px,60vw);height:4px;background:rgba(247,239,221,.25);border-radius:4px;overflow:hidden}
  .bar i{display:block;height:100%;background:linear-gradient(90deg,#f3d27a,#b91c2e);animation:${loadBar} 1s ease forwards}
`;

const Header = styled.header`
  position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;
  padding:14px clamp(16px,4vw,44px);background:rgba(23,61,30,.82);backdrop-filter:blur(14px);color:#f7efdd;
  border-bottom:1px solid rgba(243,210,122,.35);
  .brand{display:flex;align-items:center;gap:12px}
  .mark{width:42px;height:42px;border-radius:12px;background:#f7efdd;color:#173d1e;display:grid;place-items:center;font-size:24px;font-style:italic;border:2px solid #f3d27a}
  .brand b{font-size:clamp(15px,3.4vw,20px);font-style:italic;line-height:1.1}
  .brand small{display:block;font-family:Arial,sans-serif;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#f3d27a}
  nav{display:flex;gap:20px;font-family:Arial,sans-serif;font-size:14px}
  nav a{color:#f7efdd;text-decoration:none}
  nav a:hover{color:#f3d27a}
  @media(max-width:640px){nav{display:none}}
`;

const CartBtn = styled.button`
  position:relative;background:#b91c2e;color:#fff;border:none;border-radius:12px;padding:11px 18px;font-family:Arial,sans-serif;font-weight:700;font-size:14px;
  box-shadow:0 8px 22px rgba(185,28,46,.4);transition:transform .2s;
  &:hover{transform:translateY(-2px)}
  span{position:absolute;top:-8px;right:-8px;background:#f3d27a;color:#173d1e;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-size:12px}
`;

const Hero = styled.section`
  position:relative;min-height:100svh;display:flex;align-items:flex-end;overflow:hidden;background:#173d1e;
  .bg{position:absolute;inset:-6% 0;background:url(${M.marmitas}) center/cover;will-change:transform}
  .veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,61,30,.55),rgba(23,61,30,.15) 40%,rgba(20,38,20,.92) 88%)}
  .inner{position:relative;z-index:2;width:100%;max-width:1180px;margin:0 auto;padding:130px clamp(18px,5vw,48px) 56px;color:#f7efdd;text-align:center}
  .kicker{font-family:Arial,sans-serif;letter-spacing:.26em;text-transform:uppercase;font-size:12px;color:#f3d27a;animation:${fadeUp} .8s .1s both}
  h1{font-size:clamp(42px,9vw,92px);line-height:1.02;font-style:italic;margin:16px auto 18px;max-width:900px;animation:${fadeUp} .8s .25s both;text-shadow:0 6px 30px rgba(0,0,0,.45)}
  h1 em{color:#f3d27a}
  .sub{font-size:clamp(17px,3.6vw,23px);max-width:680px;margin:0 auto 30px;line-height:1.5;animation:${fadeUp} .8s .4s both}
  .ctas{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;animation:${fadeUp} .8s .55s both}
  .glass{margin:40px auto 0;max-width:860px;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(247,239,221,.22);border:1px solid rgba(243,210,122,.45);border-radius:20px;overflow:hidden;backdrop-filter:blur(14px);animation:${fadeUp} .8s .7s both}
  .glass div{background:rgba(23,61,30,.55);padding:20px 14px}
  .glass b{display:block;font-size:clamp(20px,4.6vw,30px);color:#f3d27a}
  .glass small{font-family:Arial,sans-serif;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#f7efdd}
  @media(max-width:640px){.glass{grid-template-columns:1fr}.glass div{padding:14px}}
`;

const Btn = styled.a<{ $ghost?: boolean }>`
  display:inline-block;text-decoration:none;border-radius:14px;padding:16px 30px;font-family:Arial,sans-serif;font-weight:700;font-size:16px;transition:transform .2s,box-shadow .2s;
  ${(p) => p.$ghost
    ? 'background:rgba(247,239,221,.14);color:#f7efdd;border:1px solid rgba(243,210,122,.7);backdrop-filter:blur(8px)'
    : 'background:#b91c2e;color:#fff;box-shadow:0 14px 34px rgba(185,28,46,.45)'}
  &:hover{transform:translateY(-3px)}
`;

const Marquee = styled.div`
  background:#7a1220;color:#f7efdd;overflow:hidden;padding:13px 0;border-block:2px solid #f3d27a;
  .track{display:flex;gap:44px;width:max-content;animation:${marquee} 26s linear infinite;font-style:italic;font-size:17px;white-space:nowrap}
`;

const Section = styled.section`
  max-width:1180px;margin:0 auto;padding:clamp(56px,9vw,96px) clamp(18px,5vw,48px);
  .kicker{font-family:Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;font-size:12px;color:#b91c2e;text-align:center}
  h2{font-size:clamp(32px,6.4vw,54px);font-style:italic;text-align:center;color:#173d1e;margin:12px auto 14px;max-width:820px;line-height:1.12}
  .lead{text-align:center;max-width:680px;margin:0 auto 40px;font-size:18px;line-height:1.6;color:#5b4632}
`;

const Reveal = styled.div<{ $in: boolean }>`
  opacity:${(p) => (p.$in ? 1 : 0)};transform:${(p) => (p.$in ? 'none' : 'translateY(34px)')};transition:opacity .8s ease,transform .8s ease;
`;

const Highlights = styled.div`
  display:grid;grid-template-columns:repeat(4,1fr);gap:16px;
  @media(max-width:900px){grid-template-columns:repeat(2,1fr)}
  figure{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:3/3.6;box-shadow:0 18px 40px rgba(43,29,18,.25)}
  figure img{width:100%;height:100%;object-fit:cover;animation:${breathe} 7s ease-in-out infinite}
  figure:nth-child(even) img{animation-direction:reverse}
  figure::after{content:'';position:absolute;top:0;bottom:0;width:45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:${shine} 4.5s ease-in-out infinite}
  figcaption{position:absolute;left:0;right:0;bottom:0;padding:34px 16px 14px;background:linear-gradient(transparent,rgba(20,38,20,.9));color:#f7efdd;font-style:italic;font-size:18px;z-index:2}
  figcaption small{display:block;font-family:Arial,sans-serif;font-style:normal;font-size:12px;color:#f3d27a;margin-top:3px}
`;

const Filters = styled.div`
  display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:34px;
  button{border:1.5px solid #173d1e;background:transparent;color:#173d1e;border-radius:12px;padding:10px 20px;font-family:Arial,sans-serif;font-weight:700;font-size:14px;transition:all .2s}
  button.on{background:#173d1e;color:#f3d27a}
  button:hover{transform:translateY(-2px)}
`;

const Grid = styled.div`
  display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  @media(max-width:980px){grid-template-columns:repeat(2,1fr)}
  @media(max-width:600px){grid-template-columns:1fr}
`;

const Card = styled.article`
  background:#fffaf0;border:1px solid #e7d9bd;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;
  box-shadow:0 12px 32px rgba(43,29,18,.12);transition:transform .3s,box-shadow .3s;animation:${fadeUp} .6s both;
  &:hover{transform:translateY(-6px);box-shadow:0 24px 48px rgba(43,29,18,.2)}
  .ph{position:relative;aspect-ratio:16/10;overflow:hidden}
  .ph img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
  &:hover .ph img{transform:scale(1.07)}
  .tag{position:absolute;top:12px;left:12px;background:#b91c2e;color:#fff;font-family:Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:6px 11px;border-radius:9px;z-index:2}
  .body{padding:20px;display:flex;flex-direction:column;gap:8px;flex:1}
  h3{font-size:21px;color:#173d1e;line-height:1.25}
  p{font-size:15px;line-height:1.55;color:#5b4632;flex:1}
  .row{display:flex;align-items:center;justify-content:space-between;margin-top:8px}
  .price{font-size:23px;font-weight:bold;color:#7a1220}
  .add{background:#173d1e;color:#f3d27a;border:none;border-radius:11px;padding:11px 18px;font-family:Arial,sans-serif;font-weight:700;font-size:14px;transition:all .2s}
  .add:hover{background:#b91c2e;color:#fff;transform:translateY(-2px)}
`;

const Natal = styled.section`
  background:linear-gradient(160deg,#3d0a12,#7a1220 55%,#173d1e);color:#f7efdd;position:relative;overflow:hidden;
  .wrap{max-width:1180px;margin:0 auto;padding:clamp(56px,9vw,96px) clamp(18px,5vw,48px);display:grid;grid-template-columns:1.05fr .95fr;gap:44px;align-items:center}
  @media(max-width:860px){.wrap{grid-template-columns:1fr}}
  .kicker{font-family:Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;font-size:12px;color:#f3d27a}
  h2{font-size:clamp(34px,6.6vw,58px);font-style:italic;line-height:1.1;margin:12px 0 16px}
  p{font-size:18px;line-height:1.65;color:#f1e4c8}
  ul{list-style:none;margin:24px 0;display:grid;gap:12px;font-size:16.5px}
  li{display:flex;gap:12px;align-items:baseline}
  li b{color:#f3d27a;white-space:nowrap}
  .photos{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .photos figure{border-radius:20px;overflow:hidden;box-shadow:0 22px 48px rgba(0,0,0,.4);position:relative}
  .photos figure:first-child{grid-column:1/-1;aspect-ratio:16/8}
  .photos figure:not(:first-child){aspect-ratio:1}
  .photos img{width:100%;height:100%;object-fit:cover;animation:${breathe} 8s ease-in-out infinite}
  .photos figure:nth-child(2) img{animation-direction:reverse}
`;

const About = styled.div`
  display:grid;grid-template-columns:.92fr 1.08fr;gap:48px;align-items:center;
  @media(max-width:860px){grid-template-columns:1fr}
  .ph{position:relative;border-radius:26px;overflow:hidden;box-shadow:0 28px 60px rgba(43,29,18,.3)}
  .ph img{width:100%;aspect-ratio:4/4.6;object-fit:cover}
  .badge{position:absolute;left:16px;bottom:16px;background:rgba(23,61,30,.82);backdrop-filter:blur(10px);color:#f7efdd;border:1px solid rgba(243,210,122,.55);border-radius:16px;padding:14px 18px;font-style:italic}
  .badge b{color:#f3d27a}
  h2{text-align:left;margin-inline:0}
  .kicker{text-align:left}
  p{font-size:18px;line-height:1.7;color:#5b4632;margin-bottom:16px}
  .points{display:grid;gap:14px;margin-top:24px}
  .points div{background:#fffaf0;border:1px solid #e7d9bd;border-left:5px solid #b91c2e;border-radius:14px;padding:16px 18px}
  .points b{color:#173d1e;display:block;font-size:17px;margin-bottom:3px}
  .points span{color:#5b4632;font-size:15px;line-height:1.5}
`;

const Steps = styled.div`
  display:grid;grid-template-columns:repeat(3,1fr);gap:18px;
  @media(max-width:820px){grid-template-columns:1fr}
  div{background:rgba(255,250,240,.75);border:1px solid #e7d9bd;border-radius:22px;padding:30px 24px;text-align:center;backdrop-filter:blur(8px);transition:transform .3s}
  div:hover{transform:translateY(-6px)}
  i{font-style:normal;font-family:Arial,sans-serif;font-weight:800;color:#b91c2e;font-size:15px;letter-spacing:.2em}
  h3{color:#173d1e;font-size:23px;font-style:italic;margin:12px 0 8px}
  p{color:#5b4632;line-height:1.6;font-size:15.5px}
`;

const Footer = styled.footer`
  background:#173d1e;color:#f7efdd;text-align:center;padding:64px 20px 40px;
  h2{font-style:italic;font-size:clamp(30px,6vw,48px);margin-bottom:14px}
  p{color:#e9dcbc;max-width:560px;margin:0 auto 28px;line-height:1.65;font-size:17px}
  .meta{margin-top:44px;padding-top:22px;border-top:1px solid rgba(243,210,122,.3);font-family:Arial,sans-serif;font-size:13px;color:#cbbd97;display:grid;gap:6px}
  a{color:#f3d27a}
`;

const FloatWa = styled.a`
  position:fixed;right:18px;bottom:18px;z-index:55;background:#1faa55;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-weight:700;
  padding:15px 22px;border-radius:14px;box-shadow:0 16px 38px rgba(31,170,85,.45);animation:${floaty} 3.4s ease-in-out infinite;
`;

const DrawerWrap = styled.div<{ $open: boolean }>`
  position:fixed;inset:0;z-index:70;pointer-events:${(p) => (p.$open ? 'auto' : 'none')};
  .scrim{position:absolute;inset:0;background:rgba(20,38,20,.6);backdrop-filter:blur(4px);opacity:${(p) => (p.$open ? 1 : 0)};transition:opacity .35s}
  aside{position:absolute;top:0;right:0;bottom:0;width:min(430px,94vw);background:#fffaf0;transform:translateX(${(p) => (p.$open ? '0' : '105%')});transition:transform .45s cubic-bezier(.22,1,.36,1);display:flex;flex-direction:column;box-shadow:-24px 0 60px rgba(0,0,0,.3)}
  .head{display:flex;justify-content:space-between;align-items:center;padding:22px;border-bottom:1px solid #e7d9bd}
  .head h3{color:#173d1e;font-style:italic;font-size:25px}
  .head button{background:none;border:none;font-size:26px;color:#7a1220}
  .items{flex:1;overflow-y:auto;padding:18px 22px;display:grid;gap:14px;align-content:start}
  .empty{text-align:center;color:#5b4632;padding:40px 10px;line-height:1.6}
  .item{display:flex;justify-content:space-between;gap:12px;background:#fff;border:1px solid #e7d9bd;border-radius:14px;padding:14px}
  .item b{color:#173d1e;font-size:15.5px;line-height:1.35}
  .item small{color:#7a1220;font-family:Arial,sans-serif;font-weight:700}
  .qty{display:flex;align-items:center;gap:9px}
  .qty button{width:30px;height:30px;border-radius:9px;border:1.5px solid #173d1e;background:#fff;color:#173d1e;font-weight:800}
  .form{padding:18px 22px;border-top:1px solid #e7d9bd;display:grid;gap:11px;background:#f7efdd}
  .form input,.form textarea{width:100%;border:1.5px solid #d9c69c;border-radius:11px;padding:12px 14px;font-family:Arial,sans-serif;font-size:15px;background:#fff;color:#2b1d12}
  .total{display:flex;justify-content:space-between;font-size:19px;color:#173d1e}
  .total b{color:#7a1220}
  .send{background:#1faa55;color:#fff;border:none;border-radius:13px;padding:16px;font-family:Arial,sans-serif;font-weight:800;font-size:16px}
  .send:disabled{opacity:.45}
`;

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [inside, setInside] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setInside(true)),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inside };
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('Todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [parallax, setParallax] = useState(0);
  const r1 = useReveal();
  const r2 = useReveal();
  const r3 = useReveal();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1050);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setParallax(Math.min(window.scrollY * 0.22, 190));
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const dishes = useMemo(() => (cat === 'Todos' ? MENU : MENU.filter((d) => d.cat === cat)), [cat]);
  const count = cartCount(cart);
  const total = knownTotal(cart);

  const add = (d: Dish) => {
    setCart((c) => addItem(c, { id: d.id, name: d.name, price: d.price }));
    try {
      const ctx = new AudioContext();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.2);
    } catch { /* som é opcional */ }
  };

  const checkout = () => {
    const msg = buildOrderMessage(cart, name, address, note);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <>
      <Global />
      <Loader $gone={!loading} aria-hidden={!loading}>
        <p>Genebra · Suíça</p>
        <h2>La Cuisine de Maria et Zé</h2>
        <div className="bar"><i /></div>
      </Loader>

      <Header>
        <div className="brand">
          <div className="mark">M</div>
          <b>La Cuisine de Maria et Zé<small>Recettes savoureuses avec amour</small></b>
        </div>
        <nav>
          <a href="#cardapio">Cardápio</a>
          <a href="#natal">Menu de Natal</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#como">Como encomendar</a>
        </nav>
        <CartBtn onClick={() => setOpen(true)}>Meu pedido{count > 0 && <span>{count}</span>}</CartBtn>
      </Header>

      <Hero>
        <div className="bg" style={{ transform: `translateY(${parallax}px) scale(1.06)` }} />
        <div className="veil" />
        <div className="inner">
          <p className="kicker">Comida caseira em Genebra</p>
          <h1>Tempero com amor, <em>essência e sabor</em></h1>
          <p className="sub">Marmitas, sopas, caldos e pratos brasileiros e portugueses feitos em família, para a sua família sorrir ao redor da mesa.</p>
          <div className="ctas">
            <Btn href="#cardapio">Ver o cardápio</Btn>
            <Btn $ghost href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Encomendar no WhatsApp</Btn>
          </div>
          <div className="glass">
            <div><b>CHF 12</b><small>Marmita acima de 10 unidades</small></div>
            <div><b>CHF 5</b><small>Taxa de entrega</small></div>
            <div><b>Catering</b><small>Para o seu evento</small></div>
          </div>
        </div>
      </Hero>

      <Marquee aria-hidden="true">
        <div className="track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>Sopas · Caldos · Pão de queijo · Pratos brasileiros e portugueses · Bolos caseiros · Sobremesas · Catering ·&nbsp;</span>
          ))}
        </div>
      </Marquee>

      <Section>
        <Reveal ref={r1.ref} $in={r1.inside}>
          <p className="kicker">Da nossa cozinha</p>
          <h2>Muito mais que refeição, uma porção de afeto</h2>
          <p className="lead">Qualidade, bom preço e muito afeto em cada encomenda, do jantar da semana ao fim de semana fora sem perder tempo no fogão.</p>
          <Highlights>
            <figure><img src={M.marmitas} alt="Marmitas caseiras prontas para entrega" loading="lazy" /><figcaption>Marmitas da semana<small>Acompanhamentos à escolha</small></figcaption></figure>
            <figure><img src={M.polvo} alt="Polvo grelhado com ervas frescas" loading="lazy" /><figcaption>Cozinha portuguesa<small>Tradição à mesa</small></figcaption></figure>
            <figure><img src={M.paoqueijo} alt="Pão de queijo dourado" loading="lazy" /><figcaption>Pão de queijo<small>15 unidades por CHF 10</small></figcaption></figure>
            <figure><img src={M.travessas} alt="Travessas de comida caseira para encomenda" loading="lazy" /><figcaption>Encomendas da família<small>Jantar e fim de semana</small></figcaption></figure>
          </Highlights>
        </Reveal>
      </Section>

      <Section id="cardapio">
        <p className="kicker">Cardápio</p>
        <h2>Sabor caseiro, feito com amor</h2>
        <p className="lead">Escolha os pratos, monte o pedido e finalize no WhatsApp. A gente confirma a encomenda e a entrega com você.</p>
        <Filters>
          {CATS.map((c) => (
            <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </Filters>
        <Grid>
          {dishes.map((d, i) => (
            <Card key={d.id} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
              <div className="ph">
                {d.tag && <span className="tag">{d.tag}</span>}
                <img src={d.img} alt={d.name} loading="lazy" />
              </div>
              <div className="body">
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
                <div className="row">
                  <span className="price">CHF {d.price}</span>
                  <button className="add" onClick={() => add(d)}>Adicionar</button>
                </div>
              </div>
            </Card>
          ))}
        </Grid>
      </Section>

      <Natal id="natal">
        <div className="wrap">
          <Reveal ref={r2.ref} $in={r2.inside}>
            <p className="kicker">Menu de Natal</p>
            <h2>Sabor, tradição e muito amor para a sua ceia</h2>
            <p>Encomendas até o dia 20/12, com entregas no dia 24/12 até às 17h e taxa de entrega de CHF 5.</p>
            <ul>
              <li><b>CHF 1</b> Croquetes, rissois de camarão, coxinha e pão de queijo recheado, a unidade</li>
              <li><b>CHF 25/kg</b> Bacalhau com natas e bacalhau espiritual</li>
              <li><b>CHF 12</b> Tilápia ao forno com camarão, por pessoa</li>
              <li><b>CHF 8</b> Sobremesas em doses individuais, como tiramisú e mousse de maracujá</li>
              <li><b>A combinar</b> Lombo recheado, pernil assado e aba de novinho assado</li>
            </ul>
            <Btn href={`https://wa.me/${WA}?text=${encodeURIComponent('Olá, Maria e Zé! Quero encomendar do Menu de Natal.')}`} target="_blank" rel="noreferrer">Encomendar a ceia</Btn>
          </Reveal>
          <div className="photos">
            <figure><img src={M.natalcarne} alt="Carne assada da ceia de Natal" loading="lazy" /></figure>
            <figure><img src={M.tiramisu} alt="Sobremesas individuais de Natal" loading="lazy" /></figure>
            <figure><img src={M.sobremesas} alt="Bolos e mousses caseiros" loading="lazy" /></figure>
          </div>
        </div>
      </Natal>

      <Section id="sobre">
        <Reveal ref={r3.ref} $in={r3.inside}>
          <About>
            <div className="ph">
              <img src={M.duo} alt="Maria e Zé, cozinheiros da La Cuisine de Maria et Zé" loading="lazy" />
              <div className="badge"><b>Maria e Zé</b><br />Recettes savoureuses avec amour</div>
            </div>
            <div>
              <p className="kicker">Sobre nós</p>
              <h2>Nossa família trabalha com amor e dedicação</h2>
              <p>Comida caseira e tradicional, brasileira e portuguesa, preparada em Genebra com o compromisso de entregar qualidade, bom preço e muito afeto.</p>
              <p>Da marmita da semana ao catering do seu evento, cada prato sai da nossa cozinha como se fosse para a nossa própria mesa.</p>
              <div className="points">
                <div><b>Refeições da semana</b><span>Marmitas e jantares sob encomenda, com acompanhamentos à escolha.</span></div>
                <div><b>Catering para eventos</b><span>Aniversários, reuniões e ocasiões especiais, com menu sob medida.</span></div>
                <div><b>Entrega em Genebra</b><span>Taxa de entrega de CHF 5, combinada na encomenda pelo WhatsApp.</span></div>
              </div>
            </div>
          </About>
        </Reveal>
      </Section>

      <Section id="como">
        <p className="kicker">Como encomendar</p>
        <h2>Simples, do cardápio à sua mesa</h2>
        <p className="lead">Sem complicação: você escolhe, a gente cozinha com amor e entrega.</p>
        <Steps>
          <div><i>PASSO 1</i><h3>Escolha no cardápio</h3><p>Marmitas, caldos, pratos e sobremesas, com preços claros em francos.</p></div>
          <div><i>PASSO 2</i><h3>Finalize no WhatsApp</h3><p>O pedido chega organizado para a Maria e o Zé, com nome, endereço e observação.</p></div>
          <div><i>PASSO 3</i><h3>Receba e aproveite</h3><p>Confirmamos a encomenda e a entrega. Você só senta à mesa e sorri.</p></div>
        </Steps>
      </Section>

      <Footer>
        <h2>Leve uma porção de afeto para casa</h2>
        <p>Encomende pelo WhatsApp +41 77 221 73 25 ou pelo segundo número +41 78 354 62 40. Genebra, Suíça.</p>
        <Btn href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Chamar no WhatsApp</Btn>
        <div className="meta">
          <span>La Cuisine de Maria et Zé · <a href="https://www.instagram.com/la_cuisine_de_maria_et_ze/" target="_blank" rel="noreferrer">@la_cuisine_de_maria_et_ze</a></span>
          <span>Prévia criada pela E.F Solutions</span>
        </div>
      </Footer>

      <FloatWa href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp</FloatWa>

      <DrawerWrap $open={open} aria-hidden={!open}>
        <div className="scrim" onClick={() => setOpen(false)} />
        <aside>
          <div className="head">
            <h3>Meu pedido</h3>
            <button onClick={() => setOpen(false)} aria-label="Fechar pedido">×</button>
          </div>
          <div className="items">
            {cart.length === 0 && <p className="empty">Seu pedido ainda está vazio.<br />Escolha um prato no cardápio e toque em Adicionar.</p>}
            {cart.map((i) => (
              <div className="item" key={i.id}>
                <div>
                  <b>{i.name}</b><br />
                  <small>CHF {(i.price ?? 0) * i.qty}</small>
                </div>
                <div className="qty">
                  <button onClick={() => setCart((c) => changeQty(c, i.id, -1))} aria-label="Diminuir">−</button>
                  <b>{i.qty}</b>
                  <button onClick={() => setCart((c) => changeQty(c, i.id, 1))} aria-label="Aumentar">+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="form">
            <input placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Endereço de entrega" value={address} onChange={(e) => setAddress(e.target.value)} />
            <textarea placeholder="Observação (dia, horário, acompanhamentos)" rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
            <div className="total"><span>Total dos itens</span><b>CHF {total}</b></div>
            <button className="send" disabled={cart.length === 0} onClick={checkout}>Enviar pedido no WhatsApp</button>
          </div>
        </aside>
      </DrawerWrap>
    </>
  );
}
