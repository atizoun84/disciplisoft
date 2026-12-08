import{A as e,D as t,S as n,b as r,d as i,i as a,o}from"./index-CHwrL5oD.js";import{n as s,r as c,t as l}from"./toast-CyWqmPLT.js";var u=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function d(d){let[f]=await Promise.all([r()]),p=null;function m(e=null){let t=new Set(e?.classeIds||[]),n=new Set(e?.matieres||[]),r=e?.coefficients||{},i=!!e?.verrouille;return`
      <form id="form-groupe-coeff" class="carte">
        <div class="champ">
          <label for="gc-nom">Nom du groupe de classes</label>
          <input id="gc-nom" type="text" value="${u(e?.nom||``)}"
                 placeholder="Ex : 6e / 5e ou Séries Scientifiques" required ${i?`disabled`:``} />
        </div>

        <div class="champ">
          <label>Classes importées concernées (choix multiple)</label>
          ${f.length?`
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:6px;">
              ${f.map(e=>`
                <label style="display:flex;align-items:center;gap:6px;padding:8px 10px;border:1px solid #dee2e6;border-radius:8px;background:#f8f9fa;cursor:pointer;font-size:13px;">
                  <input type="checkbox" class="gc-classe" value="${e.id}"
                         ${t.has(e.id)?`checked`:``} ${i?`disabled`:``} />
                  <span>${u(e.nom)}</span>
                </label>
              `).join(``)}
            </div>
          `:`
            <div class="sous-titre" style="color:#b02a37;">Aucune classe importée. Importez d'abord vos classes dans « Classes » ou « Paramètres ».</div>
          `}
        </div>

        <div class="champ">
          <label>Matières composées & coefficients (choix multiple)</label>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
            ${a.map((e,t)=>{let a=n.has(e),o=r[e]??``;return`
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid ${a?`#0f5132`:`#e9ecef`};border-radius:8px;background:${a?`#f4fbf7`:`#fff`};">
                  <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;flex:1;font-weight:${a?`600`:`400`};">
                    <input type="checkbox" class="gc-matiere" data-index="${t}" value="${u(e)}"
                           ${a?`checked`:``} ${i?`disabled`:``} />
                    <span>${u(e)}</span>
                  </label>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span style="font-size:12px;color:#6c757d;">Coeff</span>
                    <input type="number" step="0.5" min="0.5" max="20" class="gc-coeff" data-matiere="${u(e)}"
                           value="${u(o)}" placeholder="Coeff"
                           style="width:76px;padding:6px 8px;border:1px solid #ced4da;border-radius:6px;text-align:right;"
                           ${!a||i?`disabled`:``} />
                  </div>
                </div>
              `}).join(``)}
          </div>
        </div>

        <div class="champ" style="margin-top:10px;">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;">
            <input type="checkbox" id="gc-verrou" ${i?`checked`:``} />
            <span>🔒 Verrouiller cette configuration après enregistrement (sécurisation)</span>
          </label>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="submit" class="btn" style="flex:1;" ${i?`disabled`:``}>
            ${p?`💾 Mettre à jour le groupe`:`➕ Enregistrer le groupe`}
          </button>
          ${p?`<button type="button" id="btn-annuler-gc" class="btn" style="background:#6c757d;">Annuler</button>`:``}
        </div>
      </form>
    `}function h(e){let t=new Map(f.map(e=>[e.id,e.nom]));return e.length?e.map(e=>{let n=(e.classeIds||[]).map(e=>t.get(e)).filter(Boolean),r=(e.matieres||[]).map(t=>`<span class="tag" style="margin:2px;">${u(t)} (coef ${o(e.coefficients?.[t])})</span>`).join(``);return`
        <div class="carte" style="border-left:4px solid ${e.verrouille?`#0f5132`:`#0d6efd`};">
          <div class="ligne" style="justify-content:space-between;align-items:center;gap:8px;">
            <strong class="titre">${u(e.nom)}</strong>
            <span class="tag ${e.verrouille?`tag-vert`:``}">${e.verrouille?`🔒 Verrouillé`:`🔓 Modifiable`}</span>
          </div>
          <div class="sous-titre" style="margin-top:6px;">
            <strong>Classes :</strong> ${n.length?n.map(u).join(`, `):`Aucune classe liée`}
          </div>
          <div style="margin-top:8px;">${r||`<span class="sous-titre">Aucune matière</span>`}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn btn-verrou-gc" data-id="${e.id}" data-verrou="${e.verrouille?`0`:`1`}" style="background:${e.verrouille?`#fd7e14`:`#0f5132`};">
              ${e.verrouille?`🔓 Déverrouiller`:`🔒 Verrouiller`}
            </button>
            <button type="button" class="btn btn-edit-gc" data-id="${e.id}" ${e.verrouille?`disabled`:``}>
              ✏️ Modifier
            </button>
            <button type="button" class="btn btn-danger btn-suppr-gc" data-id="${e.id}" ${e.verrouille?`disabled`:``}>
              🗑️ Supprimer
            </button>
          </div>
        </div>
      `}).join(``):`<div class="carte"><div class="vide"><strong>Aucun groupe configuré</strong>Créez un groupe de classes ci-dessus pour définir les matières et coefficients.</div></div>`}async function g(e=null){let t=await n();d.innerHTML=`
      <h2 class="titre-section">${p?`Modifier un groupe de coefficients`:`Configurer un groupe de classes & coefficients`}</h2>
      ${m(e)}
      <h2 class="titre-section">Groupes de classes configurés (${t.length})</h2>
      <div id="liste-groupes-coeff">${h(t)}</div>
    `,_(t)}function _(r){let a=d.querySelector(`#form-groupe-coeff`);if(!a)return;a.querySelectorAll(`.gc-matiere`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.index,n=a.querySelector(`.gc-coeff[data-matiere="${CSS.escape(e.value)}"]`)||a.querySelectorAll(`.gc-coeff`)[Number(t)];n&&(n.disabled=!e.checked,e.checked?n.value||=`1`:n.value=``)})});let o=a.querySelector(`#btn-annuler-gc`);o&&o.addEventListener(`click`,async()=>{p=null,await g(null)}),a.addEventListener(`submit`,async e=>{e.preventDefault();try{let e=a.querySelector(`#gc-nom`).value,n=[...a.querySelectorAll(`.gc-classe:checked`)].map(e=>Number(e.value)),r=[...a.querySelectorAll(`.gc-matiere:checked`)].map(e=>e.value),i={};r.forEach(e=>{let t=[...a.querySelectorAll(`.gc-coeff`)].find(t=>t.dataset.matiere===e);i[e]=t?t.value:``});let o=a.querySelector(`#gc-verrou`).checked;await t({id:p,nom:e,classeIds:n,matieres:r,coefficients:i,verrouille:o}),c(p?`Groupe mis à jour.`:`Groupe de coefficients enregistré.`),p=null,await g(null)}catch(e){l(e.message)}}),d.querySelectorAll(`.btn-verrou-gc`).forEach(e=>{e.addEventListener(`click`,async()=>{try{let t=Number(e.dataset.id),r=e.dataset.verrou===`1`;await i(t,r),s(r?`Groupe verrouillé.`:`Groupe déverrouillé.`),p===t?await g((await n()).find(e=>e.id===t)||null):await g(null)}catch(e){l(e.message)}})}),d.querySelectorAll(`.btn-edit-gc`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=Number(e.dataset.id),n=r.find(e=>e.id===t);n&&(n.verrouille?l(`Déverrouillez ce groupe avant de le modifier.`):(p=t,await g(n),window.scrollTo({top:0,behavior:`smooth`})))})}),d.querySelectorAll(`.btn-suppr-gc`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=Number(t.dataset.id),i=r.find(e=>e.id===n);if(i&&!i.verrouille&&confirm(`Supprimer le groupe « ${i.nom} » ?`))try{await e(n),c(`Groupe supprimé.`),p===n&&(p=null),await g(null)}catch(e){l(e.message)}})})}await g(null)}export{d as render};