import{_ as e,f as t,m as n}from"./index-CHwrL5oD.js";var r=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),i=e=>{let t=Number(e);return Number.isFinite(t)?t.toFixed(2).replace(`.`,`,`):`—`},a=e=>Number.isFinite(e)?(e>0?`+`:``)+e.toFixed(2).replace(`.`,`,`):`—`;function o(e){let t=Number(e);return!Number.isInteger(t)||t<=0?`—`:t===1?`1er`:`${t}e`}async function s(e){try{if(n[e]&&typeof n[e].toArray==`function`)return await n[e].toArray()}catch{}return[]}function c(e){if(!e.length)return null;let t=[...e].sort((e,t)=>e-t),n=Math.floor(t.length/2);return t.length%2==0?(t[n-1]+t[n])/2:t[n]}function l(e,t){if(!e.length||t===null)return null;let n=e.reduce((e,n)=>e+(n-t)**2,0)/e.length;return Math.sqrt(n)}function u(e){let t=Number(e);return t===1?`1er Semestre`:t===2?`2nd Semestre`:t?`Semestre ${t}`:``}function d(e){let t=u(e.semestre),n=e.devoir!==void 0&&e.devoir!==null&&e.devoir!==``?`Devoir ${e.devoir}`:`Évaluation`;return t?`${t} · ${n}`:n}function f(e,t=`#0f5132`,n=140){if(!e.filter(e=>e.valeur!==null&&Number.isFinite(e.valeur)).length)return`<div style="padding:14px;text-align:center;color:#6c757d;background:#f8f9fa;border-radius:6px;font-size:12px;">Aucune donnée disponible pour tracer la courbe.</div>`;let a=Math.max(320,e.length*95),o=a-36-24,s=n-20-34,c=e.length>1?o/(e.length-1):o/2,l=e.map((t,n)=>{let r=e.length>1?36+n*c:36+c,i=t.valeur!==null&&Number.isFinite(t.valeur)?20+s-Math.max(0,Math.min(20,t.valeur))/20*s:null;return{...t,x:r,y:i}}),u=[],d=[];for(let e of l)e.y===null?d.length&&(u.push(d.join(` `)),d=[]):d.push(`${e.x.toFixed(1)},${e.y.toFixed(1)}`);return d.length&&u.push(d.join(` `)),`
    <div style="overflow-x:auto;background:#fff;border:1px solid #e9ecef;border-radius:8px;padding:8px;">
      <svg viewBox="0 0 ${a} ${n}" style="width:100%;max-width:${a}px;height:${n}px;display:block;font-family:sans-serif;">
        <line x1="36" y1="${20+s/2}" x2="${a-24}" y2="${20+s/2}" stroke="#dee2e6" stroke-dasharray="4,3" />
        <text x="6" y="24" font-size="10" fill="#6c757d">20</text>
        <text x="6" y="${20+s/2+3}" font-size="10" fill="#6c757d">10</text>
        <text x="10" y="${20+s+3}" font-size="10" fill="#6c757d">0</text>
        ${u.map(e=>`<polyline fill="none" stroke="${t}" stroke-width="2.5" points="${e}" />`).join(``)}
        ${l.map(e=>`
          ${e.y===null?``:`
            <circle cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="4" fill="${t}" />
            <text x="${e.x.toFixed(1)}" y="${(e.y-7).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#212529">${i(e.valeur)}</text>
          `}
          <text x="${e.x.toFixed(1)}" y="${n-10}" text-anchor="middle" font-size="10" fill="#495057">${r(e.label)}</text>
        `).join(``)}
      </svg>
    </div>
  `}async function p(n){let[p,m,h,g,_]=await Promise.all([s(`eleves`),s(`classes`),s(`notes`),s(`groupesCoefficients`),s(`params`)]),v=e=>_.find(t=>t.cle===e||t.id===e)?.valeur||``,y=v(`etablissement`)||`DiscipliSoft`,b=v(`annee`)||``,x=new Map(m.map(e=>[Number(e.id),e.nom||`Classe ${e.id}`])),S=[...new Set([...m.map(e=>e.nom).filter(Boolean),...p.map(e=>x.get(Number(e.classeId))).filter(Boolean)])].sort((e,t)=>e.localeCompare(t,`fr`)),C=h.map(t=>({...t,eleveId:Number(t.eleveId),semestre:Number(t.semestre||1),devoir:Number(t.devoir||1),matiere:String(t.matiere||``).trim(),noteVal:e(t.note)})).filter(e=>Number.isFinite(e.eleveId)&&e.noteVal!==null&&e.matiere),w=[...new Set(C.map(e=>u(e.semestre)).filter(Boolean))].sort((e,t)=>e.localeCompare(t,`fr`)),T=[...new Set(C.map(e=>d(e)))],E=[...new Set(C.map(e=>e.matiere))].sort((e,t)=>e.localeCompare(t,`fr`));n.innerHTML=`
    <section class="carte" id="zone-perf-imprimable">
      <div class="no-print" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h2 style="margin:0 0 4px 0;">Analyse de performance</h2>
          <small style="color:#6c757d;">${r(y)}${b?` · `+r(b):``}</small>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btn-export-csv-perf" class="btn" style="background:#0a2540;color:#fff;">⬇ Export CSV</button>
          <button type="button" id="btn-imprimer-perf" class="btn" style="background:#0f5132;color:#fff;">🖨 Imprimer</button>
        </div>
      </div>

      <div class="no-print" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:12px;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;">
          Classe
          <select id="perf-classe" style="padding:7px;border:1px solid #ced4da;border-radius:6px;background:#fff;">
            <option value="">Toutes les classes</option>
            ${S.map(e=>`<option value="${r(e)}">${r(e)}</option>`).join(``)}
          </select>
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;">
          Matière
          <select id="perf-matiere" style="padding:7px;border:1px solid #ced4da;border-radius:6px;background:#fff;">
            <option value="">Toutes les matières</option>
            ${E.map(e=>`<option value="${r(e)}">${r(e)}</option>`).join(``)}
          </select>
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;">
          Période
          <select id="perf-periode" style="padding:7px;border:1px solid #ced4da;border-radius:6px;background:#fff;">
            <option value="">Toutes périodes</option>
            ${w.map(e=>`<option value="${r(e)}">${r(e)}</option>`).join(``)}
          </select>
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;">
          Devoir analysé
          <select id="perf-devoir" style="padding:7px;border:1px solid #ced4da;border-radius:6px;background:#fff;">
            <option value="__DERNIER__">Dernier devoir disponible</option>
            ${T.map(e=>`<option value="${r(e)}">${r(e)}</option>`).join(``)}
          </select>
        </label>
      </div>

      <div class="no-print" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:12px;background:#f8f9fa;padding:8px 10px;border-radius:6px;margin-bottom:16px;">
        <label style="display:inline-flex;align-items:center;gap:6px;">
          Seuil réussite :
          <input id="perf-seuil" type="number" step="0.5" min="0" max="20" value="10" style="width:62px;padding:4px 6px;border:1px solid #ced4da;border-radius:4px;" /> /20
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;">
          Écart significatif (±) :
          <input id="perf-ecart" type="number" step="0.5" min="0.5" max="10" value="2" style="width:62px;padding:4px 6px;border:1px solid #ced4da;border-radius:4px;" /> pts
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;">
          Comparer :
          <select id="perf-comp-a" style="padding:4px 6px;border:1px solid #ced4da;border-radius:4px;background:#fff;"></select>
          <span>→</span>
          <select id="perf-comp-b" style="padding:4px 6px;border:1px solid #ced4da;border-radius:4px;background:#fff;"></select>
        </label>
      </div>

      <div id="perf-rendu"></div>

      <footer class="print-footer" style="margin-top:24px;padding-top:10px;border-top:1px solid #dee2e6;font-size:11px;color:#6c757d;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span><strong>DiscipliSoft</strong> · Analyse de performance</span>
        <span>Imprimé le ${r(new Date().toLocaleString(`fr-FR`))}</span>
        <span>Concepteur : AMOUSSOU Atizoun Plateny (atizoun@gmail.com · 01 97 74 40 35)</span>
      </footer>
    </section>
  `;let D=n.querySelector(`#perf-classe`),O=n.querySelector(`#perf-matiere`),k=n.querySelector(`#perf-periode`),A=n.querySelector(`#perf-devoir`),ee=n.querySelector(`#perf-seuil`),te=n.querySelector(`#perf-ecart`),j=n.querySelector(`#perf-comp-a`),M=n.querySelector(`#perf-comp-b`),N=n.querySelector(`#perf-rendu`),P=``;function ne(e){let t=Number(e.classeId);return g.find(e=>Array.isArray(e.classeIds)&&e.classeIds.includes(t))?.coefficients||{}}function re(e,n){let r=C.filter(t=>t.eleveId===e);if(!r.length)return null;let i=new Map;for(let e of r)i.has(e.matiere)||i.set(e.matiere,[]),i.get(e.matiere).push(e.noteVal);let a=[...i.entries()].map(([e,t])=>({matiere:e,note:t.reduce((e,t)=>e+t,0)/t.length}));if(n&&Object.keys(n).length){let e=t(a,n);if(e.moyenne!==null)return e.moyenne}return a.reduce((e,t)=>e+t.note,0)/a.length}function ie(e){let t=j.value,n=M.value,i=e.map(e=>`<option value="${r(e)}">${r(e)}</option>`).join(``);j.innerHTML=i,M.innerHTML=i,e.length&&(j.value=e.includes(t)?t:e[Math.max(0,e.length-2)],M.value=e.includes(n)?n:e[e.length-1])}let F=!1,I=!1;function L(){let e=D.value,t=O.value,s=k.value,m=Math.max(0,Math.min(20,Number(ee.value)||10)),h=Math.max(.1,Number(te.value)||2),g=p.filter(t=>{let n=x.get(Number(t.classeId))||``;return!e||n===e}),_=new Set(g.map(e=>Number(e.id))),v=C.filter(e=>!(!_.has(e.eleveId)||s&&u(e.semestre)!==s||t&&e.matiere!==t)),y=[...new Set(v.map(e=>d(e)))];ie(y);let b=A.value===`__DERNIER__`||!y.includes(A.value)?y[y.length-1]||null:A.value,S=b?v.filter(e=>d(e)===b):[],w=new Map;for(let e of S)w.has(e.eleveId)||w.set(e.eleveId,[]),w.get(e.eleveId).push(e.noteVal);let T=g.map(e=>{let t=Number(e.id),n=w.get(t),r=n&&n.length?n.reduce((e,t)=>e+t,0)/n.length:null;return{eleve:e,nomComplet:[e.nom,e.prenom].filter(Boolean).join(` `)||`Élève #${t}`,classe:x.get(Number(e.classeId))||`—`,note:r}}),E=T.map(e=>e.note).filter(e=>e!==null),R=E.length?E.reduce((e,t)=>e+t,0)/E.length:null,z=E.length?Math.min(...E):null,B=E.length?Math.max(...E):null,V=e=>{let t=e.eleve||{};return`${[t.nom,t.prenom].filter(Boolean).join(`, `)||e.nomComplet||`—`} - ${t.sexe?String(t.sexe).trim().toUpperCase():`—`}`},H=B===null?[]:T.filter(e=>e.note!==null&&Math.abs(e.note-B)<.005).map(e=>`+ Forte note : ${i(B)} - ${V(e)}`),U=z===null?[]:T.filter(e=>e.note!==null&&Math.abs(e.note-z)<.005).map(e=>`- Faible note : ${i(z)} - ${V(e)}`),ae=c(E),oe=l(E,R),se=E.filter(e=>e>=m).length,W=E.length?se/E.length*100:null,ce=R===null?0:E.filter(e=>e<R).length,G=[{label:`0 – 5`,min:0,max:5,count:0},{label:`5 – 10`,min:5,max:10,count:0},{label:`10 – 15`,min:10,max:15,count:0},{label:`15 – 20`,min:15,max:20.01,count:0}];for(let e of E){let t=G.find(t=>e>=t.min&&e<t.max);t&&(t.count+=1)}let le=Math.max(1,...G.map(e=>e.count)),K=[...T].sort((e,t)=>(t.note??-1)-(e.note??-1)||e.nomComplet.localeCompare(t.nomComplet,`fr`)).map((e,t)=>({...e,rang:e.note===null?null:t+1})),ue=C.filter(e=>!_.has(e.eleveId)||s&&u(e.semestre)!==s||b&&d(e)!==b?!1:e.matiere&&Number.isFinite(e.noteVal)),q=new Map;for(let e of ue)q.has(e.matiere)||q.set(e.matiere,[]),q.get(e.matiere).push(e.noteVal);let J=[...q.entries()].map(([e,t])=>{let n=t.length;return{matiere:e,nb:n,moy:t.reduce((e,t)=>e+t,0)/n,tauxReussite:t.filter(e=>e>=m).length/n*100}}),de=[...J].sort((e,t)=>t.moy-e.moy||t.tauxReussite-e.tauxReussite||e.matiere.localeCompare(t.matiere,`fr`)).slice(0,2),fe=[...J].sort((e,t)=>e.moy-t.moy||e.tauxReussite-t.tauxReussite||e.matiere.localeCompare(t.matiere,`fr`)).slice(0,2),pe=y.map(e=>{let t=v.filter(t=>d(t)===e),n=new Map;for(let e of t)n.has(e.eleveId)||n.set(e.eleveId,[]),n.get(e.eleveId).push(e.noteVal);let r=[...n.values()].map(e=>e.reduce((e,t)=>e+t,0)/e.length);return{label:e,valeur:r.length?r.reduce((e,t)=>e+t,0)/r.length:null}}),Y=j.value,X=M.value,Z=g.map(e=>{let t=Number(e.id),n=y.map(e=>{let n=v.filter(n=>n.eleveId===t&&d(n)===e);return n.length?n.reduce((e,t)=>e+t.noteVal,0)/n.length:null}),r=n.filter(e=>e!==null),a=r.length?r[r.length-1]:null,o=r.length>=2?r[r.length-2]:null,c=a!==null&&o!==null?a-o:null,l=`=`;c!==null&&c>0?l=`↑`:c!==null&&c<0&&(l=`↓`);let f=c!==null&&c>=h,p=c!==null&&c<=-h,g=Y?(()=>{let e=v.filter(e=>e.eleveId===t&&d(e)===Y);return e.length?e.reduce((e,t)=>e+t.noteVal,0)/e.length:null})():null,_=X?(()=>{let e=v.filter(e=>e.eleveId===t&&d(e)===X);return e.length?e.reduce((e,t)=>e+t.noteVal,0)/e.length:null})():null,b=g!==null&&_!==null?_-g:null,S=re(t,ne(e)),w=C.filter(e=>e.eleveId===t&&(!s||u(e.semestre)===s)),T=new Map;for(let e of w)T.has(e.matiere)||T.set(e.matiere,[]),T.get(e.matiere).push(e.noteVal);let E=[...T.entries()].map(([e,t])=>({mat:e,moy:t.reduce((e,t)=>e+t,0)/t.length})).sort((e,t)=>t.moy-e.moy),D=E.length?`${E[0].mat} (${i(E[0].moy)})`:`—`,O=E.length?`${E[E.length-1].mat} (${i(E[E.length-1].moy)})`:`—`,k=0;for(let e=1;e<r.length;e++)r[e]<r[e-1]?k+=1:k=0;let A=S!==null&&S<m||a!==null&&a<m||p||k>=2;return{id:t,nomComplet:[e.nom,e.prenom].filter(Boolean).join(` `)||`Élève #${t}`,classe:x.get(Number(e.classeId))||`—`,serieNotes:n,derniere:a,precedente:o,variation:c,signeVar:l,progSignif:f,baisseSignif:p,baissesConsecutives:k,calcCompA:g,calcCompB:_,diffComp:b,moyGen:S,pointFort:D,pointFaible:O,enDifficulte:A}}),Q=Z.filter(e=>e.enDifficulte),me=n.querySelector(`#perf-eleve-select`)?.value||(Z[0]?String(Z[0].id):``),$=Z.find(e=>String(e.id)===String(me))||Z[0]||null,he=$?K.find(e=>Number(e.eleve.id)===$.id)?.rang??`—`:`—`,ge=$?f(y.map((e,t)=>({label:e,valeur:$.serieNotes[t]})),`#0a2540`,135):``,_e=[`Eleve;Classe;Derniere_Note;Variation_Precedente;Moyenne_Generale;Point_Fort;Point_Faible;Alerte`];for(let e of Z)_e.push([`"${e.nomComplet.replace(/"/g,`""`)}"`,`"${e.classe.replace(/"/g,`""`)}"`,i(e.derniere),a(e.variation),i(e.moyGen),`"${e.pointFort.replace(/"/g,`""`)}"`,`"${e.pointFaible.replace(/"/g,`""`)}"`,e.enDifficulte?`OUI`:`NON`].join(`;`));P=_e.join(`
`),N.innerHTML=`
      <!-- 1. ANALYSE PAR DEVOIR -->
      <div style="margin-bottom:22px;">
        <h3 style="margin:0 0 10px 0;font-size:15px;">1. Analyse par devoir — ${r(b||`Aucun devoir`)}</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:10px;align-items:stretch;margin-bottom:12px;">
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Moyenne classe</div>
            <div style="font-size:17px;font-weight:700;color:#0a2540;">${i(R)}</div>
          </div>
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Max / Min</div>
            <div style="font-size:15px;font-weight:700;">${i(B)} / ${i(z)}</div>
            ${H.length?H.map(e=>`<div style="font-size:10.5px;color:#0f5132;margin-top:4px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;">${r(e)}</div>`).join(``):`<div style="font-size:10.5px;color:#0f5132;margin-top:4px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;">+ Forte note : —</div>`}
            ${U.length?U.map(e=>`<div style="font-size:10.5px;color:#b02a37;margin-top:3px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;">${r(e)}</div>`).join(``):`<div style="font-size:10.5px;color:#b02a37;margin-top:3px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;">- Faible note : —</div>`}
          </div>
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Note du milieu (Médiane)</div>
            <div style="font-size:17px;font-weight:700;">${i(ae)}</div>
            <div style="font-size:10px;color:#6c757d;margin-top:2px;">50 % au-dessus / 50 % en dessous</div>
          </div>
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Dispersion des notes (Écart-type)</div>
            <div style="font-size:17px;font-weight:700;">${i(oe)}</div>
            <div style="font-size:10px;color:#6c757d;margin-top:2px;">Écart moyen à la moyenne</div>
          </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px;align-items:stretch;margin-bottom:12px;">
          <div style="padding:9px;border:1px solid #badbcc;border-radius:7px;background:#f8fffb;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;font-weight:700;color:#0f5132;margin-bottom:4px;">Matières les plus réussies (Top 2)</div>
            ${de.length?de.map((e,t)=>`<div style="font-size:11.5px;color:#212529;margin-top:4px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;"><strong>${t+1}. ${r(e.matiere)}</strong> — Moy. <strong>${i(e.moy)}</strong> (${i(e.tauxReussite)}% ≥ ${m}, ${e.nb} note${e.nb>1?`s`:``})</div>`).join(``):`<div style="font-size:11px;color:#6c757d;">Aucune donnée disponible pour ces filtres.</div>`}
          </div>
          <div style="padding:9px;border:1px solid #f5c2c7;border-radius:7px;background:#fff8f8;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;font-weight:700;color:#842029;margin-bottom:4px;">Matières les plus fragiles (2 plus faibles)</div>
            ${fe.length?fe.map((e,t)=>`<div style="font-size:11.5px;color:#212529;margin-top:4px;line-height:1.35;overflow-wrap:anywhere;word-break:break-word;"><strong>${t+1}. ${r(e.matiere)}</strong> — Moy. <strong>${i(e.moy)}</strong> (${i(e.tauxReussite)}% ≥ ${m}, ${e.nb} note${e.nb>1?`s`:``})</div>`).join(``):`<div style="font-size:11px;color:#6c757d;">Aucune donnée disponible pour ces filtres.</div>`}
          </div>
        </div>
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Réussite (≥ ${m})</div>
            <div style="font-size:17px;font-weight:700;color:#0f5132;">${W===null?`—`:W.toFixed(1).replace(`.`,`,`)+`%`}</div>
          </div>
          <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
            <div style="font-size:11px;color:#6c757d;">Sous la moyenne</div>
            <div style="font-size:17px;font-weight:700;color:#b02a37;">${ce}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;background:#f8f9fa;padding:10px;border-radius:8px;border:1px solid #e9ecef;">
          ${G.map(e=>{let t=Math.round(e.count/le*100);return`
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
                <div style="font-size:11px;font-weight:700;">${e.count}</div>
                <div style="width:100%;height:56px;display:flex;align-items:flex-end;background:#e9ecef;border-radius:4px;overflow:hidden;">
                  <div style="width:100%;height:${t}%;background:#0f5132;transition:height 0.2s;"></div>
                </div>
                <div style="font-size:11px;color:#495057;">${r(e.label)}</div>
              </div>
            `}).join(``)}
        </div>

        <div class="no-print" style="margin-bottom:10px;">
        <button type="button" id="btn-toggle-classement-devoir" class="btn" style="background:#e9ecef;color:#212529;border:1px solid #ced4da;font-size:12px;padding:5px 10px;">
          ${F?`Masquer le classement des élèves`:`Afficher le classement des élèves`}
        </button>
      </div>
      <div id="bloc-tableau-classement-devoir" class="${F?``:`no-print`}" style="${F?``:`display:none;`}overflow-x:auto;">
        <table class="table" style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead>
            <tr style="background:#f1f3f5;text-align:left;">
              <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Rang</th>
              <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Élève</th>
              <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Classe</th>
              <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Note</th>
            </tr>
          </thead>
          <tbody>
            ${K.length?K.map(e=>`
              <tr>
                <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${o(e.rang)}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;"><strong>${r(e.nomComplet)}</strong></td>
                <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${r(e.classe)}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;font-weight:700;color:${e.note===null?`#6c757d`:e.note>=m?`#0f5132`:`#b02a37`};">${i(e.note)}</td>
              </tr>
            `).join(``):`<tr><td colspan="4" style="padding:10px;text-align:center;color:#6c757d;">Aucune note sur ce devoir.</td></tr>`}
          </tbody>
        </table>
      </div>
      </div>

      <!-- 2. ÉVOLUTION D'UN DEVOIR À L'AUTRE -->
      <div style="margin-bottom:22px;">
        <h3 style="margin:0 0 10px 0;font-size:15px;">2. Évolution d'un devoir à l'autre</h3>
        ${f(pe,`#0f5132`,140)}

        <div style="display:flex;flex-wrap:wrap;gap:12px;margin:10px 0;font-size:12px;">
          <span style="padding:4px 8px;border-radius:5px;background:#e8f5ee;color:#0f5132;font-weight:600;">
            Progression ≥ +${i(h)} : ${Z.filter(e=>e.progSignif).length} élève(s)
          </span>
          <span style="padding:4px 8px;border-radius:5px;background:#fff5f5;color:#b02a37;font-weight:600;">
            Baisse ≥ -${i(h)} : ${Z.filter(e=>e.baisseSignif).length} élève(s)
          </span>
        </div>

        <div class="no-print" style="margin-top:8px;margin-bottom:8px;">
          <button type="button" id="btn-toggle-evolution-devoirs" class="btn" style="background:#e9ecef;color:#212529;border:1px solid #ced4da;font-size:12px;padding:5px 10px;">
            ${I?`Masquer l'évolution des devoirs`:`Afficher l'évolution des devoirs`}
          </button>
        </div>
        <div id="bloc-tableau-evolution-devoirs" class="${I?``:`no-print`}" style="${I?``:`display:none;`}overflow-x:auto;margin-top:8px;">
          <table class="table" style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:#f1f3f5;text-align:left;">
                <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Élève</th>
                ${y.map(e=>`<th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">${r(e)}</th>`).join(``)}
                <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Variation</th>
                <th style="padding:6px 8px;border-bottom:1px solid #dee2e6;">Comp. (${r(Y||`—`)} → ${r(X||`—`)})</th>
              </tr>
            </thead>
            <tbody>
              ${Z.length?Z.map(e=>`
                <tr>
                  <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;"><strong>${r(e.nomComplet)}</strong></td>
                  ${e.serieNotes.map(e=>`<td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${i(e)}</td>`).join(``)}
                  <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;font-weight:700;color:${e.variation===null?`#6c757d`:e.variation>0?`#0f5132`:e.variation<0?`#b02a37`:`#495057`};">
                    ${e.variation===null?`—`:`${e.signeVar} ${a(e.variation)}`}
                  </td>
                  <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${a(e.diffComp)}</td>
                </tr>
              `).join(``):`<tr><td colspan="${y.length+3}" style="padding:10px;text-align:center;color:#6c757d;">Aucune donnée d'évolution.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 3. ANALYSE INDIVIDUELLE -->
      <div style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15px;">3. Analyse individuelle</h3>
          <select id="perf-eleve-select" class="no-print" style="padding:6px 8px;border:1px solid #ced4da;border-radius:6px;background:#fff;font-size:12px;">
            ${Z.map(e=>`<option value="${e.id}" ${$&&e.id===$.id?`selected`:``}>${r(e.nomComplet)} (${r(e.classe)})</option>`).join(``)}
          </select>
        </div>
        ${$?`
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px;">
            <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
              <div style="font-size:11px;color:#6c757d;">Moyenne élève</div>
              <div style="font-size:16px;font-weight:700;">${i($.moyGen)}</div>
            </div>
            <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
              <div style="font-size:11px;color:#6c757d;">Rang devoir</div>
              <div style="font-size:16px;font-weight:700;">${o(he)}</div>
            </div>
            <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
              <div style="font-size:11px;color:#6c757d;">Écart vs classe</div>
              <div style="font-size:16px;font-weight:700;">${a($.derniere!==null&&R!==null?$.derniere-R:null)}</div>
            </div>
            <div style="padding:9px;border:1px solid #dee2e6;border-radius:7px;background:#fff;min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;box-sizing:border-box;">
              <div style="font-size:11px;color:#6c757d;">Point fort / faible</div>
              <div style="font-size:12px;font-weight:600;">+ ${r($.pointFort)}<br><span style="color:#b02a37;">- ${r($.pointFaible)}</span></div>
            </div>
          </div>
          ${ge}
        `:`<div style="color:#6c757d;font-size:12px;">Aucun élève sélectionné.</div>`}
      </div>

      <!-- 4. ALERTES ET EXPORT -->
      <div>
        <h3 style="margin:0 0 8px 0;font-size:15px;">4. Alertes — Élèves en difficulté (${Q.length})</h3>
        ${Q.length?`
          <div style="overflow-x:auto;">
            <table class="table" style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead>
                <tr style="background:#fff5f5;text-align:left;">
                  <th style="padding:6px 8px;border-bottom:1px solid #f5c2c7;">Élève</th>
                  <th style="padding:6px 8px;border-bottom:1px solid #f5c2c7;">Classe</th>
                  <th style="padding:6px 8px;border-bottom:1px solid #f5c2c7;">Dernière note</th>
                  <th style="padding:6px 8px;border-bottom:1px solid #f5c2c7;">Moyenne</th>
                  <th style="padding:6px 8px;border-bottom:1px solid #f5c2c7;">Motif d'alerte</th>
                </tr>
              </thead>
              <tbody>
                ${Q.map(e=>{let t=[];return e.moyGen!==null&&e.moyGen<m&&t.push(`Moyenne < ${m}`),e.derniere!==null&&e.derniere<m&&t.push(`Dernière note < ${m}`),e.baisseSignif&&t.push(`Baisse ${a(e.variation)}`),e.baissesConsecutives>=2&&t.push(`Baisses répétées`),`
                    <tr>
                      <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;"><strong>${r(e.nomComplet)}</strong></td>
                      <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${r(e.classe)}</td>
                      <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;color:#b02a37;font-weight:700;">${i(e.derniere)}</td>
                      <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;">${i(e.moyGen)}</td>
                      <td style="padding:6px 8px;border-bottom:1px solid #e9ecef;color:#b02a37;">${r(t.join(` · `))}</td>
                    </tr>
                  `}).join(``)}
              </tbody>
            </table>
          </div>
        `:`<div style="padding:10px;background:#f8f9fa;border-radius:6px;font-size:12px;color:#0f5132;">Aucun élève signalé en difficulté selon les critères actuels.</div>`}
      </div>
    `;let ve=N.querySelector(`#perf-eleve-select`);ve&&ve.addEventListener(`change`,L);let ye=N.querySelector(`#btn-toggle-classement-devoir`);ye&&ye.addEventListener(`click`,()=>{F=!F,L()});let be=N.querySelector(`#btn-toggle-evolution-devoirs`);be&&be.addEventListener(`click`,()=>{I=!I,L()})}[D,O,k,A,ee,te,j,M].forEach(e=>{e&&e.addEventListener(`change`,L),e&&e.type===`number`&&e.addEventListener(`input`,L)}),n.querySelector(`#btn-imprimer-perf`)?.addEventListener(`click`,()=>window.print()),n.querySelector(`#btn-export-csv-perf`)?.addEventListener(`click`,()=>{let e=new Blob([`﻿`+P],{type:`text/csv;charset=utf-8;`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`disciplisoft-analyse-performance.csv`,n.click(),URL.revokeObjectURL(t)}),L()}export{p as render};