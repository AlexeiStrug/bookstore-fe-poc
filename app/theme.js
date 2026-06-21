// Folio site — self-contained theme engine.
// Presets + hex→ramp generator + localStorage persistence. Plain JS (no Babel),
// loaded early on every page so the saved theme applies before first paint.
(function () {
  // ---------- color math ----------
  function hexToRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255];}
  function rgbToHex(r,g,b){const c=x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0');return '#'+c(r)+c(g)+c(b);}
  function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h,s,l=(mx+mn)/2;if(mx===mn){h=s=0;}else{const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);switch(mx){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h/=6;}return [h*360,s*100,l*100];}
  function hslToHex(h,s,l){h/=360;s/=100;l/=100;const f=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};let r,g,b;if(s===0){r=g=b=l;}else{const q=l<0.5?l*(1+s):l+s-l*s;const p=2*l-q;r=f(p,q,h+1/3);g=f(p,q,h);b=f(p,q,h-1/3);}return rgbToHex(r*255,g*255,b*255);}
  function ramp(base,steps){const [h,s]=rgbToHsl(...hexToRgb(base));const o={};steps.forEach(([k,L,sM])=>{o[k]=hslToHex(h,Math.min(100,s*sM),L);});return o;}
  const INK_STEPS=[['50',96,0.45],['100',91,0.55],['200',82,0.65],['300',68,0.75],['400',52,0.9],['500',40,1],['600',33,1.05],['700',28,1.1],['800',23,1.12],['900',15,1.15],['950',10,1.18]];
  const EMBER_STEPS=[['50',95,0.6],['100',90,0.7],['200',80,0.85],['400',62,1],['500',50,1],['600',43,1.05],['700',35,1.08]];
  function brandVars(base){const r=ramp(base,INK_STEPS);const v={};Object.entries(r).forEach(([k,val])=>v['--ink-'+k]=val);return v;}
  function accentVars(base,rating){const r=ramp(base,EMBER_STEPS);const v={};Object.entries(r).forEach(([k,val])=>v['--ember-'+k]=val);v['--rating']=rating||'#D99A2B';return v;}

  // ---------- presets ----------
  const BRAND={'Ink Blue':'#1E3A5F','Forest':'#1F5141','Plum':'#4A3363','Charcoal':'#2C3742','Burgundy':'#5E2235','Espresso':'#4A3525','Midnight':'#1B2A4A'};
  const ACCENT={'Terracotta':'#C2603A','Amber':'#CE8E1E','Rose':'#C2486A','Teal':'#2C8E7E','Coral':'#D45C4E','Violet':'#7A52B3','Olive':'#7E8B3A'};
  const PAPER={
    'Warm paper':{'--paper-50':'#FCFAF5','--paper-100':'#F7F1E7','--paper-200':'#EFE6D6','--paper-300':'#E2D5BF'},
    'Cool white':{'--paper-50':'#FCFCFD','--paper-100':'#F4F6F8','--paper-200':'#E7ECF0','--paper-300':'#D8DFE6'},
    'Cream':{'--paper-50':'#FAF4E6','--paper-100':'#F3EAD4','--paper-200':'#E9DCBE','--paper-300':'#DCCAA3'},
    'Soft gray':{'--paper-50':'#FAFAFA','--paper-100':'#F2F2F3','--paper-200':'#E6E6E8','--paper-300':'#D6D6D9'},
    'Sand':{'--paper-50':'#F8F5EF','--paper-100':'#EFEADF','--paper-200':'#E2D9C8','--paper-300':'#D0C3AB'},
  };
  function paperVars(name){const p=PAPER[name];if(!p)return{};return Object.assign({},p,{'--surface-page':p['--paper-50'],'--surface-alt':p['--paper-100'],'--surface-sunken':p['--paper-100']});}
  const RADIUS={
    'Compact':{'--radius-book':'2px','--radius-sm':'4px','--radius-md':'6px','--radius-lg':'8px','--radius-xl':'12px','--radius-2xl':'16px'},
    'Default':{'--radius-book':'3px','--radius-sm':'6px','--radius-md':'8px','--radius-lg':'12px','--radius-xl':'16px','--radius-2xl':'24px'},
    'Rounded':{'--radius-book':'4px','--radius-sm':'8px','--radius-md':'12px','--radius-lg':'18px','--radius-xl':'24px','--radius-2xl':'32px'},
  };
  const DENSITY={'Compact':0.82,'Cozy':1,'Comfortable':1.18};
  const SPACE_BASE={'--space-1':4,'--space-2':8,'--space-3':12,'--space-4':16,'--space-5':20,'--space-6':24,'--space-8':32,'--space-10':40,'--space-12':48,'--space-16':64,'--space-20':80,'--space-24':96,'--space-32':128};
  function densityVars(name){const m=DENSITY[name]||1;const v={};Object.entries(SPACE_BASE).forEach(([k,val])=>v[k]=Math.round(val*m)+'px');return v;}
  const ELEVATION={
    'Flat':{'--shadow-xs':'0 0 0 1px rgba(20,39,59,.05)','--shadow-sm':'0 0 0 1px rgba(20,39,59,.07)','--shadow-md':'0 1px 2px rgba(20,39,59,.06)','--shadow-lg':'0 2px 6px rgba(20,39,59,.08)','--shadow-book':'0 2px 6px rgba(20,39,59,.14)'},
    'Soft':{'--shadow-xs':'0 1px 2px rgba(20,39,59,.06)','--shadow-sm':'0 1px 3px rgba(20,39,59,.08), 0 1px 2px rgba(20,39,59,.04)','--shadow-md':'0 4px 12px rgba(20,39,59,.08), 0 1px 3px rgba(20,39,59,.05)','--shadow-lg':'0 12px 28px rgba(20,39,59,.12), 0 2px 6px rgba(20,39,59,.06)','--shadow-book':'0 10px 24px rgba(20,39,59,.20), 0 2px 6px rgba(20,39,59,.12)'},
    'Lifted':{'--shadow-xs':'0 1px 3px rgba(20,39,59,.10)','--shadow-sm':'0 3px 8px rgba(20,39,59,.13)','--shadow-md':'0 8px 22px rgba(20,39,59,.16), 0 2px 6px rgba(20,39,59,.08)','--shadow-lg':'0 20px 44px rgba(20,39,59,.20), 0 4px 12px rgba(20,39,59,.10)','--shadow-book':'0 18px 40px rgba(20,39,59,.28), 0 4px 10px rgba(20,39,59,.16)'},
  };
  const DISPLAY={'Newsreader':"'Newsreader', Georgia, serif",'Playfair Display':"'Playfair Display', Georgia, serif",'Spectral':"'Spectral', Georgia, serif",'Libre Baskerville':"'Libre Baskerville', Georgia, serif",'Plus Jakarta Sans':"'Plus Jakarta Sans', system-ui, sans-serif"};
  const SANS={'Hanken Grotesk':"'Hanken Grotesk', system-ui, sans-serif",'Plus Jakarta Sans':"'Plus Jakarta Sans', system-ui, sans-serif",'Work Sans':"'Work Sans', system-ui, sans-serif",'Public Sans':"'Public Sans', system-ui, sans-serif"};
  const TEXT_BASE={'--text-2xs':11,'--text-xs':12,'--text-sm':13,'--text-base':15,'--text-md':17,'--text-lg':20,'--text-xl':24,'--text-2xl':30,'--text-3xl':38,'--text-4xl':48,'--text-5xl':60,'--text-6xl':76};
  function typeScaleVars(m){m=m||1;const v={};Object.entries(TEXT_BASE).forEach(([k,val])=>v[k]=+(val*m).toFixed(2)+'px');return v;}

  const DEFAULTS={brand:'Ink Blue',brandColor:'#1E3A5F',accent:'Terracotta',accentColor:'#C2603A',paper:'Warm paper',display:'Newsreader',sans:'Hanken Grotesk',radius:'Rounded',density:'Cozy',elevation:'Soft',typeScale:1};
  const KEY='folio.theme.v1';

  function load(){try{return Object.assign({},DEFAULTS,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return Object.assign({},DEFAULTS);}}
  function save(t){try{localStorage.setItem(KEY,JSON.stringify(t));}catch(e){}}

  function apply(t){
    const r=document.documentElement.style;
    const set=m=>m&&Object.entries(m).forEach(([k,v])=>r.setProperty(k,v));
    const brandHex=t.brand==='Custom'?(t.brandColor||'#1E3A5F'):(BRAND[t.brand]||BRAND['Ink Blue']);
    const accentHex=t.accent==='Custom'?(t.accentColor||'#C2603A'):(ACCENT[t.accent]||ACCENT['Terracotta']);
    set(brandVars(brandHex));set(accentVars(accentHex));set(paperVars(t.paper));
    set(RADIUS[t.radius]);set(densityVars(t.density));set(ELEVATION[t.elevation]);set(typeScaleVars(t.typeScale));
    if(DISPLAY[t.display])r.setProperty('--font-display',DISPLAY[t.display]);
    if(SANS[t.sans])r.setProperty('--font-sans',SANS[t.sans]);
  }

  window.FOLIO_THEME={
    DEFAULTS, load, save, apply,
    brands:Object.keys(BRAND), accents:Object.keys(ACCENT), papers:Object.keys(PAPER),
    radii:Object.keys(RADIUS), densities:Object.keys(DENSITY), elevations:Object.keys(ELEVATION),
    displays:Object.keys(DISPLAY), sansList:Object.keys(SANS),
    swatch:{
      brand:Object.assign({},BRAND), accent:Object.assign({},ACCENT),
      paper:Object.fromEntries(Object.entries(PAPER).map(([k,v])=>[k,v['--paper-50']])),
    },
    brandVars, accentVars,
  };

  // Apply saved theme immediately (before React mounts) to avoid a flash of defaults.
  apply(load());
})();
