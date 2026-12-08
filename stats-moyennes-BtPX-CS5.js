import{S as e,T as t,b as n,f as r,m as i,o as a,v as o,x as s}from"./index-CHwrL5oD.js";var c=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),l=e=>(e||``).toString().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);async function u(e){let t=await i.params.get(e);return t?t.valeur:``}function d(e){let t=String(e??``).trim();if(!t)return`Non précisé`;let n=l(t);return[`m`,`masculin`,`homme`,`garcon`].includes(n)?`Masculin`:[`f`,`feminin`,`femme`,`fille`].includes(n)?`Féminin`:t}function f(e,t){return!t||t<=0?`0,00%`:`${a(e/t*100)}%`}function p(e){if(e==null||!Number.isFinite(Number(e)))return`color:#6c757d;font-weight:600;`;let t=Number(e);return t<10?`color:#b02a37;font-weight:700;`:t>10?`color:#0f5132;font-weight:700;`:`color:#212529;font-weight:700;`}function m(e,t){if(t==null||!Number.isFinite(t))return``;let n=e.filter(e=>Math.abs(e.moyenne-t)<.005).map(e=>{let t=e.eleve||{};return[t.nom,t.prenom].filter(Boolean).join(` `).trim()||`—`});return[...new Set(n)].join(`, `)}function h(e,t){let n=t.length,r=t.filter(e=>typeof e.moyenne==`number`&&Number.isFinite(e.moyenne)),i=r.filter(e=>e.sexe===`Masculin`),a=r.filter(e=>e.sexe===`Féminin`),o=r.length,s=i.filter(e=>e.moyenne<10).length,c=a.filter(e=>e.moyenne<10).length,l=r.filter(e=>e.moyenne<10).length,u=i.filter(e=>e.moyenne>=10).length,d=a.filter(e=>e.moyenne>=10).length,p=r.filter(e=>e.moyenne>=10).length,h=r.filter(e=>e.moyenne<6.5).length,g=r.filter(e=>e.moyenne>=12&&e.moyenne<14).length,_=r.filter(e=>e.moyenne>=14&&e.moyenne<16).length,v=r.filter(e=>e.moyenne>=16).length,y=i.map(e=>e.moyenne),b=a.map(e=>e.moyenne);return{nomGroupe:e,effectif:n,presG:i.length,presF:a.length,presT:o,presPct:f(o,n),inf10G:s,inf10F:c,inf10T:l,inf10Pct:f(l,o),sup10G:u,sup10F:d,sup10T:p,sup10Pct:f(p,o),niInf650:h,de12a14:g,de14a16:_,sup16:v,maxG:y.length?Math.max(...y):null,maxF:b.length?Math.max(...b):null,minG:y.length?Math.min(...y):null,minF:b.length?Math.min(...b):null,nomsMaxG:m(i,y.length?Math.max(...y):null),nomsMaxF:m(a,b.length?Math.max(...b):null),nomsMinG:m(i,y.length?Math.min(...y):null),nomsMinF:m(a,b.length?Math.min(...b):null)}}function g(e,t){let n=(e,t=!1)=>{let n=t?`background:#eef5f1;font-weight:700;`:``,r=`border:1px solid #ced4da;padding:4px 3px;text-align:center;font-variant-numeric:tabular-nums;`;return`
      <tr style="${n}page-break-inside:avoid;break-inside:avoid;">
        <td style="border:1px solid #ced4da;padding:4px 5px;text-align:left;font-weight:700;">${c(e.nomGroupe)}</td>
        <td style="${r}">${e.effectif}</td>
        <td style="${r}">${e.presG}</td>
        <td style="${r}">${e.presF}</td>
        <td style="${r}font-weight:700;">${e.presT}</td>
        <td style="${r}">${e.presPct}</td>
        <td style="${r}">${e.inf10G}</td>
        <td style="${r}">${e.inf10F}</td>
        <td style="${r}font-weight:700;">${e.inf10T}</td>
        <td style="${r}">${e.inf10Pct}</td>
        <td style="${r}">${e.sup10G}</td>
        <td style="${r}">${e.sup10F}</td>
        <td style="${r}font-weight:700;">${e.sup10T}</td>
        <td style="${r}">${e.sup10Pct}</td>
        <td style="${r}">${e.niInf650}</td>
        <td style="${r}">${e.de12a14}</td>
        <td style="${r}">${e.de14a16}</td>
        <td style="${r}">${e.sup16}</td>
        <td style="${r}${p(e.maxG)}"><div>${a(e.maxG)}</div>${e.nomsMaxG?`<div style="font-size:9px;font-weight:500;color:#212529;line-height:1.15;margin-top:1px;">${c(e.nomsMaxG)}</div>`:``}</td>
        <td style="${r}${p(e.maxF)}"><div>${a(e.maxF)}</div>${e.nomsMaxF?`<div style="font-size:9px;font-weight:500;color:#212529;line-height:1.15;margin-top:1px;">${c(e.nomsMaxF)}</div>`:``}</td>
        <td style="${r}${p(e.minG)}"><div>${a(e.minG)}</div>${e.nomsMinG?`<div style="font-size:9px;font-weight:500;color:#212529;line-height:1.15;margin-top:1px;">${c(e.nomsMinG)}</div>`:``}</td>
        <td style="${r}${p(e.minF)}"><div>${a(e.minF)}</div>${e.nomsMinF?`<div style="font-size:9px;font-weight:500;color:#212529;line-height:1.15;margin-top:1px;">${c(e.nomsMinF)}</div>`:``}</td>
      </tr>
    `},r=`border:1px solid #adb5bd;padding:4px 3px;background:#eef5f1;text-align:center;font-weight:700;`;return`
    <div class="carte" style="margin-bottom:12px;padding:10px;">
      <strong class="titre" style="display:block;margin-bottom:8px;">Tableau récapitulatif des statistiques par groupe pédagogique</strong>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:10.5px;text-align:center;">
          <thead>
            <tr>
              <th rowspan="3" style="${r}text-align:left;padding:4px 5px;">Groupes Pédagogiques</th>
              <th rowspan="3" style="${r}">Effectifs</th>
              <th colspan="4" style="${r}">PRESENTS</th>
              <th colspan="4" style="${r}">M &lt; 10</th>
              <th colspan="4" style="${r}">M ≥ 10</th>
              <th rowspan="3" style="${r}">NI : M &lt; 6,50</th>
              <th rowspan="3" style="${r}">12 ≥ M &lt; 14</th>
              <th rowspan="3" style="${r}">14 ≥ M &lt; 16</th>
              <th rowspan="3" style="${r}">M ≥ 16</th>
              <th colspan="4" style="${r}">EVENTAIL DES MOYENNES</th>
            </tr>
            <tr>
              <th rowspan="2" style="${r}">G</th>
              <th rowspan="2" style="${r}">F</th>
              <th rowspan="2" style="${r}">T</th>
              <th rowspan="2" style="${r}">%</th>
              <th rowspan="2" style="${r}">G</th>
              <th rowspan="2" style="${r}">F</th>
              <th rowspan="2" style="${r}">T</th>
              <th rowspan="2" style="${r}">%</th>
              <th rowspan="2" style="${r}">G</th>
              <th rowspan="2" style="${r}">F</th>
              <th rowspan="2" style="${r}">T</th>
              <th rowspan="2" style="${r}">%</th>
              <th colspan="2" style="${r}">Plus forte Moyenne</th>
              <th colspan="2" style="${r}">Plus faible Moyenne</th>
            </tr>
            <tr>
              <th style="${r}">G</th>
              <th style="${r}">F</th>
              <th style="${r}">G</th>
              <th style="${r}">F</th>
            </tr>
          </thead>
          <tbody>
            ${e.length===0?`<tr><td colspan="22" style="border:1px solid #ced4da;padding:8px;color:#6c757d;">Aucune donnée disponible pour cette sélection.</td></tr>`:`${e.map(e=>n(e,!1)).join(``)}${e.length>1?n(t,!0):``}`}
          </tbody>
        </table>
      </div>
    </div>
  `}async function _(i){let[a,l,f,p,m]=await Promise.all([n(),e(),u(`etablissement`),u(`annee`),u(`directeur`)]),_=new Map;for(let e of l||[])if(Array.isArray(e.matieres)&&e.matieres.length)for(let t of e.classeIds||[])_.set(Number(t),e);let v=a.filter(e=>_.has(Number(e.id))),y=`toutes`,b=l[0]?.id||null,x=v[0]?.id||null,S=1,C=1;async function w(){let e=[],n=`Toutes les classes renseignées`;if(y===`classe`){let t=v.find(e=>Number(e.id)===Number(x))||v[0]||null;t&&(x=t.id,e=[t],n=`Classe : ${t.nom}`)}else if(y===`groupe`){let t=(l||[]).find(e=>Number(e.id)===Number(b))||l[0]||null;if(t){b=t.id;let r=new Set((t.classeIds||[]).map(Number));e=v.filter(e=>r.has(Number(e.id))),n=`Groupe de classes : ${t.nom}`}}else e=v,n=`Toutes les classes renseignées`;let a=[],u=[];for(let n of e){let[e,i]=await Promise.all([s(n.id),o(n.id)]),c=[];for(let o of e){let e=await t(o.id,S,C),s=r(e,i.coefficients||{}),l={eleve:o,classeNom:n.nom,sexe:d(o.sexe),moyenne:s.moyenne};a.push(l),c.push(l)}u.push(h(n.nom,c))}let _=h(`TOTAL`,a),T=S===1?`1er Semestre`:`2nd Semestre`,E=C===1?`1er devoir`:`2nd devoir`;i.innerHTML=`
      <h2 class="titre-section">Filtres des statistiques de moyennes</h2>
      <div class="carte" id="filtres-stats-moyennes">
        <div class="champ">
          <label for="sel-mode-stats">Périmètre d'analyse</label>
          <select id="sel-mode-stats">
            <option value="toutes" ${y===`toutes`?`selected`:``}>Toutes les classes renseignées</option>
            <option value="groupe" ${y===`groupe`?`selected`:``}>Par groupe de classes</option>
            <option value="classe" ${y===`classe`?`selected`:``}>Par classe</option>
          </select>
        </div>

        ${y===`groupe`?`
          <div class="champ">
            <label for="sel-groupe-stats">Groupe de classes</label>
            <select id="sel-groupe-stats" ${l&&l.length?``:`disabled`}>
              ${(l||[]).map(e=>`<option value="${e.id}" ${Number(e.id)===Number(b)?`selected`:``}>${c(e.nom)}</option>`).join(``)}
            </select>
          </div>
        `:``}

        ${y===`classe`?`
          <div class="champ">
            <label for="sel-classe-stats">Classe renseignée</label>
            <select id="sel-classe-stats" ${v.length?``:`disabled`}>
              ${v.map(e=>`<option value="${e.id}" ${Number(e.id)===Number(x)?`selected`:``}>${c(e.nom)}</option>`).join(``)}
            </select>
          </div>
        `:``}

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="champ">
            <label for="sel-sem-stats">Semestre</label>
            <select id="sel-sem-stats">
              <option value="1" ${S===1?`selected`:``}>1er Semestre</option>
              <option value="2" ${S===2?`selected`:``}>2nd Semestre</option>
            </select>
          </div>
          <div class="champ">
            <label for="sel-dev-stats">Devoir surveillé</label>
            <select id="sel-dev-stats">
              <option value="1" ${C===1?`selected`:``}>1er devoir</option>
              <option value="2" ${C===2?`selected`:``}>2nd devoir</option>
            </select>
          </div>
        </div>

        <button type="button" id="btn-imprimer-stats" class="btn btn-bloc" style="margin-top:8px;">
          🖨️ Imprimer les statistiques
        </button>
      </div>

      <div id="zone-stats-imprimable">
        <div class="carte" style="border-left:4px solid #0f5132;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <strong class="titre">${c(f||`Établissement scolaire`)}</strong>
              <div class="sous-titre">${c(n)} · ${T} · ${E}</div>
            </div>
            <div style="text-align:right;font-size:12px;">
              <div><strong>Année scolaire :</strong> ${c(p||`Non configurée`)}</div>
              <div><strong>Directeur :</strong> ${c(m||`—`)}</div>
            </div>
          </div>
        </div>

        ${g(u,_)}

        <div style="display:flex;justify-content:flex-end;margin-top:14px;padding-top:8px;page-break-inside:avoid;break-inside:avoid;">
          <div style="min-width:220px;text-align:center;font-size:11.5px;">
            <div style="font-weight:700;text-transform:uppercase;color:#212529;">Le Directeur</div>
            <div style="height:40px;"></div>
            <div style="font-weight:700;color:#0f5132;border-top:1px solid #6c757d;padding-top:4px;">${c(m||`Signature et cachet`)}</div>
          </div>
        </div>
      </div>
    `,i.querySelector(`#sel-mode-stats`).addEventListener(`change`,async e=>{y=e.target.value,await w()});let D=i.querySelector(`#sel-groupe-stats`);D&&D.addEventListener(`change`,async e=>{b=Number(e.target.value),await w()});let O=i.querySelector(`#sel-classe-stats`);O&&O.addEventListener(`change`,async e=>{x=Number(e.target.value),await w()}),i.querySelector(`#sel-sem-stats`).addEventListener(`change`,async e=>{S=Number(e.target.value),await w()}),i.querySelector(`#sel-dev-stats`).addEventListener(`change`,async e=>{C=Number(e.target.value),await w()}),i.querySelector(`#btn-imprimer-stats`).addEventListener(`click`,()=>{setTimeout(()=>(()=>{let e=document.createElement(`style`);e.id=`stats-landscape-page-style`,e.textContent=`@page { size: A4 landscape; margin: 6mm 8mm; }`,document.head.appendChild(e),document.body.classList.add(`print-stats-landscape`);let t=()=>{document.body.classList.remove(`print-stats-landscape`),document.getElementById(`stats-landscape-page-style`)?.remove(),window.removeEventListener(`afterprint`,t)};window.addEventListener(`afterprint`,t),window.print(),setTimeout(t,1500)})(),150)})}await w()}export{_ as render};