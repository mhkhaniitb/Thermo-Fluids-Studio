'use strict';
const NOTE_DOMAINS={'heat-transfer':{name:'Heat Transfer',prefix:'HT'},'thermodynamics':{name:'Thermodynamics',prefix:'TD'},'fluid-mechanics':{name:'Fluid Mechanics',prefix:'FM'}};
const NOTE_STATUS={available:'Available',planned:'Planned','in-development':'In development'};
function validateNotes(rows, games=null){
 if(!Array.isArray(rows))throw Error('notes.json must contain an array.');
 const ids=new Set(),paths=new Set(),fields=['id','course','domain','module','moduleTitle','order','title','description','version','status','file','relatedGames','relatedLabs'];
 for(const n of rows){
  if(!n||fields.some(k=>!Object.hasOwn(n,k)))throw Error('Missing note fields.');
  if(!Object.hasOwn(NOTE_DOMAINS,n.domain)||typeof n.id!=='string'||!new RegExp('^'+NOTE_DOMAINS[n.domain].prefix+'-N[0-9]{2,}(?:[.][0-9]{2,})?$').test(n.id)||ids.has(n.id))throw Error('Invalid or duplicate note ID: '+n.id);
  ids.add(n.id);
  for(const k of ['course','moduleTitle','title','description','version','status','file'])if(typeof n[k]!=='string')throw Error('Invalid '+k+': '+n.id);
  if(!n.course.trim()||!n.moduleTitle.trim()||!n.title.trim()||!Number.isInteger(n.module)||n.module<1||!Number.isInteger(n.order)||n.order<0||!Object.hasOwn(NOTE_STATUS,n.status))throw Error('Invalid note metadata: '+n.id);
  if(n.file){
   if(!n.file.startsWith(n.domain+'/notes/')||!n.file.endsWith('.html')||!/^[-A-Za-z0-9_./]+$/.test(n.file)||n.file.split('/').some(p=>p==='..'||p==='.'||!p)||paths.has(n.file))throw Error('Invalid or duplicate note path: '+n.id);
   paths.add(n.file);
  }
  if(n.status==='available'&&(!n.file||!n.version.trim()))throw Error('Available note needs path and version: '+n.id);
  for(const [k,c] of [['relatedGames','concepts'],['relatedLabs','labs']]){
   if(!Array.isArray(n[k])||new Set(n[k]).size!==n[k].length||n[k].some(id=>typeof id!=='string'||!id.trim()))throw Error('Invalid related IDs: '+n.id);
   if(games&&n[k].some(id=>!games.some(g=>g.id===id&&g.category===c)))throw Error('Unrecognised related activity: '+n.id);
  }
 }
 return rows;
}
function orderNotes(rows,domain){return rows.filter(n=>n.domain===domain).sort((a,b)=>a.course.localeCompare(b.course)||a.module-b.module||a.order-b.order||a.id.localeCompare(b.id))}
function noteEl(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
async function notesFetch(root,file){const r=await fetch(root+file,{cache:'no-store'});if(!r.ok)throw Error('Cannot load '+file+' ('+r.status+')');return r.json()}
function noteCard(n,root,games){
 const el=noteEl('article',undefined,'card'),meta=noteEl('div',undefined,'meta');
 meta.append(noteEl('span',NOTE_STATUS[n.status],'badge '+n.status),noteEl('span',n.id+(n.version?' · V'+n.version:'')));el.append(meta,noteEl('h3',n.title),noteEl('p',n.description,'muted'));
 if(n.status==='available'){
  const acts=noteEl('div',undefined,'actions'),a=noteEl('a','Open lesson','btn primary');a.href=root+n.file;acts.append(a);
  const dl=noteEl('a','Download HTML','btn');dl.href=root+n.file;dl.download='';acts.append(dl);el.append(acts);
 }
 for(const [ids,label,category] of [[n.relatedGames,'Related game','concepts'],[n.relatedLabs,'Related lab','labs']]){
  for(const id of ids){const g=games.find(x=>x.id===id&&x.category===category);if(!g)continue;
   const row=noteEl('p',undefined,'related');row.append(noteEl('strong',label+': '));
   if(g.status==='available'){const a=noteEl('a',g.title);a.href=root+g.file;row.append(a)}else row.append(noteEl('span',g.title+' ('+g.status+')'));
   el.append(row);
  }
 }
 return el;
}
async function initNotes(){
 const target=document.querySelector('[data-notes]');if(!target)return;
 const domain=target.dataset.notes,root=target.dataset.root;
 let games=[];
 try{games=validateRegistry(await notesFetch(root,'games.json'))}catch{}
 const render=rows=>{
  if(domain==='home'){for(const d of Object.keys(NOTE_DOMAINS)){const e=document.getElementById('notes-count-'+d);if(e)e.textContent=rows.filter(n=>n.domain===d&&n.status==='available').length+' notes available'}return;}
  target.replaceChildren();let group=null,grid=null;
  for(const n of orderNotes(rows,domain)){const current=n.course+'|'+n.module;if(current!==group){group=current;target.append(noteEl('h2',n.course+' · Module '+n.module+' — '+n.moduleTitle));grid=noteEl('div',undefined,'studio-grid');target.append(grid)}grid.append(noteCard(n,root,games))}
  if(!grid)target.append(noteEl('p','Lecture notes will appear here when released.','empty'));
 };
 const error=document.getElementById('notesError'),input=document.getElementById('localNotes');
 try{render(validateNotes(await notesFetch(root,'notes.json'),games.length?games:null))}
 catch(e){if(error)error.textContent=e.message+' — use the local notes.json picker or local web server.';if(input){input.hidden=false;input.addEventListener('change',async()=>{try{render(validateNotes(JSON.parse(await input.files[0].text())));error.textContent='Local notes catalogue loaded.'}catch(e){error.textContent=e.message}})}}
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',initNotes);
