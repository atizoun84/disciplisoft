import{S as e,T as t,_ as n,b as r,f as i,h as a,m as o,o as s,v as c,x as ee}from"./index-CHwrL5oD.js";import{n as l,t as u}from"./toast-CyWqmPLT.js";var d=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),f=e=>(e||``).toString().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);async function p(e){let t=await o.params.get(e);return t?t.valeur:``}function te(e){let t=String(e??``).trim();if(!t)return``;let n=f(t);return[`m`,`masculin`,`homme`,`garcon`].includes(n)?`Masculin`:[`f`,`feminin`,`femme`,`fille`].includes(n)?`Féminin`:t}function ne(e){let t=String(e??``).trim();if(!t)return`Nouveau`;let n=f(t);return n.includes(`redoubl`)?`Redoublant(e)`:n.includes(`nouv`)||n===`normal`?`Nouveau`:t}function m(e){let t=f(String(e??``).trim());return[`f`,`feminin`,`femme`,`fille`].includes(t)}function h(e,t=!1){return m(e)?`color:#dc3545;font-weight:700;`:t?`color:#fff;font-weight:700;`:`color:#212529;font-weight:700;`}function g(e){if(e==null||!Number.isFinite(Number(e)))return`color:#212529;font-weight:400;`;let t=Number(e);return t<10?`color:#b02a37;font-weight:700;`:t>10?`color:#0f5132;font-weight:700;`:`color:#212529;font-weight:700;`}function _({eleve:e,classeNom:t,notesList:n,coeffs:r,etab:a,annee:o,directeur:c,libelleSemestre:ee,libelleDevoir:l,modeClasse:u=!1}){let f=i(n,r),p=te(e.sexe)||`—`,m=ne(e.statutScolaire||e.statut);return`
    <div class="bulletin-fiche carte ${u?`bulletin-page-break`:``}" style="border:2px solid #0f5132;padding:18px;background:#fff;margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:2px solid #0f5132;padding-bottom:10px;margin-bottom:12px;">
        <div>
          <div style="font-size:15px;font-weight:700;color:#0f5132;text-transform:uppercase;">${d(a||`Établissement scolaire`)}</div>
          <div style="font-size:12px;color:#495057;">Direction — Bulletin de notes par devoir surveillé</div>
        </div>
        <div style="text-align:right;font-size:12px;">
          <div><strong>Année scolaire :</strong> ${d(o||`Non configurée`)}</div>
          <div><strong>Période :</strong> ${ee} — ${l}</div>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px;margin-bottom:12px;background:#f8f9fa;padding:8px 10px;border-radius:6px;">
        <div><strong>Élève :</strong> <span style="${h(e.sexe)}">${d(e.nom)} ${d(e.prenom)}</span></div>
        <div><strong>Sexe :</strong> ${d(p)}</div>
        <div><strong>Statut :</strong> ${d(m)}</div>
        <div><strong>Classe :</strong> ${d(t)}</div>
        <div><strong>Matricule :</strong> ${d(e.matricule||`—`)}</div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:12px;">
        <thead>
          <tr style="background:#eef5f1;border-bottom:1px solid #ced4da;">
            <th style="text-align:left;padding:6px;">Matière</th>
            <th style="text-align:right;padding:6px;">Note /20</th>
            <th style="text-align:right;padding:6px;">Coeff</th>
            <th style="text-align:right;padding:6px;">Points</th>
          </tr>
        </thead>
        <tbody>
          ${f.details.map(e=>`
            <tr style="border-bottom:1px solid #e9ecef;">
              <td style="padding:6px;">${d(e.matiere)}</td>
              <td style="padding:6px;text-align:right;font-variant-numeric:tabular-nums;${g(e.note)}">${s(e.note)}</td>
              <td style="padding:6px;text-align:right;font-variant-numeric:tabular-nums;">${s(e.coeff)}</td>
              <td style="padding:6px;text-align:right;font-variant-numeric:tabular-nums;">${s(e.points)}</td>
            </tr>
          `).join(``)}
        </tbody>
      </table>

      <div style="display:flex;justify-content:space-between;align-items:center;background:#f4fbf7;padding:10px 12px;border-radius:6px;margin-bottom:18px;">
        <span style="font-size:13px;"><strong>Somme coeffs renseignés :</strong> ${s(f.sommeCoeffs)}</span>
        <span style="font-size:15px;color:#0f5132;${g(f.moyenne)}"><strong>Moyenne (${l}) : ${s(f.moyenne)} / 20</strong></span>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:16px;">
        <div style="width:220px;text-align:center;font-size:13px;">
          <div style="font-weight:600;margin-bottom:44px;">Le Directeur</div>
          <div style="border-top:1px solid #333;padding-top:4px;font-weight:600;">${d(c||`Signature & cachet du Directeur`)}</div>
        </div>
      </div>
    </div>
  `}async function v(m){let[v,re,y,b,x,S]=await Promise.all([r(),o.eleves.toArray(),e(),p(`etablissement`),p(`annee`),p(`directeur`)]),C=new Set;for(let e of y||[])if(Array.isArray(e.matieres)&&e.matieres.length>0)for(let t of e.classeIds||[])C.add(Number(t));let w=v.filter(e=>C.has(Number(e.id))),T=Object.fromEntries(v.map(e=>[Number(e.id),e.nom])),ie=re.map(e=>({...e,_nom:f(e.nom),_prenom:f(e.prenom),_matricule:f(e.matricule),_classeNom:T[Number(e.classeId)]||``})),E=w[0]?.id||null,D=1,O=1,k=null,A=null,j=`eleve`,M=``,N=null;async function P(e=!1){if(!w.length){m.innerHTML=`
        <div class="carte">
          <div class="vide">
            <strong>Aucune classe configurée</strong>
            Configurez d'abord les matières et coefficients d'au moins une classe dans la rubrique « Coefficients ».
          </div>
        </div>
      `;return}let r=w.find(e=>e.id===Number(E))||w[0];E=r.id;let[p,v]=await Promise.all([ee(E),c(E)]),y=Array.isArray(v.matieres)?[...v.matieres]:[],T=v.coefficients||{};p.some(e=>e.id===Number(k))||(k=p[0]?.id||null);let F=new Map;for(let e of p){let n=await t(e.id,D,O);F.set(e.id,n)}let I=D===1?`1er Semestre`:`2nd Semestre`,L=O===1?`1er devoir`:`2nd devoir`,R=p.findIndex(e=>e.id===Number(k)),z=R>=0?p[R]:null,ae=R>0?p[R-1]:null,B=R>=0&&R+1<p.length?p[R+1]:null,V=z&&F.get(z.id)||[],oe=i(V,T),se=V.some(e=>n(e.note)!==null),H=!!(z&&se&&Number(A)!==Number(z.id)),ce=z?te(z.sexe):``,le=z?z.statutScolaire??z.statut??``:``,ue=z?ne(le):`Nouveau`;z&&!String(le).trim()&&(z.statutScolaire=`Nouveau`,await o.eleves.update(Number(z.id),{statutScolaire:`Nouveau`}));let U=y.length,de=z?y.filter(e=>{let t=V.find(t=>t.matiere===e);return t&&n(t.note)!==null}).length:0,fe=U>0?Math.round(de/U*100):0,W=0,G=p.length*U;for(let e of p){let t=F.get(e.id)||[];W+=y.filter(e=>{let r=t.find(t=>t.matiere===e);return r&&n(r.note)!==null}).length}let pe=G>0?Math.round(W/G*100):0,K=f(M.trim()).split(/\s+/).filter(Boolean),me=K.length?ie.filter(e=>{let t=`${e._nom} ${e._prenom} ${e._matricule} ${f(e._classeNom)}`;return K.every(e=>t.includes(e))}):[],he=K.length?me.length?`<div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;">
            ${me.slice(0,8).map(e=>{let t=C.has(Number(e.classeId));return`
                <button type="button" class="btn btn-select-recherche" data-id="${e.id}" data-classe="${e.classeId}"
                        style="display:flex;justify-content:space-between;align-items:center;text-align:left;background:${Number(e.id)===Number(z?.id)?`#0f5132`:`#f8f9fa`};color:${Number(e.id)===Number(z?.id)?`#fff`:`#212529`};border:1px solid #ced4da;">
                  <span>
                    <strong style="${h(e.sexe,Number(e.id)===Number(z?.id))}">${d(e.nom)} ${d(e.prenom)}</strong>
                    <small style="opacity:0.85;"> · ${d(e._classeNom||`—`)}${e.matricule?` · `+d(e.matricule):``}</small>
                  </span>
                  <span style="font-size:12px;">${t?`Notes ➔`:`Classe non config.`}</span>
                </button>
              `}).join(``)}
          </div>`:`<div class="sous-titre" style="color:#b02a37;margin-top:8px;">Aucun élève trouvé pour « ${d(M.trim())} ».</div>`:`<div class="sous-titre" style="margin-top:8px;">Tapez un nom, prénom, matricule ou classe pour afficher et charger les notes d'un élève.</div>`,ge=z?`
      <div id="formulaire-saisie-actif" class="carte">
        <div class="ligne" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div>
            <strong class="titre" style="${h(z.sexe)}">${d(z.nom)} ${d(z.prenom)}</strong>
            <div class="sous-titre">${d(r.nom)} · ${I} · ${L}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;color:#6c757d;">Moyenne ${L}</div>
            <strong id="moyenne-eleve-actif" style="font-size:18px;font-variant-numeric:tabular-nums;${g(oe.moyenne)}">
              ${s(oe.moyenne)}
            </strong>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;background:#f8f9fa;padding:10px;border-radius:8px;border:1px solid #e9ecef;">
          <div class="champ" style="margin-bottom:0;">
            <label for="champ-sexe-eleve">Sexe de l'élève</label>
            <input id="champ-sexe-eleve" type="text" value="${d(ce||`Non renseigné`)}" readonly
                   style="background:#e9ecef;color:#212529;font-weight:600;cursor:not-allowed;" />
          </div>
          <div class="champ" style="margin-bottom:0;">
            <label for="sel-statut-eleve">Statut de l'élève</label>
            <select id="sel-statut-eleve">
              <option value="Nouveau" ${ue===`Nouveau`?`selected`:``}>Nouveau</option>
              <option value="Redoublant(e)" ${ue===`Redoublant(e)`?`selected`:``}>Redoublant(e)</option>
            </select>
          </div>
        </div>

        <div id="stats-progression-saisie" style="background:#f4fbf7;border:1px solid #d1e7dd;border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <span><strong>Élève actif :</strong> ${de} / ${U} matières saisies (${fe}%)</span>
            <span><strong>Classe ${d(r.nom)} :</strong> ${W} / ${G} notes (${pe}%)</span>
          </div>
          <div style="height:6px;background:#dee2e6;border-radius:4px;overflow:hidden;margin-top:6px;">
            <div style="height:100%;width:${pe}%;background:#0f5132;transition:width 0.2s;"></div>
          </div>
        </div>

        ${se?`
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;padding:8px 10px;border-radius:6px;background:${H?`#fff3cd`:`#e7f1ff`};font-size:12px;">
            <span>${H?`🔒 Les notes enregistrées de cet élève sont verrouillées.`:`🔓 Notes déverrouillées pour modification.`}</span>
            ${H?`<button type="button" id="btn-deverrouiller-notes" class="btn" style="padding:5px 10px;font-size:12px;background:#0d6efd;">🔓 Déverrouiller</button>`:`<button type="button" id="btn-reverrouiller-notes" class="btn" style="padding:5px 10px;font-size:12px;background:#6c757d;">🔒 Verrouiller</button>`}
          </div>
        `:``}

        <div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:6px;">
            <button type="button" id="btn-toggle-ordre-matieres" class="btn" style="padding:4px 10px;font-size:12px;background:#eef5f1;color:#0f5132;border:1px solid #0f5132;">↕ Ordre des matières</button>
          </div>
          <div id="champs-notes-actif">
          ${y.map(e=>{let t=V.find(t=>t.matiere===e),r=t?n(t.note):null,i=r===null?``:s(r),a=H&&r!==null;return`
              <div class="ligne-matiere-draggable" data-matiere="${d(e)}"
                     style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 4px;border-bottom:1px dashed #e9ecef;border-radius:6px;user-select:none;-webkit-user-select:none;touch-action:pan-y;transition:background 0.15s,box-shadow 0.15s;">
                  <span class="poignee-matiere" style="font-size:13px;display:flex;align-items:center;gap:6px;cursor:grab;flex:1;min-width:0;">
                    <span style="color:#6c757d;font-size:13px;padding:2px 4px;" title="Appui long pour activer le déplacement">⋮⋮</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${d(e)} <small style="color:#6c757d;">(coeff ${s(T[e])})</small></span>
                  </span>
                  <span class="actions-deplacement-matiere" style="display:none;align-items:center;gap:4px;">
                    <button type="button" class="btn-monter-matiere" title="Monter" style="padding:4px 8px;border:1px solid #0f5132;background:#fff;color:#0f5132;border-radius:5px;font-size:12px;font-weight:700;cursor:pointer;">▲</button>
                    <button type="button" class="btn-descendre-matiere" title="Descendre" style="padding:4px 8px;border:1px solid #0f5132;background:#fff;color:#0f5132;border-radius:5px;font-size:12px;font-weight:700;cursor:pointer;">▼</button>
                  </span>
                  <input type="text" inputmode="decimal" enterkeyhint="next"
                         class="note-input-actif"
                         data-matiere="${d(e)}"
                         data-readonly="${a?`1`:`0`}"
                         value="${d(i)}"
                         placeholder="0.00 à 20.00"
                         ${a?`readonly`:``}
                         style="width:94px;padding:6px 8px;border:1px solid ${a?`#adb5bd`:`#ced4da`};border-radius:6px;text-align:right;font-variant-numeric:tabular-nums;background:${a?`#f1f3f5`:`#fff`};${g(r)}" />
                </div>
            `}).join(``)}
        </div>

        <div style="display:flex;gap:8px;margin-top:12px;">
          <button type="button" id="btn-eleve-precedent" class="btn" style="flex:1;background:#495057;" ${ae?``:`disabled`}>
            ← Élève précédent
          </button>
          <button type="button" id="btn-eleve-suivant" class="btn" style="flex:1;" ${B?``:`disabled`}>
            Élève suivant →
          </button>
        </div>
      </div>
    `:`
      <div class="carte"><div class="vide"><strong>Aucun élève dans cette classe</strong></div></div>
    `,q=``;if(j===`toutes`){let e=[];for(let n of w){let[r,i]=await Promise.all([ee(n.id),c(n.id)]);for(let a of r){let r=await t(a.id,D,O);e.push(_({eleve:a,classeNom:n.nom,notesList:r,coeffs:i.coefficients||{},etab:b,annee:x,directeur:S,libelleSemestre:I,libelleDevoir:L,modeClasse:!0}))}}q=e.length?e.join(``):`<div class="carte"><div class="vide"><strong>Aucun élève trouvé</strong></div></div>`}else if(j===`classe`){let e=p.map(e=>_({eleve:e,classeNom:r.nom,notesList:F.get(e.id)||[],coeffs:T,etab:b,annee:x,directeur:S,libelleSemestre:I,libelleDevoir:L,modeClasse:!0}));q=e.length?e.join(``):`<div class="carte"><div class="vide"><strong>Aucun élève dans cette classe</strong></div></div>`}else z&&(q=_({eleve:z,classeNom:r.nom,notesList:V,coeffs:T,etab:b,annee:x,directeur:S,libelleSemestre:I,libelleDevoir:L,modeClasse:!1}));let _e=j===`toutes`?`Toutes les classes configurées`:j===`classe`?`Classe active (${r.nom})`:z?`Élève actif (${z.nom} ${z.prenom})`:`Élève actif`;m.innerHTML=`
      <h2 class="titre-section">Recherche rapide d'un élève</h2>
      <div class="carte">
        <div class="champ" style="margin-bottom:0;">
          <label for="rech-notes-input">Nom, prénom, matricule ou classe</label>
          <input id="rech-notes-input" type="search" value="${d(M)}"
                 placeholder="Ex : ADAM, Koffi, 2050101…" autocomplete="off" />
        </div>
        <div id="rech-notes-resultats">${he}</div>
      </div>

      <h2 class="titre-section">Sélection de la classe & de l'élève</h2>
      <div class="carte">
        <div class="champ">
          <label for="sel-classe-notes">Classe configurée (matières & coefficients)</label>
          <select id="sel-classe-notes">
            ${w.map(e=>`<option value="${e.id}" ${e.id===r.id?`selected`:``}>${d(e.nom)}</option>`).join(``)}
          </select>
        </div>

        <div class="champ">
          <label for="sel-eleve-actif">Élève de la classe (1er élève sélectionné automatiquement)</label>
          <select id="sel-eleve-actif" ${p.length?``:`disabled`}>
            ${p.map((e,t)=>`<option value="${e.id}" ${z&&e.id===z.id?`selected`:``}>${t+1}. ${d(e.nom)} ${d(e.prenom)}</option>`).join(``)}
          </select>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="champ">
            <label for="sel-semestre">Semestre</label>
            <select id="sel-semestre">
              <option value="1" ${D===1?`selected`:``}>1er Semestre</option>
              <option value="2" ${D===2?`selected`:``}>2nd Semestre</option>
            </select>
          </div>
          <div class="champ">
            <label for="sel-devoir">Devoir surveillé</label>
            <select id="sel-devoir">
              <option value="1" ${O===1?`selected`:``}>1er devoir</option>
              <option value="2" ${O===2?`selected`:``}>2nd devoir</option>
            </select>
          </div>
        </div>
      </div>

      <h2 class="titre-section">Saisie des notes & progression</h2>
      ${ge}

      <h2 class="titre-section">Impression des bulletins (${d(_e)})</h2>
      <div class="carte" id="barre-impression-bulletins">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-imp-eleve" class="btn" style="flex:1;min-width:140px;background:${j===`eleve`?`#0f5132`:`#495057`};">
            🖨️ Bulletin élève actif
          </button>
          <button type="button" id="btn-imp-classe" class="btn" style="flex:1;min-width:140px;background:${j===`classe`?`#0f5132`:`#0d6efd`};">
            🏫 Bulletins classe active
          </button>
          <button type="button" id="btn-imp-toutes" class="btn" style="flex:1;min-width:140px;background:${j===`toutes`?`#0f5132`:`#198754`};">
            📚 Bulletins toutes classes
          </button>
        </div>
      </div>

      <div id="zone-bulletins-imprimables">
        ${q}
      </div>
    `;let J=m.querySelector(`#rech-notes-input`);if(J&&(J.addEventListener(`input`,async e=>{M=e.target.value,await P(!0)}),e)){J.focus();let e=J.value.length;J.setSelectionRange(e,e)}m.querySelectorAll(`.btn-select-recherche`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=Number(e.dataset.classe),n=Number(e.dataset.id);C.has(t)?(E=t,k=n,A=null,await P(!1)):u(`La classe de cet élève n'a pas encore de matières/coefficients configurés.`)})}),m.querySelector(`#sel-classe-notes`).addEventListener(`change`,async e=>{E=Number(e.target.value),k=null,A=null,await P(!1)});let ve=m.querySelector(`#sel-eleve-actif`);ve&&ve.addEventListener(`change`,async e=>{k=Number(e.target.value),A=null,await P(!1)}),m.querySelector(`#sel-semestre`).addEventListener(`change`,async e=>{D=Number(e.target.value),A=null,await P(!1)}),m.querySelector(`#sel-devoir`).addEventListener(`change`,async e=>{O=Number(e.target.value),A=null,await P(!1)});let ye=m.querySelector(`#sel-statut-eleve`);ye&&z&&ye.addEventListener(`change`,async e=>{let t=e.target.value;await o.eleves.update(Number(z.id),{statutScolaire:t}),z.statutScolaire=t;let n=re.findIndex(e=>Number(e.id)===Number(z.id));n>=0&&(re[n].statutScolaire=t),await P(!1)});let be=m.querySelector(`#btn-deverrouiller-notes`);be&&z&&be.addEventListener(`click`,async()=>{A=z.id,l(`Notes déverrouillées pour modification.`),await P(!1)});let xe=m.querySelector(`#btn-reverrouiller-notes`);xe&&xe.addEventListener(`click`,async()=>{A=null,await P(!1)});let Se=m.querySelector(`#btn-eleve-precedent`);Se&&ae&&Se.addEventListener(`click`,async()=>{k=ae.id,A=null,await P(!1)});async function Y(e){if(!z||e.readOnly)return!0;let r=e.dataset.matiere,i=e.value.trim();if(i===``)return await a({eleveId:z.id,semestre:D,devoir:O,matiere:r,valeur:``}),e.value=``,!0;let o=n(i);if(o===null){u(`Note invalide : saisissez une valeur entre 0 et 20.`);let i=(await t(z.id,D,O)).find(e=>e.matiere===r),a=i?n(i.note):null;return e.value=a===null?``:s(a),!1}return await a({eleveId:z.id,semestre:D,devoir:O,matiere:r,valeur:o}),e.value=s(o),!0}function X(e){if(!e||e.readOnly||e.dataset.readonly===`1`)return!1;e.scrollIntoView({behavior:`smooth`,block:`nearest`});try{e.focus({preventScroll:!1})}catch{e.focus()}let t=String(e.value??``).length;try{e.setSelectionRange(t,t)}catch{}return document.activeElement===e}function Ce(e=null){let t=[...m.querySelectorAll(`.note-input-actif`)].filter(e=>!e.readOnly&&e.dataset.readonly!==`1`);if(!t.length)return!1;let n=null;if(e){let r=t.findIndex(t=>t.dataset.matiere===e);r>=0&&r+1<t.length&&(n=t[r+1])}return n||=t[0],n?(X(n),requestAnimationFrame(()=>{X(n),setTimeout(()=>X(n),60)}),!0):!1}let Z=m.querySelector(`#btn-eleve-suivant`);Z&&B&&Z.addEventListener(`click`,async()=>{Z.disabled=!0;try{if(z){let e=[...m.querySelectorAll(`.note-input-actif`)].filter(e=>!e.readOnly);for(let t of e)if(t.value.trim()!==``&&!await Y(t)){t.focus(),Z.disabled=!1;return}}k=B.id,A=null,N=`__FIRST_UNLOCKED__`,await P(!1)}finally{Z.disabled=!1}}),m.querySelectorAll(`.note-input-actif`).forEach(e=>{if(e.readOnly)return;let t=!1;e.addEventListener(`keydown`,async n=>{if(n.key===`Enter`){if(n.preventDefault(),t=!0,!await Y(e)){e.focus();return}let r=e.dataset.matiere,i=[...m.querySelectorAll(`.note-input-actif`)].filter(e=>!e.readOnly&&e.dataset.readonly!==`1`),a=i.findIndex(e=>e.dataset.matiere===r);a>=0&&a+1<i.length?(N=i[a+1].dataset.matiere,await P(!1)):B?(k=B.id,A=null,N=`__FIRST_UNLOCKED__`,await P(!1)):(N=null,await P(!1))}}),e.addEventListener(`change`,async()=>{t?t=!1:await Y(e)?await P(!1):e.focus()})});let Q=m.querySelector(`#champs-notes-actif`),$=m.querySelector(`#btn-toggle-ordre-matieres`);if(Q&&v?.groupe&&Array.isArray(y)&&y.length>1){typeof window.__notesModeOrdreActif!=`boolean`&&(window.__notesModeOrdreActif=!1),window.__notesModeOrdreClasseId!==Number(E)&&(window.__notesModeOrdreActif=!1,window.__notesModeOrdreClasseId=Number(E));let e=[...y],t=null,n=0,r=()=>{let e=!!window.__notesModeOrdreActif;Q.querySelectorAll(`.ligne-matiere-draggable`).forEach(t=>{let n=t.querySelector(`.actions-deplacement-matiere`);n&&(n.style.display=e?`inline-flex`:`none`),t.style.background=e?`#f8fbf9`:``}),$&&($.textContent=e?`✓ Terminer l'ordre`:`↕ Ordre des matières`,$.style.background=e?`#0f5132`:`#eef5f1`,$.style.color=e?`#fff`:`#0f5132`)},i=e=>{let t=new Map;Q.querySelectorAll(`.ligne-matiere-draggable`).forEach(e=>{t.set(e.dataset.matiere,e)});for(let n of e){let e=t.get(n);e&&Q.appendChild(e)}},a=async(t,n)=>{if(!Array.isArray(t)||!t.length||JSON.stringify(t)===JSON.stringify(e))return;e=[...t],i(e),r();let a=Number(v.groupe.id);await o.groupesCoefficients.update(a,{matieres:e}),v.groupe.matieres=e,l(`Ordre mis à jour pour « ${n} » (mode ordre toujours actif).`)};i(e),r(),$&&$.addEventListener(`click`,async()=>{window.__notesModeOrdreActif=!window.__notesModeOrdreActif,r(),window.__notesModeOrdreActif?l(`Mode ordre activé : déplacez toutes les matières souhaitées puis cliquez sur « ✓ Terminer l'ordre ».`):await P(!1)}),Q.querySelectorAll(`.ligne-matiere-draggable`).forEach(e=>{let i=e.dataset.matiere,o=e.querySelector(`.btn-monter-matiere`),s=e.querySelector(`.btn-descendre-matiere`);o&&o.addEventListener(`click`,async e=>{e.preventDefault(),e.stopPropagation();let t=[...Q.querySelectorAll(`.ligne-matiere-draggable`)].map(e=>e.dataset.matiere).filter(Boolean),n=t.indexOf(i);n>0&&([t[n-1],t[n]]=[t[n],t[n-1]],await a(t,i))}),s&&s.addEventListener(`click`,async e=>{e.preventDefault(),e.stopPropagation();let t=[...Q.querySelectorAll(`.ligne-matiere-draggable`)].map(e=>e.dataset.matiere).filter(Boolean),n=t.indexOf(i);n>=0&&n<t.length-1&&([t[n],t[n+1]]=[t[n+1],t[n]],await a(t,i))}),e.addEventListener(`pointerdown`,e=>{e.target&&(e.target.closest?.(`input`)||e.target.closest?.(`button`))||(n=e.clientY,t&&clearTimeout(t),t=setTimeout(()=>{modeOrdreActif=!0,r(),l(`Mode ordre activé pour « ${i} » : utilisez ▲ / ▼.`)},450))}),e.addEventListener(`pointermove`,e=>{t&&Math.abs(e.clientY-n)>12&&(clearTimeout(t),t=null)});let c=()=>{t&&=(clearTimeout(t),null)};e.addEventListener(`pointerup`,c),e.addEventListener(`pointercancel`,c)})}else $&&($.style.display=`none`);if(N){let e=N;if(N=null,e===`__FIRST_UNLOCKED__`)Ce(null);else{let t=[...m.querySelectorAll(`.note-input-actif`)].find(t=>t.dataset.matiere===e&&!t.readOnly&&t.dataset.readonly!==`1`);t?(X(t),requestAnimationFrame(()=>{X(t),setTimeout(()=>X(t),60)})):Ce(null)}}m.querySelector(`#btn-imp-eleve`).addEventListener(`click`,async()=>{j=`eleve`,await P(!1),window.print()}),m.querySelector(`#btn-imp-classe`).addEventListener(`click`,async()=>{j=`classe`,await P(!1),window.print()}),m.querySelector(`#btn-imp-toutes`).addEventListener(`click`,async()=>{j=`toutes`,await P(!1),window.print()})}await P(!1)}export{v as render};