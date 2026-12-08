import{b as e,m as t}from"./index-CHwrL5oD.js";import{ouvrirFicheModal as n}from"./fiche-CqGy1wkm.js";var r=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),i=e=>(e||``).toString().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);async function a(o){let[s,c]=await Promise.all([e(),t.eleves.toArray()]),l=Object.fromEntries(s.map(e=>[e.id,e.nom])),u=c.map(e=>({...e,_nom:i(e.nom),_prenom:i(e.prenom),_matricule:i(e.matricule),_classeNom:l[e.classeId]||``}));if(o.innerHTML=`
    <h2 class="titre-section">Rechercher un élève</h2>
    <div class="carte">
      <div class="champ" style="margin-bottom:0;">
        <label>Nom, prénom ou n° matricule</label>
        <input id="rech-input" type="search" placeholder="Ex : ADAM, Koffi, 2050101…"
               autocomplete="off" autofocus />
      </div>
    </div>

    <div id="rech-resultats">
      <div class="vide">
        <strong>Commencez à taper</strong>
        Les résultats s'afficheront automatiquement.
      </div>
    </div>
  `,!document.getElementById(`recherche-page-styles`)){let e=document.createElement(`style`);e.id=`recherche-page-styles`,e.textContent=`
      .slot-container-page { perspective: 1000px; margin-bottom: 10px; }
      .slot-card-page {
        display: flex; align-items: center; gap: 14px; background: #fff; padding: 16px; border-radius: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,.1); border-left: 5px solid #198754;
        transition: transform 0.1s, box-shadow 0.1s; cursor: pointer;
      }
      .slot-card-page:active { transform: scale(0.98); }
      .slot-card-page.spinning {
        animation: slotSpinPage 0.08s linear infinite alternate;
        filter: blur(0.5px);
        border-left-color: #6c757d;
        background: #f8f9fa;
      }
      .slot-avatar-page { width: 50px; height: 50px; border-radius: 50%; background: #d1e7dd; color: #0f5132; font-weight: 700; font-size: 18px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden;}
      .slot-info-page { flex: 1; }
      .slot-nom-page { font-weight: 700; font-size: 16px; color: #212529; }
      .slot-meta-page { font-size: 12px; color: #6c757d; margin-top: 3px; }
      @keyframes slotSpinPage { 0% { transform: translateY(0); } 100% { transform: translateY(-2px); } }
      .rech-vide { text-align: center; padding: 20px; color: #6c757d; font-size: 13px; background: #fff; border-radius: 12px; }
    `,document.head.appendChild(e)}let d=o.querySelector(`#rech-input`),f=o.querySelector(`#rech-resultats`),p=null,m=null,h=[];function g(){m&&=(clearInterval(m),null),p&&=(clearTimeout(p),null)}function _(e,t){if(g(),!i(t.trim())){f.innerHTML=`<div class="vide"><strong>Commencez à taper</strong>Les résultats s'afficheront automatiquement.</div>`;return}if(!e.length){f.innerHTML=`<div class="rech-vide">Aucun élève trouvé pour « ${r(t.trim())} ». Essayez avec un autre nom, prénom ou matricule.</div>`;return}let s=`<div style="font-size:12px;color:#495057;margin:0 2px 10px;font-weight:600;">${e.length} élève${e.length>1?`s`:``} trouvé${e.length>1?`s`:``}</div>`,c=e.map(e=>{let t=(((e.prenom||``)[0]||``)+((e.nom||``)[0]||``)).toUpperCase()||`?`;return`
        <div class="slot-container-page">
          <div class="slot-card-page" data-id="${e.id}">
            <div class="slot-avatar-page">
              ${e.photo?`<img src="${e.photo}" style="width:100%;height:100%;object-fit:cover;">`:r(t)}
            </div>
            <div class="slot-info-page">
              <div class="slot-nom-page">${r(e.prenom)} ${r(e.nom)}</div>
              <div class="slot-meta-page">${r(e._classeNom)||`—`} ${e.sexe?` · `+r(e.sexe):``} ${e.matricule?` · `+r(e.matricule):``}</div>
            </div>
            <div style="font-size:20px;color:#198754;">➔</div>
          </div>
        </div>
      `}).join(``);f.innerHTML=s+c,f.querySelectorAll(`.slot-card-page`).forEach(e=>{e.addEventListener(`click`,()=>{n(Number(e.dataset.id),()=>a(o))})})}function v(e){let t=i(e.trim()).split(/\s+/).filter(Boolean);t.length?(h=u.filter(e=>{let n=`${e._nom} ${e._prenom} ${e._matricule} ${i(e._classeNom)}`;return t.every(e=>n.includes(e))}),_(h,e)):(h=[],_([],``))}d.addEventListener(`input`,e=>{v(e.target.value)}),d.focus()}export{a as render};