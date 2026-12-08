import{S as e,T as t,b as n,f as r,m as i,o as a,v as o}from"./index-CHwrL5oD.js";var s=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),c=e=>(e||``).toString().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);async function l(e){let t=await i.params.get(e);return t?t.valeur:``}function u(e){let t=c(String(e??``).trim());return[`f`,`feminin`,`femme`,`fille`].includes(t)}function d(e){return u(e)?`color:#dc3545;font-weight:700;`:`color:#212529;font-weight:700;`}function f(e){let t=String(e??``).trim();if(!t)return`—`;let n=c(t);return[`m`,`masculin`,`homme`,`garcon`].includes(n)?`Masculin`:[`f`,`feminin`,`femme`,`fille`].includes(n)?`Féminin`:t}function p(e){let t=String(e??``).trim();if(!t)return`Nouveau`;let n=c(t);return n.includes(`redoubl`)?`Redoublant(e)`:n.includes(`nouv`)||n===`normal`?`Nouveau`:t}function m(e){if(e==null||!Number.isFinite(Number(e)))return`color:#6c757d;font-weight:600;`;let t=Number(e);return t<10?`color:#b02a37;font-weight:700;`:t>10?`color:#0f5132;font-weight:700;`:`color:#212529;font-weight:700;`}function h(e,t=[]){let n=new Map;if(Array.isArray(t)){for(let e of t)if(e&&typeof e==`object`){let t=String(e.code??e.id??e.nom??``).trim(),r=String(e.nom??e.libelle??e.code??``).trim();t&&r&&n.set(t,r)}}let r=null,i=null;for(let t of e||[]){if(!t)continue;let e=String(t.note??t.valeur??``).replace(`,`,`.`).trim();if(e===``)continue;let a=Number(e);if(!Number.isFinite(a)||a<0||a>20)continue;let o=String(t.matiere??t.subject??``).trim(),s=n.get(o)||o||`Matière`;(!r||a>r.valeur)&&(r={valeur:a,matiere:s}),(!i||a<i.valeur)&&(i={valeur:a,matiere:s})}return{plusForte:r,plusFaible:i}}function g(e){return e?`<span style="${m(e.valeur)}">${a(e.valeur)}</span> <span style="font-size:10px;color:#495057;overflow-wrap:break-word;">(${s(e.matiere)})</span>`:`<span style="color:#6c757d;">—</span>`}function _(){document.getElementById(`printArea`)?(document.body.classList.add(`mode-impression-merite`),setTimeout(()=>{window.print(),setTimeout(()=>{document.body.classList.remove(`mode-impression-merite`)},300)},150)):setTimeout(()=>window.print(),150)}function v(e,t){return e===1?t?`1er ex`:`1er`:t?`${e}e ex`:`${e}e`}async function y(c){let[u,y,b,x,S]=await Promise.all([n(),e(),l(`etablissement`),l(`annee`),l(`directeur`)]),C=new Map;for(let e of y||[])if(Array.isArray(e.matieres)&&e.matieres.length)for(let t of e.classeIds||[])C.set(Number(t),e);let w=u.filter(e=>C.has(Number(e.id))),T=`toutes`,E=y[0]?.id||null,D=w[0]?.id||null,O=1,k=1;async function A(){let e=[],n=`Toutes les classes renseignées`;if(T===`classe`){let t=w.find(e=>Number(e.id)===Number(D))||w[0]||null;t&&(D=t.id,e=[t],n=`Classe : ${t.nom}`)}else if(T===`groupe`){let t=(y||[]).find(e=>Number(e.id)===Number(E))||y[0]||null;if(t){E=t.id;let r=new Set((t.classeIds||[]).map(Number));e=w.filter(e=>r.has(Number(e.id))),n=`Groupe de classes : ${t.nom}`}}else e=w,n=`Toutes les classes renseignées`;let l=new Set(e.map(e=>Number(e.id))),u=(await i.eleves.toArray()).filter(e=>l.has(Number(e.classeId??e.classe_id))),C=[];for(let n of e){let e=await o(n.id),i=u.filter(e=>Number(e.classeId??e.classe_id)===Number(n.id));for(let a of i){let i=await t(a.id,O,k),o=r(i,e.coefficients||{});if(typeof o.moyenne!=`number`||!Number.isFinite(o.moyenne))continue;let s=typeof h==`function`?h(i,e.matieres||[]):{plusForte:null,plusFaible:null};C.push({eleve:a,classeNom:n.nom,sexe:f(a.sexe),statut:p(a.statutScolaire||a.statut),moyenne:o.moyenne,plusForte:s.plusForte,plusFaible:s.plusFaible,nbNotes:Array.isArray(i)?i.length:0})}}C.sort((e,t)=>{if(t.moyenne!==e.moyenne)return t.moyenne-e.moyenne;let n=String(e.eleve.nom||``).localeCompare(String(t.eleve.nom||``),`fr`);return n===0?String(e.eleve.prenom||``).localeCompare(String(t.eleve.prenom||``),`fr`):n});let j=C.map((e,t)=>{let n=t>0?C[t-1]:null,r=t<C.length-1?C[t+1]:null,i=n&&n.moyenne===e.moyenne?C[t-1]._rang:t+1,a=!!(n&&n.moyenne===e.moyenne||r&&r.moyenne===e.moyenne);return e._rang=i,{...e,rang:i,exAequo:a,rangLibelle:v(i,a)}}),M=O===1?`1er Semestre`:`2nd Semestre`,N=k===1?`1er devoir`:`2nd devoir`;c.innerHTML=`
      <h2 class="titre-section">Filtres du classement par mérite</h2>
      <div class="carte" id="filtres-classement-merite">
        <div class="champ">
          <label for="sel-mode-merite">Périmètre d'analyse</label>
          <select id="sel-mode-merite">
            <option value="toutes" ${T===`toutes`?`selected`:``}>Toutes les classes renseignées</option>
            <option value="groupe" ${T===`groupe`?`selected`:``}>Par groupe de classes</option>
            <option value="classe" ${T===`classe`?`selected`:``}>Par classe</option>
          </select>
        </div>

        ${T===`groupe`?`
          <div class="champ">
            <label for="sel-groupe-merite">Groupe de classes</label>
            <select id="sel-groupe-merite" ${y&&y.length?``:`disabled`}>
              ${(y||[]).map(e=>`<option value="${e.id}" ${Number(e.id)===Number(E)?`selected`:``}>${s(e.nom)}</option>`).join(``)}
            </select>
          </div>
        `:``}

        ${T===`classe`?`
          <div class="champ">
            <label for="sel-classe-merite">Classe renseignée</label>
            <select id="sel-classe-merite" ${w.length?``:`disabled`}>
              ${w.map(e=>`<option value="${e.id}" ${Number(e.id)===Number(D)?`selected`:``}>${s(e.nom)}</option>`).join(``)}
            </select>
          </div>
        `:``}

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="champ">
            <label for="sel-sem-merite">Semestre</label>
            <select id="sel-sem-merite">
              <option value="1" ${O===1?`selected`:``}>1er Semestre</option>
              <option value="2" ${O===2?`selected`:``}>2nd Semestre</option>
            </select>
          </div>
          <div class="champ">
            <label for="sel-dev-merite">Devoir surveillé</label>
            <select id="sel-dev-merite">
              <option value="1" ${k===1?`selected`:``}>1er devoir</option>
              <option value="2" ${k===2?`selected`:``}>2nd devoir</option>
            </select>
          </div>
        </div>

        <button type="button" id="btn-imprimer-merite" class="btn btn-bloc" style="margin-top:8px;">
          🖨️ Imprimer le classement
        </button>
      </div>

        <div id="printArea" style="width:100%;max-width:100%;box-sizing:border-box;">
        <div id="zone-classement-imprimable" style="width:100%;max-width:100%;box-sizing:border-box;">
          <div class="carte entete-merite-pro" style="border-top:3px solid #0f5132;border-bottom:1.5px solid #0f5132;margin-bottom:10px;padding:10px 14px;background:#ffffff;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #dee2e6;padding-bottom:6px;margin-bottom:6px;">
              <div>
                <div style="font-weight:800;font-size:14px;color:#0f5132;text-transform:uppercase;letter-spacing:0.3px;">${s(b||`Établissement scolaire`)}</div>
                <div style="font-size:10.5px;color:#495057;">Année scolaire : <strong>${s(x||`Non configurée`)}</strong></div>
              </div>
              <div style="text-align:right;font-size:10.5px;color:#212529;">
                <div>Directeur : <strong>${s(S||`—`)}</strong></div>
                <div style="color:#495057;">Effectif classé : <strong>${j.length} ${j.length>1?`élèves`:`élève`}</strong></div>
              </div>
            </div>
            <div style="text-align:center;margin:4px 0 6px 0;">
              <div style="font-weight:800;font-size:13.5px;text-transform:uppercase;color:#111827;letter-spacing:0.4px;">Classement par ordre de mérite</div>
              <div style="font-size:11px;color:#374151;margin-top:2px;">
                <strong>Périmètre :</strong> ${s(n)} &nbsp;|&nbsp;
                <strong>Période :</strong> ${M} — ${N}
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#6c757d;border-top:1px dashed #dee2e6;padding-top:4px;">
              <span>Base : moyennes des notes renseignées</span>
              <span>Légende : <span style="color:#b02a37;font-weight:600;">Nom en rouge = élève féminine</span></span>
            </div>
          </div>

          <div class="carte" style="margin-bottom:10px;padding:8px 10px;">
            ${j.length===0?`
              <div class="sous-titre" style="padding:10px 0;">Aucune note renseignée pour ce périmètre et cette période.</div>
            `:`
              <div style="overflow-x:auto;">
                <table class="table-merite-pro" style="width:100%;max-width:100%;border-collapse:collapse;font-size:10.5px;table-layout:fixed;">
                  <colgroup>
                    <col style="width:8%;">
                    <col style="width:26%;">
                    <col style="width:9%;">
                    <col style="width:11%;">
                    <col style="width:18%;">
                    <col style="width:18%;">
                    <col style="width:10%;">
                  </colgroup>
                  <thead>
                    <tr style="background:#e9f3ee;border-top:1.5px solid #0f5132;border-bottom:1.5px solid #0f5132;">
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Rang</th>
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Nom et Prénoms</th>
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Classe</th>
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Statut</th>
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Plus forte note</th>
                      <th style="text-align:left;padding:5px 4px;font-weight:700;color:#0f5132;">Plus faible note</th>
                      <th style="text-align:right;padding:5px 4px;font-weight:700;color:#0f5132;">Moy. /20</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${j.map(e=>`
                      <tr style="border-bottom:1px solid #dee2e6;page-break-inside:avoid;break-inside:avoid;">
                        <td style="padding:4px;font-weight:700;vertical-align:top;">${s(e.rangLibelle)}</td>
                        <td style="padding:4px;overflow-wrap:break-word;vertical-align:top;"><span style="${d(e.eleve.sexe)}">${s(e.eleve.nom)} ${s(e.eleve.prenom)}</span></td>
                        <td style="padding:4px;vertical-align:top;">${s(e.classeNom)}</td>
                        <td style="padding:4px;vertical-align:top;">${s(e.statut)}</td>
                        <td style="padding:4px;overflow-wrap:break-word;vertical-align:top;">${g(e.plusForte)}</td>
                        <td style="padding:4px;overflow-wrap:break-word;vertical-align:top;">${g(e.plusFaible)}</td>
                        <td style="padding:4px;text-align:right;vertical-align:top;font-variant-numeric:tabular-nums;${m(e.moyenne)}">${a(e.moyenne)}</td>
                      </tr>
                    `).join(``)}
                  </tbody>
                  <tfoot class="tfoot-espace-footer">
                    <tr><td colspan="7" style="border:none;padding:0;height:14mm;"></td></tr>
                  </tfoot>
                </table>
              </div>
            `}
            <div style="display:flex;justify-content:flex-end;margin-top:14px;padding-top:8px;border-top:1px dashed #ced4da;page-break-inside:avoid;break-inside:avoid;">
              <div style="min-width:220px;max-width:55%;text-align:center;font-size:11px;overflow-wrap:break-word;">
                <div style="font-weight:700;text-transform:uppercase;color:#212529;">Le Directeur</div>
                <div style="height:40px;"></div>
                <div style="font-weight:700;color:#0f5132;border-top:1px solid #6c757d;padding-top:4px;">${s(S||`Signature et cachet`)}</div>
              </div>
            </div>
          </div>
        </div>
        </div>
      `,c.querySelector(`#sel-mode-merite`).addEventListener(`change`,async e=>{T=e.target.value,await A()});let P=c.querySelector(`#sel-groupe-merite`);P&&P.addEventListener(`change`,async e=>{E=Number(e.target.value),await A()});let F=c.querySelector(`#sel-classe-merite`);F&&F.addEventListener(`change`,async e=>{D=Number(e.target.value),await A()}),c.querySelector(`#sel-sem-merite`).addEventListener(`change`,async e=>{O=Number(e.target.value),await A()}),c.querySelector(`#sel-dev-merite`).addEventListener(`change`,async e=>{k=Number(e.target.value),await A()}),c.querySelector(`#btn-imprimer-merite`).addEventListener(`click`,()=>{_()})}await A()}export{y as render};