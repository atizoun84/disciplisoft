import{m as e,v as t}from"./index-CHwrL5oD.js";function n(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function r(e,t){return!t||t<=0?0:Math.min(100,Math.round(e/t*100))}async function i(i){let a=1,o=1,s=null;i.innerHTML=`
    <div class="carte" style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <strong class="titre" style="font-size:15px;">Suivi en temps réel des saisies par classe</strong>
          <div class="sous-titre">Matières et élèves renseignés sur le total configuré · Mise à jour automatique locale &amp; cloud</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <label style="font-size:12px;">
            Semestre :
            <select id="suivi-semestre" style="padding:5px 8px;border-radius:6px;border:1px solid #ced4da;">
              <option value="1">1er Semestre</option>
              <option value="2">2e Semestre</option>
            </select>
          </label>
          <label style="font-size:12px;">
            Devoir :
            <select id="suivi-devoir" style="padding:5px 8px;border-radius:6px;border:1px solid #ced4da;">
              <option value="1">1er devoir</option>
              <option value="2">2e devoir</option>
            </select>
          </label>
          <button type="button" id="btn-suivi-refresh" class="btn btn-secondaire" style="padding:5px 10px;font-size:12px;">Actualiser</button>
        </div>
      </div>
      <div id="suivi-resume-global" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;"></div>
    </div>

    <div class="carte">
      <div id="suivi-liste-classes">Chargement des classes…</div>
    </div>
  `;let c=i.querySelector(`#suivi-semestre`),l=i.querySelector(`#suivi-devoir`),u=i.querySelector(`#btn-suivi-refresh`),d=i.querySelector(`#suivi-resume-global`),f=i.querySelector(`#suivi-liste-classes`);async function p(){try{let[i,s,c,l,u]=await Promise.all([e.classes.orderBy(`nom`).toArray(),e.eleves.toArray(),e.notes.toArray(),e.incidents.toArray(),e.absences.toArray()]),p=c.filter(e=>Number(e.semestre)===a&&Number(e.devoir)===o),m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=[],C=[];for(let e of i){let n=s.filter(t=>Number(t.classeId)===Number(e.id)),r=new Set(n.map(e=>Number(e.id))),i=await t(e.id),a=Array.isArray(i.matieres)?i.matieres:[],o=new Set(a),c=p.filter(e=>r.has(Number(e.eleveId))&&e.note!==null&&e.note!==void 0&&e.note!==``),l=new Set,u=new Map;for(let e of c){(o.size===0||o.has(e.matiere))&&l.add(e.matiere);let t=Number(e.eleveId);u.set(t,(u.get(t)||0)+1)}let d=n.length,f=u.size,w=a.length,T=l.size,E=c.length,D=d*w,O=w>0?n.filter(e=>(u.get(Number(e.id))||0)>=w).length:0;m+=d,h+=f,g+=w,_+=T;let k=D>0?E>0&&E<D:d>0&&f>0&&f<d,A=D>0&&E>=D;k&&(b+=1,S.push(e.nom)),A&&(x+=1),v+=E,y+=D,C.push({cls:e,nbEleves:d,nbElevesRenseignes:f,nbElevesComplets:O,nbMatieresTotal:w,nbMatieresRenseignees:T,nbNotesSaisies:E,capaciteNotes:D,matieresClasse:a,matieresRenseigneesSet:l})}let w=new Date().toLocaleTimeString(`fr-FR`,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`});if(d.innerHTML=`
        <div style="background:#f8f9fa;border:1px solid #dee2e6;border-radius:8px;padding:8px 10px;">
          <div style="font-size:11px;color:#6c757d;">Classes configurées</div>
          <div style="font-size:17px;font-weight:700;color:#0f5132;">${i.length}</div>
          <div style="font-size:10.5px;color:#6c757d;">Terminées : ${x} · Maj : ${w}</div>
        </div>
        <div style="background:#fff8e6;border:1px solid #ffe08a;border-radius:8px;padding:8px 10px;">
          <div style="font-size:11px;color:#856404;">Classes en cours de saisie</div>
          <div style="font-size:17px;font-weight:700;color:#996500;">${b} / ${i.length}</div>
          <div style="font-size:10.5px;color:#856404;">${r(b,i.length)}% partiellement saisies</div>
          ${S.length>0?`<div class="liste-classes-en-cours">${S.map(e=>`<span class="puce-classe-en-cours"><span class="pulse-en-cours" aria-hidden="true"></span>${n(e)}</span>`).join(``)}</div>`:`<div style="font-size:10.5px;color:#856404;margin-top:4px;">Aucune classe en cours</div>`}
        </div>
        <div style="background:#f8f9fa;border:1px solid #dee2e6;border-radius:8px;padding:8px 10px;">
          <div style="font-size:11px;color:#6c757d;">Élèves renseignés / Total</div>
          <div style="font-size:17px;font-weight:700;color:#0f5132;">${h} / ${m}</div>
          <div style="font-size:10.5px;color:#6c757d;">${r(h,m)}% sur la période</div>
        </div>
        <div style="background:#f8f9fa;border:1px solid #dee2e6;border-radius:8px;padding:8px 10px;">
          <div style="font-size:11px;color:#6c757d;">Matières renseignées / Total</div>
          <div style="font-size:17px;font-weight:700;color:#0f5132;">${_} / ${g}</div>
          <div style="font-size:10.5px;color:#6c757d;">${r(_,g)}% (cumul classes)</div>
        </div>
        <div style="background:#f8f9fa;border:1px solid #dee2e6;border-radius:8px;padding:8px 10px;">
          <div style="font-size:11px;color:#6c757d;">Total notes saisies / Capacité</div>
          <div style="font-size:17px;font-weight:700;color:#0f5132;">${v} / ${y}</div>
          <div style="font-size:10.5px;color:#6c757d;">Incidents : ${l.length} · Absences : ${u.length}</div>
        </div>
      `,C.length===0){f.innerHTML=`<div class="sous-titre">Aucune classe configurée pour le moment.</div>`;return}f.innerHTML=`
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
            <thead>
              <tr style="background:#eef5f1;border-bottom:1.5px solid #ced4da;">
                <th style="text-align:left;padding:7px 8px;">Classe</th>
                <th style="text-align:left;padding:7px 8px;">Matières renseignées / Total</th>
                <th style="text-align:left;padding:7px 8px;">Élèves renseignés / Total</th>
                <th style="text-align:right;padding:7px 8px;">Total notes / classe</th>
                <th style="text-align:right;padding:7px 8px;">Avancement</th>
              </tr>
            </thead>
            <tbody>
              ${C.map(e=>{let t=e.capaciteNotes>0?r(e.nbNotesSaisies,e.capaciteNotes):r(e.nbElevesRenseignes,e.nbEleves),i=e.matieresClasse.filter(t=>!e.matieresRenseigneesSet.has(t));return`
                  <tr style="border-bottom:1px solid #e9ecef;">
                    <td style="padding:7px 8px;vertical-align:top;">
                      <strong>${n(e.cls.nom)}</strong>
                      ${e.nbMatieresTotal===0?`<div style="font-size:11px;color:#b02a37;">Aucun groupe de coefficients lié</div>`:`<div style="font-size:11px;color:#6c757d;">${e.nbElevesComplets}/${e.nbEleves} élèves complets</div>`}
                    </td>
                    <td style="padding:7px 8px;vertical-align:top;">
                      <strong>${e.nbMatieresRenseignees} / ${e.nbMatieresTotal}</strong>
                      <span style="color:#6c757d;font-size:11px;">(${r(e.nbMatieresRenseignees,e.nbMatieresTotal)}%)</span>
                      ${i.length>0?`<div style="font-size:10.5px;color:#6c757d;">Sans note : ${n(i.join(`, `))}</div>`:e.nbMatieresTotal>0?`<div style="font-size:10.5px;color:#198754;">Toutes les matières ont au moins 1 note</div>`:``}
                    </td>
                    <td style="padding:7px 8px;vertical-align:top;">
                      <strong>${e.nbElevesRenseignes} / ${e.nbEleves}</strong>
                      <span style="color:#6c757d;font-size:11px;">(${r(e.nbElevesRenseignes,e.nbEleves)}%)</span>
                    </td>
                    <td style="padding:7px 8px;text-align:right;vertical-align:top;font-variant-numeric:tabular-nums;">
                      <strong>${e.nbNotesSaisies}</strong>
                      ${e.capaciteNotes>0?`<span style="color:#6c757d;">/ ${e.capaciteNotes}</span>`:``}
                    </td>
                    <td style="padding:7px 8px;text-align:right;vertical-align:top;font-variant-numeric:tabular-nums;">
                      <span style="font-weight:700;color:${t===100?`#198754`:`#0f5132`};">${t}%</span>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      `}catch(e){f.innerHTML=`<div class="vide">Erreur de lecture : ${n(e.message)}</div>`}}c.addEventListener(`change`,()=>{a=Number(c.value),p()}),l.addEventListener(`change`,()=>{o=Number(l.value),p()}),u.addEventListener(`click`,()=>{p()});let m=()=>p();return window.addEventListener(`disciplisoft:cloud-updated`,m),window.addEventListener(`storage`,m),s=setInterval(()=>{document.visibilityState===`visible`&&location.hash.includes(`/suivi-saisie`)&&p()},5e3),await p(),()=>{s&&clearInterval(s),window.removeEventListener(`disciplisoft:cloud-updated`,m),window.removeEventListener(`storage`,m)}}export{i as render};