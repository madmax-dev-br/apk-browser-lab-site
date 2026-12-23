const __G = globalThis.__apkBundle ??= { mods: Object.create(null), cache: Object.create(null), chunks: Object.create(null) };
const __base = import.meta.url;
const __def = __G.def ??= (e, map) => {
  const d = Object.create(null);
  for (const k in map) d[k] = { enumerable: true, configurable: true, get: map[k] };
  Object.defineProperties(e, d);
};
const __r = __G.req ??= id => {
  let e = __G.cache[id];
  if (e) return e;
  const entry = __G.mods[id];
  if (!entry) throw new Error('Bundle missing module: ' + id);
  e = __G.cache[id] = Object.create(null);
  entry[0](e, __r, { url: entry[1] });
  return e;
};
const __imp = __G.imp ??= (chunkRel, id) => {
  if (__G.mods[id]) return Promise.resolve(__r(id));
  const href = new URL(chunkRel, __base).href;
  return (__G.chunks[href] ??= import(href)).then(() => __r(id));
};
const __reg = __G.reg ??= list => { for (const id in list) if (!__G.mods[id]) __G.mods[id] = list[id]; };
__reg({
"code-browser.js": [(__e, __r, __m) => {
__def(__e, { tokenizeViewLine: () => tokenizeViewLine, createCodeBrowser: () => createCodeBrowser });

const { tokenizeSmaliLine, smaliReferences, lineDiff } = __r("smali-tools.js");
const { createCodeEditor } = __r("code-editor.js");
const { CODE_BROWSER } = __r("method-hooks-panel.js");
const { createCodePanes } = __r("code-panes.js");
const LINE_H=18,ROW_H=24,OVERSCAN=12,MAX_RESULTS=3000,AUTO_RESULTS=400,CHECK_MS=500;
const KIND_LABEL={class:'Classes',method:'Methods',field:'Fields',string:'Strings',file:'Files'};
const dotted=d=>d.startsWith('L')&&d.endsWith(';')?d.slice(1,-1).replaceAll('/','.'):d;
const simpleName=d=>{const n=dotted(d);return n.slice(n.lastIndexOf('.')+1);};
const JAVA_KEYWORDS=new Set('abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while'.split(' '));
const JAVA_LITERALS=new Set(['true','false','null']);
function tokenizeViewLine(line,language){
if(language==='smali')return tokenizeSmaliLine(line);
const out=[];
if(language==='java'){
for(const m of line.matchAll(/\/\/.*$|\/\*.*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z_]\w*|[A-Za-z_$][\w$]*|\b\d[\w.]*/g)){
const t=m[0],c=t[0],end=m.index+t.length;
const kind=c==='/'?'comment':c==='"'||c==="'"?'string':c==='@'?'annotation':c>='0'&&c<='9'?'number':JAVA_LITERALS.has(t)?'literal':JAVA_KEYWORDS.has(t)?'keyword'
:/^\s*\(/.test(line.slice(end))&&!/\bnew\s+(?:[\w$]+\.)*$/.test(line.slice(0,m.index))?'method':/^[A-Z][A-Z0-9_]+$/.test(t)?'constant':/^[A-Z]/.test(t)?'type':null;
if(kind)out.push([m.index,end,kind]);
}
return out;
}
if(language==='xml'){
for(const m of line.matchAll(/<\/?[\w:.-]+|\/?>|"[^"]*"|[\w:.-]+(?==)|<!--.*?-->|<\?.*?\?>/g)){
const t=m[0],kind=t.startsWith('<!--')||t.startsWith('<?')?'comment':t[0]==='"'?'string':t[0]==='<'||t.endsWith('>')?'keyword':'key';
out.push([m.index,m.index+t.length,kind]);
}
return out;
}
if(language==='hex'){const m=/^([0-9a-f]{8})/.exec(line);if(m)out.push([0,8,'comment']);return out;}
return out;
}
const VIEW_KEY='apkweb.code.view.v1';
function createCodeBrowser({root,vm,hooks,trace=()=>{},getPackage=()=>null,debugging=()=>false,storage=(()=>{try{return globalThis.localStorage??null;}catch{return null;}})(),win=globalThis.window,doc=globalThis.document}){
const savedView=(()=>{try{return storage?.getItem?.(VIEW_KEY)==='smali'?'smali':'java';}catch{return'java';}})();
const h=(tag,props={},...children)=>{
const el=doc.createElement(tag);
for(const[k,v]of Object.entries(props)){if(v===undefined||v===null||v===false)continue;if(k==='class')el.className=v;else if(k==='text')el.textContent=v;else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else el.setAttribute(k,v===true?'':String(v));}
for(const child of children.flat())if(child!==null&&child!==undefined&&child!==false)el.append(child);
return el;
};
const S={
attached:false,packageName:null,inited:false,side:'classes',query:'',framework:false,search:null,searchSeq:0,tree:[],treeLoaded:new Map(),expanded:new Set(),files:null,fileExpanded:new Set(),
doc:null,tab:savedView,preferred:savedView,fellBack:false,views:new Map(),javaUsed:false,history:[],selection:{line:-1},markers:new Map(),gutterListeners:new Set(),openListeners:new Set(),find:{query:'',hits:[],at:-1},
edit:null,modified:new Map(),fileEdits:new Map(),checkTimer:null,stale:false,
};
const countNode=root.querySelector('.cb-count');
const query=h('input',{class:'cb-query',type:'search',placeholder:'Search code and files',title:'Classes, methods, fields, string constants and APK files','aria-label':'Search the code and files of the app',spellcheck:'false',autocomplete:'off'});
const frameworkBox=h('input',{type:'checkbox',class:'cb-framework'});
const modeButtons=['classes','files','usage'].map(mode=>h('button',{type:'button',class:'cb-mode',role:'tab','data-mode':mode,'aria-selected':String(mode==='classes'),text:mode==='classes'?'Classes':mode==='files'?'Files':'Usage',title:mode==='usage'?'Size of the APK\'s folders, files and packages, the classes the run reached, and a trimmed copy without the rest (docs/USAGE-CLEANUP.md)':null}));
const list=h('div',{class:'cb-list',role:'listbox',tabindex:'0','aria-label':'Classes'}),listSpacer=h('div',{class:'cb-spacer'}),listRows=h('div',{class:'cb-rows'});
list.append(listSpacer,listRows);
const sideStatus=h('p',{class:'cb-side-status',role:'status'});
const side=h('div',{class:'cb-side'},h('div',{class:'cb-search'},query,h('label',{class:'cb-check',title:'Also search the framework (the AOSP classes the lab runs from DEX)'},frameworkBox,' Framework')),
h('div',{class:'cb-modes',role:'tablist','aria-label':'Browse'},...modeButtons),list,sideStatus);
const title=h('div',{class:'cb-title'}),meta=h('div',{class:'cb-meta'});
const tabs=['java','smali','info'].map(tab=>h('button',{type:'button',class:'cb-tab',role:'tab','data-tab':tab,'aria-selected':String(tab===savedView),text:tab==='smali'?'Smali':tab==='java'?'Java':'Info',title:tab==='java'?'Decompiled Java (readable, not the original source): breakpoints and steps work on its lines':null}));
const backButton=h('button',{type:'button',class:'cb-button cb-back',title:'Back (Alt+Left)',disabled:true,text:'Back'});
const findButton=h('button',{type:'button',class:'cb-button',title:'Find in this file (Ctrl+F)',text:'Find'});
const editButton=h('button',{type:'button',class:'cb-button cb-edit-button',disabled:true,text:'Edit method'});
const revertButton=h('button',{type:'button',class:'cb-button cb-revert-button',hidden:true,text:'Revert'});
const head=h('div',{class:'cb-head'},backButton,h('div',{class:'cb-heading'},title,meta),h('div',{class:'cb-tabs',role:'tablist','aria-label':'View'},...tabs),h('div',{class:'cb-actions'},findButton,revertButton,editButton));
const findInput=h('input',{class:'cb-find-input',type:'search',placeholder:'Find in file','aria-label':'Find in this file',spellcheck:'false'});
const findCount=h('span',{class:'cb-find-count','aria-live':'polite'});
const findBar=h('div',{class:'cb-find',hidden:true},findInput,h('button',{type:'button',class:'cb-button',title:'Previous (Shift+Enter)','aria-label':'Previous match',text:'↑',onclick:()=>findStep(-1)}),
h('button',{type:'button',class:'cb-button',title:'Next (Enter)','aria-label':'Next match',text:'↓',onclick:()=>findStep(1)}),findCount,h('button',{type:'button',class:'cb-button','aria-label':'Close find',text:'Close',onclick:()=>closeFind()}));
const view=h('div',{class:'cb-view',tabindex:'0',role:'document','aria-label':'Code'}),viewSpacer=h('div',{class:'cb-spacer'}),viewRows=h('div',{class:'cb-rows cb-code'});
view.append(viewSpacer,viewRows);
const info=h('div',{class:'cb-info',hidden:true});
const image=h('div',{class:'cb-image',hidden:true});
const usageBox=h('div',{class:'cb-info cb-usage',hidden:true,role:'region','aria-label':'Usage and size'});
const empty=h('div',{class:'cb-empty'},h('p',{class:'cb-empty-title',text:'Open an APK to read its code.'}),h('p',{text:'Then search for a class, a method, a string or a file, or open a package on the left.'}));
const editTitle=h('div',{class:'cb-edit-title'}),editNote=h('p',{class:'cb-edit-note'}),editErrors=h('ul',{class:'cb-errors',hidden:true});
const applyButton=h('button',{type:'button',class:'cb-button cb-primary',text:'Apply'}),diffButton=h('button',{type:'button',class:'cb-button','aria-pressed':'false',text:'Diff'});
const cancelButton=h('button',{type:'button',class:'cb-button',text:'Close'});
const editorBox=h('div',{class:'ce cb-editor','data-lang':'smali'},
h('div',{class:'ce-gutter','aria-hidden':'true'},h('div',{id:'cb-editor-gutter',class:'ce-gutter-lines'})),
h('div',{class:'ce-main'},h('pre',{class:'ce-hl','aria-hidden':'true'},h('code',{id:'cb-editor-hl'})),h('textarea',{id:'cb-editor',class:'ce-input',wrap:'off',spellcheck:'false',autocomplete:'off',autocapitalize:'off','aria-label':'Smali of the method'})));
const editorBar=h('div',{class:'ce-bar'},h('span',{id:'cb-editor-status',class:'ce-status',role:'status','aria-live':'polite'}),h('span',{id:'cb-editor-pos',class:'ce-pos','aria-hidden':'true'}));
const diffPane=h('div',{class:'cb-diff',hidden:true,role:'region','aria-label':'Original and modified'});
const editPane=h('div',{class:'cb-edit',hidden:true},h('div',{class:'cb-edit-head'},editTitle,h('div',{class:'cb-actions'},diffButton,cancelButton,applyButton)),editNote,
h('div',{class:'cb-edit-body'},h('div',{class:'cb-edit-code'},editorBox,editorBar,editErrors),diffPane));
const main=h('div',{class:'cb-main'},head,findBar,h('div',{class:'cb-stage'},view,info,image,usageBox,empty,editPane));
const body=root.querySelector('.cb-body')??root.appendChild(h('div',{class:'cb-body'}));
body.replaceChildren(side,main);
const panes=createCodePanes({body,side,doc,win});
const byId=id=>doc.getElementById(id);
const editor=createCodeEditor({$:byId,id:'cb-editor',language:'smali',label:'smali',tokenizers:{smali:tokenizeSmaliLine},onChange:()=>{scheduleCheck();},onStatus:()=>{}});
const raf=typeof win?.requestAnimationFrame==='function'?fn=>win.requestAnimationFrame(fn):fn=>setTimeout(fn,16);
let listFrame=false,viewFrame=false;
const scheduleList=()=>{if(!root.open)return;if(!listFrame){listFrame=true;raf(paintList);}};
const scheduleView=()=>{if(!root.open)return;if(!viewFrame){viewFrame=true;raf(paintView);}};
list.addEventListener('scroll',()=>{scheduleList();maybeMoreResults();});
view.addEventListener('scroll',scheduleView);
if(typeof win?.ResizeObserver==='function'){new win.ResizeObserver(()=>{scheduleList();scheduleView();}).observe(list);new win.ResizeObserver(scheduleView).observe(view);}
function sideRows(){
if(S.query)return S.search?.rows??[];
return S.side==='files'?fileRows():S.tree;
}
function paintList(){
listFrame=false;
const rows=sideRows(),top=list.scrollTop||0,height=list.clientHeight||400;
listSpacer.style.height=`${rows.length*ROW_H}px`;
const first=Math.max(0,Math.floor(top/ROW_H)-OVERSCAN),last=Math.min(rows.length,Math.ceil((top+height)/ROW_H)+OVERSCAN);
listRows.style.transform=`translateY(${first*ROW_H}px)`;
const out=[];
for(let i=first;i<last;i++)out.push(sideRow(rows[i],i));
listRows.replaceChildren(...out);
}
function sideRow(row,index){
const el=h('div',{class:`cb-row cb-row-${row.type}${row.current?' is-current':''}`,role:row.type==='header'?'presentation':'option','data-index':index,style:`padding-left:${8+(row.depth??0)*14}px`});
if(row.type==='header'){el.append(h('span',{class:'cb-row-name',text:row.label}),h('span',{class:'cb-row-meta',text:row.meta??''}));return el;}
if(row.type==='package'||row.type==='folder'||row.type==='root')el.append(h('span',{class:'cb-twist','aria-hidden':'true',text:row.open?'▾':'▸'}));
else el.append(h('span',{class:'cb-twist','aria-hidden':'true'}));
el.append(h('span',{class:'cb-row-name',text:row.label}));
if(row.meta)el.append(h('span',{class:'cb-row-meta',text:row.meta}));
if(row.badge)el.append(h('span',{class:`cb-badge cb-badge-${row.badge}`,text:row.badge==='modified'?'modified':row.badge==='edited'?'edited':'framework'}));
if(row.title)el.title=row.title;
return el;
}
list.addEventListener('click',event=>{const row=event.target.closest?.('.cb-row');if(!row)return;activateRow(sideRows()[Number(row.dataset.index)]);});
list.addEventListener('keydown',event=>{
const rows=sideRows();if(!rows.length)return;
let at=rows.findIndex(r=>r.current);if(at<0)at=Math.floor((list.scrollTop||0)/ROW_H)-1;
const move=d=>{let i=at;do{i=Math.max(0,Math.min(rows.length-1,i+d));}while(rows[i]?.type==='header'&&i>0&&i<rows.length-1);rows.forEach(r=>{r.current=false;});rows[i].current=true;revealRow(i);scheduleList();};
if(event.key==='ArrowDown'){event.preventDefault();move(1);}
else if(event.key==='ArrowUp'){event.preventDefault();move(-1);}
else if(event.key==='Enter'&&at>=0){event.preventDefault();activateRow(rows[at]);}
});
function revealRow(i){const top=i*ROW_H;if(top<list.scrollTop)list.scrollTop=top;else if(top+ROW_H>list.scrollTop+list.clientHeight)list.scrollTop=top+ROW_H-list.clientHeight;}
async function activateRow(row){
if(!row||row.type==='header')return;
sideRows().forEach(r=>{r.current=r===row;});scheduleList();
if(row.type==='package'||row.type==='root'){await togglePackage(row);return;}
if(row.type==='folder'){if(S.fileExpanded.has(row.path))S.fileExpanded.delete(row.path);else S.fileExpanded.add(row.path);scheduleList();return;}
if(row.type==='more'){continueSearch(true);return;}
if(row.type==='class')return open(row.descriptor);
if(row.type==='method')return open(row.descriptor,{method:{name:row.name,signature:row.signature}});
if(row.type==='field')return open(row.descriptor,{field:row.name});
if(row.type==='string')return open(row.descriptor,{method:{name:row.method,signature:row.signature},pc:row.pc});
if(row.type==='file')return open(row.path);
}
async function loadPackage(path,framework){
const key=`${framework?'f':'a'}:${path}`;
if(!S.treeLoaded.has(key))S.treeLoaded.set(key,await vm.codeService('class-tree',{package:path,framework}));
return S.treeLoaded.get(key);
}
async function rebuildTree(){
const rows=[];
const add=async(path,framework,depth)=>{
const node=await loadPackage(path,framework);
for(const p of node.packages){
let label=p.name,at=p.path,inner=await loadPackage(at,framework);
while(inner.packages.length===1&&!inner.classes.length){label+='.'+inner.packages[0].name;at=inner.packages[0].path;inner=await loadPackage(at,framework);}
const open=S.expanded.has(`${framework?'f':'a'}:${at}`);
rows.push({type:'package',label,path:at,framework,depth,open,meta:String(p.count)});
if(open)await add(at,framework,depth+1);
}
for(const c of node.classes)rows.push({type:'class',label:c.name.replaceAll('$','.'),descriptor:c.descriptor,depth,title:dotted(c.descriptor),badge:[...S.modified.keys()].some(k=>k.startsWith(c.descriptor+'->'))?'modified':null});
};
await add('',false,0);
const frameworkOpen=S.expanded.has('f:');
rows.push({type:'root',label:'Framework (AOSP classes the lab runs from DEX)',path:'',framework:true,depth:0,open:frameworkOpen});
if(frameworkOpen)await add('',true,1);
S.tree=rows;scheduleList();
}
async function togglePackage(row){
const key=`${row.framework?'f':'a'}:${row.path}`;
if(S.expanded.has(key))S.expanded.delete(key);else S.expanded.add(key);
await rebuildTree().catch(error=>setSideStatus(error.message));
}
function fileRows(){
if(!S.files)return[];
const rows=[],seen=new Set();
for(const file of S.files){
const parts=file.path.split('/');let visible=true;
for(let i=0;i<parts.length-1&&visible;i++){
const path=parts.slice(0,i+1).join('/');
if(!seen.has(path)){seen.add(path);rows.push({type:'folder',label:parts[i],path,depth:i,open:S.fileExpanded.has(path)});}
visible=S.fileExpanded.has(path);
}
if(visible)rows.push({type:'file',label:parts.at(-1),path:file.path,depth:parts.length-1,meta:file.size!==null?sizeText(file.size):'',badge:S.fileEdits.has(file.path)||file.edited?'edited':null,title:file.aliases?.length?`${file.path} (${file.aliases.join(', ')})`:file.path});
}
return rows;
}
const sizeText=n=>n<1024?`${n} B`:n<1048576?`${(n/1024).toFixed(1)} KB`:`${(n/1048576).toFixed(1)} MB`;
async function loadFiles(){if(!S.files){S.files=(await vm.codeService('files')).files;}scheduleList();}
let searchTimer=null;
query.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>startSearch(query.value.trim()),180);});
query.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();list.focus();}if(event.key==='Escape'){query.value='';startSearch('');}});
frameworkBox.addEventListener('change',()=>{S.framework=frameworkBox.checked;if(S.query)startSearch(S.query);});
function startSearch(text){
S.query=text;const seq=++S.searchSeq;
list.scrollTop=0;
if(!text){S.search=null;setSideStatus('');list.setAttribute('aria-label',S.side==='files'?'Files':'Classes');scheduleList();return;}
list.setAttribute('aria-label','Search results');
S.search={seq,rows:[],cursor:undefined,count:0,lastKind:null,ms:0,running:false};
scheduleList();continueSearch(false);
}
async function continueSearch(user){
const search=S.search;if(!search||search.running||search.cursor===null)return;
search.running=true;setSideStatus(search.count?`${search.count} found, searching…`:'Searching…');
try{
while(search===S.search&&search.cursor!==null&&(user||search.count<AUTO_RESULTS)&&search.count<MAX_RESULTS){
const step=await vm.codeService('search',{query:S.query,cursor:search.cursor??null,limit:200,framework:S.framework});
if(search!==S.search)return;
search.ms+=step.ms??0;
search.rows=search.rows.filter(r=>r.type!=='more');
for(const result of step.results){
if(result.kind!==search.lastKind){search.rows.push({type:'header',label:KIND_LABEL[result.kind]??result.kind,kind:result.kind});search.lastKind=result.kind;}
search.rows.push(resultRow(result));search.count++;
}
search.cursor=step.cursor;
updateHeaders(search);scheduleList();
if(!user&&search.count>=AUTO_RESULTS)break;
await new Promise(resolve=>setTimeout(resolve,0));
}
if(search.cursor!==null&&search.count<MAX_RESULTS)search.rows.push({type:'more',label:'Search more…',depth:0});
setSideStatus(search.count?`${search.count}${search.cursor!==null?'+':''} found`:`Nothing matches “${S.query}”${S.framework?'':'. Tick Framework to search the AOSP classes too.'}`);
scheduleList();
}catch(error){setSideStatus(error.code==='no-apk'?'Open an APK first.':`Search failed: ${error.message}`);}
finally{search.running=false;}
}
function updateHeaders(search){const counts=new Map();for(const r of search.rows)if(r.type!=='header'&&r.kind)counts.set(r.kind,(counts.get(r.kind)??0)+1);for(const r of search.rows)if(r.type==='header')r.meta=String(counts.get(r.kind)??0);}
function resultRow(r){
const badge=r.framework?'framework':r.edited?'edited':null;
switch(r.kind){
case'class':{const cut=r.name.lastIndexOf('.');return{type:'class',kind:'class',label:r.name.slice(cut+1).replaceAll('$','.'),meta:cut>0?r.name.slice(0,cut):'',descriptor:r.descriptor,badge,title:`${r.name} (${r.file})`};}
case'method':return{type:'method',kind:'method',label:`${simpleName(r.descriptor)}.${r.name}${r.signature}`,descriptor:r.descriptor,name:r.name,signature:r.signature,badge,title:r.key};
case'field':return{type:'field',kind:'field',label:`${simpleName(r.descriptor)}.${r.name}:${r.type}`,descriptor:r.descriptor,name:r.name,badge,title:r.key};
case'string':return{type:'string',kind:'string',label:JSON.stringify(r.value.length>120?r.value.slice(0,120)+'…':r.value),meta:`${simpleName(r.descriptor)}.${r.method}`,descriptor:r.descriptor,method:r.method,signature:r.signature,pc:r.pc,badge,title:`${r.key} @ pc ${r.pc}`};
default:return{type:'file',kind:'file',label:r.path,path:r.path,meta:r.aliases?.length?r.aliases.join(', '):(r.size!==null&&r.size!==undefined?sizeText(r.size):''),badge};
}
}
function maybeMoreResults(){const s=S.search;if(s&&!s.running&&s.cursor!==null&&list.scrollTop+list.clientHeight>(s.rows.length-20)*ROW_H)continueSearch(true);}
const setSideStatus=text=>{sideStatus.textContent=text;};
for(const button of modeButtons)button.addEventListener('click',()=>setSide(button.dataset.mode));
function setSide(mode){
S.side=mode;for(const b of modeButtons)b.setAttribute('aria-selected',String(b.dataset.mode===mode));
if(S.query){query.value='';startSearch('');}
list.setAttribute('aria-label',mode==='files'?'Files':'Classes');list.scrollTop=0;
if(mode==='files')loadFiles().catch(error=>setSideStatus(error.message));else scheduleList();
if(mode==='usage')showUsage();else if(!usageBox.hidden){if(S.doc)open(S.doc.kind==='file'?S.doc.path:S.doc.descriptor,{push:false}).catch(()=>{});else showStage('empty');renderHead();}
}
function showStage(which){view.hidden=which!=='view';info.hidden=which!=='info';image.hidden=which!=='image';usageBox.hidden=which!=='usage';empty.hidden=which!=='empty';editPane.hidden=which!=='edit';}
let usagePanel=null,usageLoading=null;
async function showUsage(){
if(!S.attached){setSideStatus('Open an APK first.');return;}
if(S.edit)closeEditor();
showStage('usage');title.textContent='Usage and size';meta.textContent='What the run reached, and how big each part of the APK is';
for(const t of tabs)t.hidden=true;editButton.hidden=true;revertButton.hidden=true;
if(!usagePanel){
usageLoading??=import('./usage-panel.js?v=c3cc2e934d2f').then(({createUsagePanel})=>(usagePanel=createUsagePanel({root:usageBox,doc,vm,packageName:()=>S.packageName,
openClass:descriptor=>open(descriptor).catch(error=>setNote(error.message)),
save:(name,blob)=>{const url=URL.createObjectURL(blob),link=h('a',{href:url,download:name,hidden:true});doc.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}})));
try{await usageLoading;}catch(error){usageLoading=null;usageBox.replaceChildren(h('p',{text:`The Usage view could not load: ${error.message}`}));return;}
}
usagePanel.show();
}
function currentText(){const d=S.doc;if(!d)return null;return d.kind==='file'?d.file:S.tab==='java'?d.java??d.javaWait??null:d.smali;}
function paintView(){
viewFrame=false;
const t=currentText();if(!t||view.hidden)return;
const lines=t.lines,top=view.scrollTop||0,height=view.clientHeight||400;
viewSpacer.style.height=`${lines.length*LINE_H+8}px`;
const first=Math.max(0,Math.floor(top/LINE_H)-OVERSCAN),last=Math.min(lines.length,Math.ceil((top+height)/LINE_H)+OVERSCAN);
viewRows.style.transform=`translateY(${first*LINE_H}px)`;
view.style.setProperty('--cb-digits',String(Math.max(3,String(lines.length).length)));
const out=[],find=S.find,hitLines=find.hitsByLine;
for(let n=first;n<last;n++)out.push(viewLine(t,n,hitLines?.get(n)));
viewRows.replaceChildren(...out);
}
function viewLine(t,n,hits){
const line=t.lines[n],pc=t.pcOfLine?t.pcOfLine[n]:-1,marker=S.markers.get(n),selected=S.selection.line===n;
const row=h('div',{class:`cb-line${selected?' is-selected':''}${marker?` cb-marker-${marker}`:''}${t.modifiedLines?.has(n)?' is-modified':''}`,'data-line':n});
const gutter=h('span',{class:'cb-gutter','data-line':n,title:pc>=0?`line ${n+1}, dex pc ${pc} (0x${pc.toString(16)})${t.language==='java'&&t.pcsOfLine?.[n]?.length>3?`, ${t.pcsOfLine[n].length-2} instructions`:''}`:`line ${n+1}`},
h('span',{class:'cb-mark','aria-hidden':'true'}),h('span',{class:'cb-ln',text:String(n+1)}),h('span',{class:'cb-pc',text:pc>=0?pc.toString(16).padStart(4,'0'):''}));
const code=h('code',{class:'cb-text'});
paintText(code,line,tokenizeViewLine(line,t.language),referencesOf(t,line),hits,n);
row.append(gutter,code);
return row;
}
function paintText(el,line,tokens,refs,hits,n){
if(line.length>4000){el.textContent=line.slice(0,4000)+' …';return;}
const kinds=new Array(line.length).fill(''),refAt=new Int16Array(line.length).fill(-1),hitAt=new Uint8Array(line.length);
for(const[s,e,k]of tokens)for(let i=s;i<e&&i<line.length;i++)kinds[i]=k;
refs.forEach((r,ri)=>{for(let i=r.start;i<r.end&&i<line.length;i++)if(refAt[i]<0||(refs[refAt[i]].end-refs[refAt[i]].start)>(r.end-r.start))refAt[i]=ri;});
for(const[s,e,current]of hits??[])for(let i=s;i<e&&i<line.length;i++)hitAt[i]=current?2:1;
let start=0;
for(let i=1;i<=line.length;i++){
if(i<line.length&&kinds[i]===kinds[start]&&refAt[i]===refAt[start]&&hitAt[i]===hitAt[start])continue;
const text=line.slice(start,i),cls=[kinds[start]&&`t-${kinds[start]}`,refAt[start]>=0&&'cb-ref',hitAt[start]&&(hitAt[start]===2?'cb-hit is-current':'cb-hit')].filter(Boolean).join(' ');
if(cls){const span=h('span',{class:cls,text});if(refAt[start]>=0){span.dataset.ref=String(refAt[start]);span.dataset.line=String(n);}el.append(span);}else el.append(text);
start=i;
}
if(!line.length)el.append(' ');
}
view.addEventListener('click',event=>{
const gutter=event.target.closest?.('.cb-gutter');
const lineEl=event.target.closest?.('.cb-line');if(!lineEl)return;
const n=Number(lineEl.dataset.line);
if(gutter){emitGutter(n,event);return;}
const ref=event.target.closest?.('.cb-ref');
if(ref&&!(win?.getSelection?.()?.toString?.())){const t=currentText(),r=referencesOf(t,t.lines[n])[Number(ref.dataset.ref)];if(r){goToDefinition(r);return;}}
select(n);
});
function referencesOf(t,line){
if(t.language==='smali')return smaliReferences(line);
if(t.language!=='java'||!t.typeRefs)return[];
const out=[],comment=line.indexOf('//'),code=comment<0?line:line.slice(0,comment);
for(const m of code.matchAll(/"(?:[^"\\]|\\.)*"|\b[A-Z][\w$]*\b/g)){const d=m[0][0]!=='"'?t.typeRefs[m[0]]:null;if(d)out.push({kind:'class',descriptor:d,start:m.index,end:m.index+m[0].length});}
return out;
}
function select(n){
S.selection={line:n};updateEditButton();scheduleView();
if(S.tab==='java'&&S.doc?.java?.methodOfLine?.[n]>=0){}
}
view.addEventListener('dblclick',event=>{
const n=Number(event.target.closest?.('.cb-line')?.dataset.line);if(!(n>=0))return;
if(S.tab==='java'){const j=S.doc?.java,index=j?.methodOfLine?.[n],m=index>=0?j.methods[index]:null;if(m){const pc=j.pcOfLine?.[n];setTab('smali').then(()=>revealMethod(m.name,m.signature,pc>=0?pc:null));}}
});
function emitGutter(n,event){
const t=currentText(),d=S.doc,pc=t?.pcOfLine?t.pcOfLine[n]:-1,method=methodAtLine(n);
const detail={line:n+1,pc:pc>=0?pc:null,descriptor:d?.descriptor??null,path:d?.path??null,method:method?{key:method.key,name:method.name,signature:method.signature}:null,tab:S.tab,shiftKey:!!event?.shiftKey,altKey:!!event?.altKey};
select(n);
for(const fn of S.gutterListeners){try{fn(detail);}catch(error){trace(`Code browser: a gutter listener failed: ${error?.message??error}`);}}
}
function methodAtLine(n){const d=S.doc;if(!d||d.kind!=='class'||(S.tab!=='smali'&&S.tab!=='java'))return null;const t=S.tab==='java'?d.java:d.smali;const i=t?.methodOfLine?.[n]??-1;return i>=0?t.methods[i]:null;}
async function goToDefinition(ref){
if(ref.kind==='class')return open(ref.descriptor).catch(()=>{});
let owner=ref.descriptor;
for(let depth=0;depth<12&&owner;depth++){
let info;try{info=await vm.codeService('class-info',{descriptor:owner});}catch{break;}
const found=ref.kind==='method'?info.methods.find(m=>m.name===ref.name&&m.signature===ref.signature):info.fields.find(f=>f.name===ref.name&&f.type===ref.type);
if(found)return open(owner,ref.kind==='method'?{method:{name:ref.name,signature:ref.signature}}:{field:ref.name});
owner=info.superclass;
}
setNote(`${dotted(ref.descriptor)}.${ref.name} is not in the DEX files of the app or the framework: the lab implements it in JavaScript, so it has no smali to show.`);
}
let noteTimer=null;
function setNote(text){meta.dataset.note=text;meta.textContent=text;clearTimeout(noteTimer);noteTimer=setTimeout(()=>{delete meta.dataset.note;renderHead();},6000);}
function renderHead(){
const d=S.doc;
backButton.disabled=S.history.length===0;
if(!d){title.textContent='Code';meta.textContent=S.attached?'Pick a class or a file on the left.':'';for(const t of tabs)t.hidden=true;editButton.hidden=true;revertButton.hidden=true;return;}
if(meta.dataset.note)return;
if(d.kind==='class'){
title.textContent=d.name;meta.textContent=`${d.file}${d.framework?' · framework':''}${d.smali?` · ${d.smali.methods.length} methods`:''}`;
for(const t of tabs){t.hidden=false;t.setAttribute('aria-selected',String(t.dataset.tab===S.tab));}
editButton.hidden=false;editButton.textContent='Edit method';
}else{
title.textContent=d.path;meta.textContent=`${sizeText(d.size)}${d.edited?' · edited':''}${d.refusal?` · read-only: ${d.refusal}`:''}`;
for(const t of tabs)t.hidden=true;editButton.hidden=!d.editable;editButton.textContent='Edit file';
}
updateEditButton();
}
function updateEditButton(){
const d=S.doc;if(!d)return;
if(d.kind==='file'){editButton.disabled=!d.editable;revertButton.hidden=!S.fileEdits.has(d.path)&&!d.edited;return;}
const m=methodForEdit();
editButton.disabled=!m||d.framework||!m.hasCode;
editButton.title=d.framework?'Framework methods take a fixed return or observed calls (plugins), not a new body':!m?'Click a line of a method first':!m.hasCode?`${m.name} has no code (native or abstract)`:`Edit ${m.name}${m.signature}`;
revertButton.hidden=!(m&&S.modified.has(m.key));
}
function methodForEdit(){
const d=S.doc;if(!d||d.kind!=='class'||!d.smali)return null;
let n=S.selection.line;if(n<0)n=Math.floor((view.scrollTop||0)/LINE_H)+2;
if(S.tab==='java'){const i=d.java?.methodOfLine?.[n]??-1;const jm=i>=0?d.java.methods[i]:null;return jm?d.smali.methods.find(m=>m.name===jm.name&&m.signature===jm.signature)??null:null;}
if(S.tab!=='smali')return null;
const i=d.smali.methodOfLine?.[n]??-1;return i>=0?d.smali.methods[i]:null;
}
for(const t of tabs)t.addEventListener('click',()=>{if(t.dataset.tab!=='info'){S.preferred=t.dataset.tab;try{storage?.setItem?.(VIEW_KEY,t.dataset.tab);}catch{}}setTab(t.dataset.tab).catch(error=>{if(error?.code!=='left')setNote(error.message);});});
async function setTab(tab,{keep=false}={}){
S.tab=tab;S.fellBack=false;const d=S.doc;renderHead();closeFind(true);
if(!d||d.kind!=='class')return;
if(tab==='info'){renderInfo();showStage('info');return;}
if(tab==='java'&&!d.java){
showStage('view');d.javaWait={lines:['// Decompiling…'],language:'java'};scheduleView();
try{await loadJava(d);}
catch(error){if(S.doc===d&&S.tab==='java'&&error?.code!=='left'){d.javaWait={lines:[`// The Java view is not available: ${error?.message??error}`,'// The Smali tab has the code.'],language:'java'};scheduleView();}throw error;}
if(S.doc!==d||S.tab!==tab)return;
}
showStage('view');if(!keep){view.scrollTop=0;S.selection={line:-1};}scheduleView();updateEditButton();renderHead();
}
function loadJava(d,{force=false}={}){
if(d.java)return Promise.resolve(d.java);
if(d.javaLoading)return d.javaLoading;
S.javaUsed=true;
d.javaLoading=(async()=>{
for(;;){
const out=await vm.codeService('decompile',{descriptor:d.descriptor});
if(S.doc!==d)throw Object.assign(new Error('the class is no longer open'),{code:'left'});
if(out.done){
const pcOfLine=new Int32Array(out.lineCount).fill(-1);out.pcsOfLine.forEach((map,i)=>{if(map)pcOfLine[i]=map[1];});
const modifiedLines=new Set();out.methods.forEach(m=>{if(m.modified||S.modified.has(m.key))for(let n=m.startLine;n<=m.endLine;n++)modifiedLines.add(n);});
d.java={lines:out.text.split('\n'),language:'java',pcOfLine,pcsOfLine:out.pcsOfLine,lineOfPc:out.lineOfPc,methodOfLine:out.methodOfLine,methods:out.methods,typeRefs:out.typeRefs??null,stats:out.stats,modifiedLines};
d.javaWait=null;
return d.java;
}
if(!force&&(S.tab!=='java'||!root.open))throw Object.assign(new Error('the Java tab was left'),{code:'left'});
d.javaWait={lines:[`// Decompiling… ${out.progress?.done??0} of ${out.progress?.total??'?'} methods`],language:'java'};scheduleView();
await new Promise(resolve=>setTimeout(resolve,0));
}
})().finally(()=>{d.javaLoading=null;});
return d.javaLoading;
}
function renderInfo(){
const d=S.doc,i=d.info;if(!i){info.replaceChildren(h('p',{text:'Loading…'}));return;}
const link=(descriptor)=>h('button',{type:'button',class:'cb-link',text:dotted(descriptor),onclick:()=>open(descriptor).catch(()=>{})});
const rows=(pairs)=>h('dl',{class:'cb-dl'},...pairs.flatMap(([k,v])=>[h('dt',{text:k}),h('dd',{},v)]));
const methodRows=i.methods.map(m=>h('tr',{class:m.modified?'is-modified':''},h('td',{},h('button',{type:'button',class:'cb-link',text:`${m.name}${m.signature}`,onclick:()=>{setTab('smali');revealMethod(m.name,m.signature);}})),
h('td',{text:m.flags}),h('td',{text:m.hasCode?`${m.units} units, ${m.registers} regs${m.tries?`, ${m.tries} tries`:''}`:m.native?'native':'abstract'}),h('td',{text:m.modified?`modified (${m.modified})`:''})));
info.replaceChildren(
rows([['Class',`${i.flags} ${i.name}`],['Superclass',i.superclass?link(i.superclass):'—'],['Interfaces',i.interfaces.length?h('span',{},...i.interfaces.flatMap((x,k)=>[k?', ':'',link(x)])):'—'],
['Source file',i.source??'—'],['DEX file',`${i.file}${i.framework?' (framework)':i.dynamic?' (loaded at run time)':''}`],['Annotations',i.annotations.length?i.annotations.join('\n'):'—']]),
h('h4',{text:`Fields (${i.fields.length})`}),
h('table',{class:'cb-table'},h('tbody',{},...i.fields.map(f=>h('tr',{},h('td',{text:`${f.name}:${f.type}`}),h('td',{text:f.flags}),h('td',{text:f.value??''}))))),
h('h4',{text:`Methods (${i.methods.length})`}),
h('table',{class:'cb-table'},h('tbody',{},...methodRows)));
}
function revealMethod(name,signature,pc=null){
const d=S.doc;if(!d?.smali)return false;
if(S.tab==='java'&&d.java){
const m=d.java.methods.find(x=>x.name===name&&(!signature||x.signature===signature));if(!m)return false;
const line=pc!==null&&pc!==undefined?javaLineOfPc(d.java,m.key,pc):null;
reveal(line??m.startLine);return true;
}
const m=d.smali.methods.find(x=>x.name===name&&(!signature||x.signature===signature));if(!m)return false;
let line=m.startLine;
if(pc!==null&&pc!==undefined){const hit=m.pcToLine.find(([p])=>p===pc);if(hit)line=hit[1];}
reveal(line);return true;
}
function javaLineOfPc(j,key,pc){
const map=j.lineOfPc?.[key];if(!map)return null;
if(map[pc]!==undefined)return map[pc];
let best=-1;for(const p of Object.keys(map)){const n=Number(p);if(n<=pc&&n>best)best=n;}
return best>=0?map[best]:null;
}
function reveal(n){
const t=currentText();if(!t)return;
n=Math.max(0,Math.min(t.lines.length-1,n));
viewSpacer.style.height=`${t.lines.length*LINE_H+8}px`;
const height=view.clientHeight||400,top=n*LINE_H;
if(top<view.scrollTop||top>view.scrollTop+height-LINE_H*2)view.scrollTop=Math.max(0,top-Math.round(height/3));
S.selection={line:n};updateEditButton();scheduleView();
}
async function open(target,{method=null,pc=null,field=null,line=null,tab=null,push=true}={}){
if(!S.attached)throw Object.assign(new Error('No APK is running.'),{code:'no-apk'});
const text=String(target??'').trim();if(!text)throw new Error('open: name a class or a file');
const isClass=text.startsWith('L')&&text.endsWith(';')||(!text.includes('/')&&/^[\w$]+(?:\.[\w$]+)+$/.test(text)&&!/\.(xml|txt|json|png|jpg|webp|dex|arsc|so|properties|html|js|css)$/i.test(text));
const descriptor=isClass?(text.startsWith('L')?text:`L${text.replaceAll('.','/')};`):null;
if(push&&S.doc)S.history.push({target:S.doc.kind==='class'?S.doc.descriptor:S.doc.path,line:S.selection.line,tab:S.tab});
if(S.history.length>100)S.history.shift();
root.open=true;closeEditor(true);
if(descriptor){
const known=S.doc?.kind==='class'&&S.doc.descriptor===descriptor?S.doc:null;
if(!known){
title.textContent=dotted(descriptor);meta.textContent='Reading…';
const out=await vm.codeService('disassemble',{descriptor});
S.doc={kind:'class',descriptor:out.descriptor,name:out.name,file:out.file,framework:out.framework,smali:{lines:out.text.split('\n'),language:'smali',pcOfLine:out.pcOfLine,methodOfLine:out.methodOfLine,methods:out.methods},java:null,info:null};
markModifiedLines();
vm.codeService('class-info',{descriptor:out.descriptor}).then(i=>{if(S.doc?.descriptor===out.descriptor){S.doc.info=i;if(S.tab==='info')renderInfo();}}).catch(()=>{});
S.markers.clear();
}
const wantTab=tab??(S.tab==='info'||S.fellBack?S.preferred:S.tab);
S.tab=wantTab==='java'||wantTab==='info'?wantTab:'smali';
if(S.tab!=='smali'){try{await setTab(S.tab,{keep:true});}catch(error){if(error?.code==='left')return S.doc;S.tab='smali';S.fellBack=true;showStage('view');renderHead();setNote(`Java view: ${error?.message??error}`);}}
else{showStage('view');renderHead();}
view.scrollTop=0;S.selection={line:-1};
if(method&&S.tab!=='info')revealMethod(method.name??String(method),method.signature??null,pc);
else if(field&&S.tab==='smali'){const n=S.doc.smali.lines.findIndex(l=>l.startsWith('.field ')&&l.includes(` ${field}:`));if(n>=0)reveal(n);}
else if(field&&S.tab==='java'){const n=S.doc.java?.lines.findIndex(l=>/^ {4}\S/.test(l)&&new RegExp(`\\b${field.replace(/[$]/g,'\\$')}( =|;)`).test(l))??-1;if(n>=0)reveal(n);}
else if(line!==null)reveal(line);
scheduleView();renderHead();notifyOpen();
return S.doc;
}
title.textContent=text;meta.textContent='Reading…';
const file=await vm.codeService('read-file',{path:text});
S.doc={kind:'file',path:file.path,size:file.size,edited:file.edited,editable:file.editable,refusal:file.refusal,fileKind:file.kind,
file:{lines:(file.text??'').split('\n'),language:file.kind==='xml'?'xml':file.kind==='hex'?'hex':file.path.endsWith('.xml')||file.path.endsWith('.html')?'xml':'text'}};
S.markers.clear();S.selection={line:-1};
if(file.kind==='image'){
const url=URL.createObjectURL(new Blob([file.bytes],{type:file.mime}));
image.replaceChildren(h('img',{src:url,alt:file.path,onload:()=>URL.revokeObjectURL(url)}),h('p',{class:'cb-image-meta',text:`${file.mime}, ${sizeText(file.size)}`}));
showStage('image');
}else{showStage('view');view.scrollTop=0;if(line!==null)reveal(line);scheduleView();}
renderHead();notifyOpen();
return S.doc;
}
function notifyOpen(){const sel=selection();for(const fn of S.openListeners){try{fn(sel);}catch{}}}
backButton.addEventListener('click',()=>back());
async function back(){const last=S.history.pop();if(!last)return;await open(last.target,{line:last.line>=0?last.line:null,tab:last.tab,push:false}).catch(error=>setNote(error.message));}
root.addEventListener('keydown',event=>{
if((event.ctrlKey||event.metaKey)&&event.key==='f'&&!editPane.contains(event.target)){event.preventDefault();openFind();}
else if(event.altKey&&event.key==='ArrowLeft'){event.preventDefault();back();}
else if(event.key==='Escape'&&!findBar.hidden&&findBar.contains(event.target)){event.preventDefault();closeFind();}
});
function markModifiedLines(){
const d=S.doc;if(!d||d.kind!=='class')return;
const lines=new Set();
for(const m of d.smali.methods)if(S.modified.has(m.key)||m.modified)for(let n=m.startLine;n<=m.endLine;n++)lines.add(n);
d.smali.modifiedLines=lines;
}
findButton.addEventListener('click',()=>openFind());
function openFind(){findBar.hidden=false;findInput.focus();findInput.select();}
function closeFind(keepOpen=false){if(!keepOpen)findBar.hidden=true;S.find={query:'',hits:[],at:-1,hitsByLine:null};findCount.textContent='';if(!keepOpen)findInput.value='';else if(findInput.value)runFind(findInput.value);scheduleView();}
let findTimer=null;
findInput.addEventListener('input',()=>{clearTimeout(findTimer);findTimer=setTimeout(()=>runFind(findInput.value),120);});
findInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();findStep(event.shiftKey?-1:1);}});
function runFind(text){
const t=currentText();S.find={query:text,hits:[],at:-1,hitsByLine:new Map()};
if(!t||!text){findCount.textContent='';scheduleView();return;}
const needle=text.toLowerCase();
for(let n=0;n<t.lines.length&&S.find.hits.length<10000;n++){
const hay=t.lines[n].toLowerCase();let at=hay.indexOf(needle);
while(at>=0){S.find.hits.push([n,at,at+needle.length]);at=hay.indexOf(needle,at+needle.length);}
}
findStep(1,true);
}
function findStep(delta,fromStart=false){
const f=S.find;if(!f.hits.length){findCount.textContent=f.query?'No matches':'';f.hitsByLine=new Map();scheduleView();return;}
if(fromStart){const from=Math.max(0,Math.floor((view.scrollTop||0)/LINE_H));f.at=f.hits.findIndex(([n])=>n>=from);if(f.at<0)f.at=0;}
else f.at=(f.at+delta+f.hits.length)%f.hits.length;
f.hitsByLine=new Map();
for(let i=0;i<f.hits.length;i++){const[n,s,e]=f.hits[i];let list=f.hitsByLine.get(n);if(!list)f.hitsByLine.set(n,list=[]);list.push([s,e,i===f.at]);}
findCount.textContent=`${f.at+1} of ${f.hits.length}${f.hits.length>=10000?'+':''}`;
reveal(f.hits[f.at][0]);
}
editButton.addEventListener('click',()=>{startEdit().catch(error=>setNote(error.message));});
revertButton.addEventListener('click',()=>{revertCurrent().catch(error=>setNote(error.message));});
cancelButton.addEventListener('click',()=>closeEditor());
applyButton.addEventListener('click',()=>{applyEdit().catch(error=>showErrors([{line:0,column:1,message:error.message}]));});
diffButton.addEventListener('click',()=>{const on=diffButton.getAttribute('aria-pressed')!=='true';diffButton.setAttribute('aria-pressed',String(on));renderDiff();});
async function startEdit(target=null){
const d=S.doc;if(!d)return;
if(d.kind==='file'){
if(!d.editable)throw new Error(`${d.path} cannot be edited: ${d.refusal}`);
const original=S.fileEdits.has(d.path)||d.edited?(await vm.codeService('read-file',{path:d.path,original:true})).text:d.file.lines.join('\n');
S.edit={kind:'file',path:d.path,original,start:d.file.lines.join('\n')};
editTitle.textContent=d.path;
editNote.textContent='The app reads the edited file the next time it opens it (AssetManager, Resources.openRawResource, ClassLoader.getResource). Data it already read stays as it was: reload the Activity or reopen the APK to see it everywhere. The change is listed as "App modified" and is applied again when the APK is reopened.';
editor.setLanguage('text');
}else{
const m=target??methodForEdit();if(!m)throw new Error('Click a line of the method to edit first.');
if(d.framework)throw new Error('Framework methods cannot take a new body here (a fixed return or observed calls are made by plugins).');
const out=await vm.codeService('disassemble',{descriptor:d.descriptor,method:{name:m.name,signature:m.signature}});
const mod=S.modified.get(m.key);
S.edit={kind:'method',key:m.key,name:m.name,signature:m.signature,original:out.method.text,start:mod?.text??out.method.text};
editTitle.textContent=`${d.name}.${m.name}${m.signature}`;
editNote.textContent='Apply replaces the body of this method in the running app from its next call (a smali body, as a plugin\'s lab.hook makes it): it is checked first, listed as "App modified", counted, recorded in the trace and removable with Revert. Debug lines (.line, .local) are not kept.';
editor.setLanguage('smali');
}
editor.setValue(S.edit.start);diffButton.setAttribute('aria-pressed','false');diffPane.hidden=true;showErrors([]);
showStage('edit');editor.refresh();editor.focus();scheduleCheck();
}
function closeEditor(silent=false){
if(!S.edit){if(!silent&&S.doc)showStage(S.doc.fileKind==='image'?'image':S.tab==='info'?'info':'view');return;}
S.edit=null;clearTimeout(S.checkTimer);
if(!silent){showStage(S.doc?.fileKind==='image'?'image':S.tab==='info'?'info':'view');scheduleView();}
}
function scheduleCheck(){
clearTimeout(S.checkTimer);if(S.edit?.kind!=='method'){renderDiff();return;}
S.checkTimer=setTimeout(async()=>{
const edit=S.edit,version=editor.version,text=editor.value;if(!edit||edit.kind!=='method')return;
try{
const out=await vm.codeService('check-smali',{method:edit.key,smali:text});
if(S.edit!==edit)return;
const first=out.ok?null:out.errors[0];
editor.setError(first?{line:first.line,col:first.column,message:first.message}:null,version);
showErrors(out.ok?[]:out.errors,out.ok?`Checked: ${out.instructions} instructions, ${out.units} code units, ${out.registers} registers.`:null);
}catch(error){showErrors([{line:0,column:1,message:error.message}]);}
},CHECK_MS);
renderDiff();
}
function showErrors(errors,okText=null){
editErrors.hidden=!errors.length&&!okText;
editErrors.replaceChildren(...(errors.length?errors.slice(0,50).map(e=>h('li',{},h('button',{type:'button',class:'cb-link cb-error',text:`${e.line?`${e.line}:${e.column}`:'—'}  ${e.message}`,onclick:()=>{if(e.line)editor.reveal(e.line,e.column);}})))
:okText?[h('li',{class:'cb-ok',text:okText})]:[]));
}
function renderDiff(){
const on=diffButton.getAttribute('aria-pressed')==='true'&&S.edit;diffPane.hidden=!on;if(!on)return;
const diff=lineDiff(S.edit.original,editor.value,{limit:1500});
const rows=diff.map(d=>h('div',{class:`cb-diff-line cb-diff-${d.op==='+'?'add':d.op==='-'?'del':'same'}`},h('span',{class:'cb-diff-ln',text:d.a??''}),h('span',{class:'cb-diff-ln',text:d.b??''}),h('span',{class:'cb-diff-op',text:d.op}),h('code',{text:d.text||' '})));
diffPane.replaceChildren(h('p',{class:'cb-diff-head',text:diff.changes?`${diff.changes} changed line${diff.changes===1?'':'s'} (original ← → modified)${diff.truncated?'; too long to align, shown as removed then added':''}`:'No change from the original.'}),...rows);
}
async function applyEdit(){
const edit=S.edit;if(!edit)return;
const text=editor.value;
if(edit.kind==='file'){
const out=await vm.codeService('edit-file',{path:edit.path,text,by:CODE_BROWSER.name});
S.fileEdits.set(edit.path,text);fileEditsOf(S.packageName).set(edit.path,text);
hooks?.setFiles?.(out.edits);trace(`Code browser: app modified, ${edit.path} edited (${out.edit?.bytes??text.length} bytes): the app reads it from its next read`);
markFileEdited(edit.path,true);
closeEditor();await open(edit.path,{push:false});return;
}
applyButton.disabled=true;
try{
const previous=S.modified.get(edit.key);
let hook;
try{hook=await hooks.add(CODE_BROWSER,{method:edit.key,kind:'smali',smali:text,persist:true});}
catch(error){
const errors=Array.isArray(error.errors)&&error.errors.length?error.errors.map(e=>({line:e.line??0,column:e.column??columnOf(text,e),message:e.message})):[{line:0,column:1,message:error.message}];
const first=errors[0];if(first.line)editor.setError({line:first.line,col:first.column,message:first.message});
showErrors(errors);return;
}
if(previous&&previous.hookId!==hook.id)hooks.forget?.(previous.hookId);
S.modified.set(edit.key,{text,original:edit.original,hookId:hook.id,packageName:S.packageName});
const d=S.doc;if(d?.kind==='class'){const m=d.smali.methods.find(x=>x.key===edit.key);if(m)m.modified='smali';markModifiedLines();}
closeEditor();renderHead();rebuildTree().catch(()=>{});
}finally{applyButton.disabled=false;}
}
const columnOf=(text,e)=>{const line=String(text).split('\n')[(e.line??1)-1]??'';const first=line.search(/\S/);return first<0?1:first+1;};
async function revertCurrent(){
const d=S.doc;if(!d)return;
if(d.kind==='file'){await revertFile(d.path);await open(d.path,{push:false});return;}
const m=methodForEdit();if(!m)return;
await revertMethod(m.key);
}
async function revertMethod(key){
const mod=S.modified.get(key);
if(mod)await hooks.remove(mod.hookId);
S.modified.delete(key);
trace(`Code browser: the original body of ${key} restored`);
const d=S.doc;if(d?.kind==='class'){const m=d.smali.methods.find(x=>x.key===key);if(m)m.modified=null;markModifiedLines();}
renderHead();scheduleView();rebuildTree().catch(()=>{});
}
async function revertFile(path){
const out=await vm.codeService('revert-file',{path});
S.fileEdits.delete(path);fileEditsOf(S.packageName).delete(path);hooks?.setFiles?.(out.edits);markFileEdited(path,false);
trace(`Code browser: ${path} restored to the APK's bytes`);
if(S.doc?.kind==='file'&&S.doc.path===path)S.doc.edited=false;
renderHead();return out;
}
function markFileEdited(path,on){const f=S.files?.find(x=>x.path===path);if(f)f.edited=on;scheduleList();}
const editsByPackage=new Map();
const fileEditsOf=pkg=>{let m=editsByPackage.get(pkg??'');if(!m)editsByPackage.set(pkg??'',m=new Map());return m;};
function setCount(text){if(countNode)countNode.textContent=text;}
async function attach(inventory){
S.attached=true;S.packageName=inventory?.packageName??getPackage()??null;
S.treeLoaded.clear();S.tree=[];S.files=null;S.doc=null;S.history=[];S.search=null;S.fileEdits=new Map();usagePanel?.reset();
for(const[key,mod]of S.modified)if(mod.packageName!==S.packageName)S.modified.delete(key);
const reapplied=[];
for(const[path,text]of fileEditsOf(S.packageName)){
try{const out=await vm.codeService('edit-file',{path,text,by:CODE_BROWSER.name});hooks?.setFiles?.(out.edits);S.fileEdits.set(path,text);reapplied.push(path);}
catch(error){trace(`Code browser: the edit of ${path} was not applied again: ${error?.message??error}`);fileEditsOf(S.packageName).delete(path);}
}
if(reapplied.length)trace(`Code browser: ${reapplied.length} edited file${reapplied.length===1?'':'s'} applied again before the app started (${reapplied.join(', ')})`);
const classes=inventory?.classCount??inventory?.classes??null;
setCount(typeof classes==='number'?`${classes} classes`:'ready');
showStage('empty');empty.firstChild.textContent='Search the app, or open a package on the left.';empty.lastChild.textContent='Smali is exact (baksmali syntax); Java is decompiled from it (readable, not the original source). The debugger works on both.';
renderHead();
if(root.open)await init();
}
async function init(){if(!S.attached)return;S.inited=true;try{await rebuildTree();if(S.side==='files')await loadFiles();}catch(error){setSideStatus(error.message);}}
root.addEventListener('toggle',()=>{
if(!root.open){
if(S.javaUsed&&!debugging()){
S.javaUsed=false;if(S.doc?.kind==='class'){S.doc.java=null;S.doc.javaWait=null;}
if(S.attached)vm.codeService('decompile-drop').catch(()=>{});
}
return;
}
if(S.attached&&!S.tree.length)init();
if(S.doc?.kind==='class'&&S.tab==='java'&&!S.doc.java&&!S.edit)setTab('java',{keep:true}).catch(()=>{});
if(S.stale){S.stale=false;if(S.doc?.kind==='file'&&!S.edit)open(S.doc.path,{push:false}).catch(()=>{});}
scheduleList();scheduleView();editor.refresh();
});
function vmEnded(){
S.attached=false;S.doc=null;S.tree=[];S.files=null;S.search=null;S.treeLoaded.clear();closeEditor(true);usagePanel?.reset();
setCount('no app');showStage('empty');empty.firstChild.textContent='Open an APK to read its code.';renderHead();scheduleList();
}
showStage('empty');renderHead();setCount('no app');
function selection(){
const d=S.doc;if(!d)return null;
const t=currentText(),n=S.selection.line,m=methodAtLine(n>=0?n:0);
return{kind:d.kind,descriptor:d.descriptor??null,path:d.path??null,tab:d.kind==='class'?S.tab:'file',line:n>=0?n+1:null,pc:n>=0&&t?.pcOfLine?(t.pcOfLine[n]>=0?t.pcOfLine[n]:null):null,
method:n>=0&&m?{key:m.key,name:m.name,signature:m.signature}:null,text:n>=0&&t?t.lines[n]:null,selectedText:win?.getSelection?.()?.toString?.()||''};
}
return{
open,back,reveal,revealMethod,attach,vmEnded,startEdit,revertMethod,revertFile,setTab,selection,
setMarkers(markers){S.markers=new Map((markers??[]).filter(m=>Number.isInteger(m?.line)&&m.line>=1).map(m=>[m.line-1,String(m.kind??'mark').replace(/[^\w-]/g,'').slice(0,32)||'mark']));scheduleView();},
onGutterClick(fn){S.gutterListeners.add(fn);return()=>S.gutterListeners.delete(fn);},
onOpen(fn){S.openListeners.add(fn);return()=>S.openListeners.delete(fn);},
document(){
const d=S.doc;if(!d)return null;const t=currentText();
const java=d.kind==='class'&&S.tab==='java'&&d.java?d.java:null;
const methods=java?java.methods.map(m=>({key:m.key,name:m.name,signature:m.signature,startLine:m.startLine+1,endLine:m.endLine+1,hasCode:m.hasCode,modified:S.modified.has(m.key)||!!m.modified,
pcToLine:Object.entries(java.lineOfPc[m.key]??{}).map(([pc,line])=>[Number(pc),line+1]).sort((a,b)=>a[0]-b[0])}))
:d.kind==='class'&&d.smali&&S.tab!=='java'?d.smali.methods.map(m=>({key:m.key,name:m.name,signature:m.signature,startLine:m.startLine+1,endLine:m.endLine+1,hasCode:m.hasCode,modified:S.modified.has(m.key)||!!m.modified,pcToLine:m.pcToLine.map(([pc,line])=>[pc,line+1])})):[];
return{kind:d.kind,descriptor:d.descriptor??null,path:d.path??null,tab:d.kind==='class'?S.tab:'file',lineCount:t?.lines.length??0,methods};
},
locationAt(line){
const d=S.doc;if(!d||d.kind!=='class')return null;
if(S.tab==='java'){const map=d.java?.pcsOfLine?.[line-1];return map?{key:map[0],pc:map[1],line}:null;}
if(S.tab!=='smali')return null;
for(const m of d.smali.methods){if(line<m.startLine+1||line>m.endLine+1||!m.hasCode)continue;const hit=m.pcToLine.find(([,l])=>l+1>=line);return hit?{key:m.key,pc:hit[0],line:hit[1]+1}:null;}
return null;
},
javaStatement(key,pc){
const d=S.doc,j=d?.kind==='class'&&S.tab==='java'?d.java:null;if(!j||!key?.startsWith(`${d.descriptor}->`))return null;
const line=javaLineOfPc(j,key,Number(pc));if(line===null)return null;
const stops=[...new Set(Object.values(j.lineOfPc[key]??{}))].map(l=>j.pcsOfLine[l]?.[1]).filter(p=>p!==undefined);
return{line:line+1,pcs:j.pcsOfLine[line].slice(2),stops};
},
prepareJava(){if(S.tab==='java'&&S.attached)return vm.codeService('decompile-load').catch(()=>null);return Promise.resolve(null);},
lineForPc(key,pc){
const d=S.doc;if(!d||d.kind!=='class')return null;
if(S.tab==='java'){const n=d.java?javaLineOfPc(d.java,key,Number(pc)):null;return n===null?null:n+1;}
const m=d.smali?.methods.find(x=>x.key===key);if(!m)return null;
let best=null;for(const[p,l]of m.pcToLine){if(p===Number(pc))return l+1;if(p<Number(pc))best=l+1;}
return best;
},
lineText(line){const t=currentText();return t?.lines[line-1]??null;},
noteFileEdit(path,edited){markFileEdited(path,!!edited);if(S.doc?.kind==='file'&&S.doc.path===path&&!S.edit){if(root.open)open(path,{push:false}).catch(()=>{});else S.stale=true;}},
get state(){return S;},
get root(){return root;},
};
}

}, new URL("./code-browser.js?v=c3cc2e934d2f", __base).href],
"code-browser-api.js": [(__e, __r, __m) => {
__def(__e, { createCodeBrowserApi: () => createCodeBrowserApi });

const MARKER_KIND=/^[\w-]{1,32}$/;
function createCodeBrowserApi(browser){
const api={
async open(target,{method=null,pc=null,line=null,tab=null}={}){
let spec=method;
if(typeof method==='string'){
const body=method.includes('->')?method.slice(method.indexOf('->')+2):method,open=body.indexOf('(');
spec=open<0?{name:body,signature:null}:{name:body.slice(0,open),signature:body.slice(open)};
if(method.includes('->')&&!target)target=method.slice(0,method.indexOf('->'));
}
await browser.open(target,{method:spec,pc:pc===null||pc===undefined?null:Number(pc),line:line===null||line===undefined?null:Number(line)-1,tab});
return browser.selection();
},
reveal(line){browser.reveal(Number(line)-1);return browser.selection();},
onGutterClick(fn){if(typeof fn!=='function')throw new TypeError('onGutterClick needs a function');return browser.onGutterClick(fn);},
onOpen(fn){if(typeof fn!=='function')throw new TypeError('onOpen needs a function');return browser.onOpen(fn);},
setMarkers(markers){
if(!Array.isArray(markers))throw new TypeError('setMarkers needs an array of { line, kind }');
for(const m of markers)if(!Number.isInteger(m?.line)||m.line<1||(m.kind!==undefined&&!MARKER_KIND.test(String(m.kind))))throw new TypeError(`Invalid marker ${JSON.stringify(m)}: { line: integer >= 1, kind: letters, digits, - or _ }`);
browser.setMarkers(markers);
},
currentSelection(){return browser.selection();},
document(){return browser.document();},
lineForPc(key,pc){return browser.lineForPc(key,pc);},
pcForLine(line){
const doc=browser.document();if(!doc)return null;
if(doc.tab==='java'){const at=browser.locationAt(Number(line));return at?{key:at.key,pc:at.pc}:null;}
for(const m of doc.methods??[]){if(line<m.startLine||line>m.endLine)continue;const hit=m.pcToLine.find(([,l])=>l===Number(line));return hit?{key:m.key,pc:hit[0]}:null;}
return null;
},
locationAt(line){return browser.locationAt(Number(line));},
javaStatement(key,pc){return browser.javaStatement(key,pc);},
prepareJava(){return browser.prepareJava();},
lineText(line){return browser.lineText(Number(line));},
};
return Object.freeze(api);
}

}, new URL("./code-browser-api.js?v=c3cc2e934d2f", __base).href],
"debugger-ui.js": [(__e, __r, __m) => {
__def(__e, { valueText: () => valueText, createDebuggerUi: () => createDebuggerUi });

const { pausedInfo, pauseReasonText } = __r("code-tool-loader.js");
const shortClass=name=>{const text=String(name??'');return text.slice(text.lastIndexOf('.')+1);};
const dottedOf=descriptor=>{const d=String(descriptor??'');return d.startsWith('L')&&d.endsWith(';')?d.slice(1,-1).replaceAll('/','.'):d;};
const descriptorOf=name=>{const text=String(name??'');return text.startsWith('L')&&text.endsWith(';')?text:`L${text.replaceAll('.','/')};`;};
const ownerOfKey=key=>{const at=String(key??'').indexOf('->');return at>0?String(key).slice(0,at):null;};
const WATCH_KEY='apkweb.debugger.watch.v1';
const PRIMITIVES=new Set(['int','long','short','byte','char','boolean','float','double']);
function valueText(value,type=null){
if(value===null||value===undefined)return{text:'null',kind:'null',handle:null};
if(typeof value==='string')return type&&PRIMITIVES.has(type)?{text:value,kind:'number',handle:null}:type==='char'?{text:`'${value}'`,kind:'string',handle:null}:{text:JSON.stringify(value.length>200?value.slice(0,200)+'…':value),kind:'string',handle:null};
if(typeof value==='number'||typeof value==='bigint')return{text:String(value),kind:'number',handle:null};
if(typeof value==='boolean')return{text:String(value),kind:'boolean',handle:null};
if(typeof value==='object'){
if(value.$kind==='list'||value.$kind==='set')return{text:`${shortClass(value.$type??value.$kind)} size ${value.size??'?'}`,kind:'object',handle:value.$handle??null};
if(value.$kind==='map')return{text:`${shortClass(value.$type??'Map')} size ${value.size??'?'}`,kind:'object',handle:value.$handle??null};
if(value.$kind==='array'||Array.isArray(value.items))return{text:`${value.$type??'array'}[${value.length??value.size??'?'}]`,kind:'object',handle:value.$handle??null};
if(value.$type)return{text:`${shortClass(value.$type)} ${value.$handle?`(${value.$handle.split('.')[0]})`:''}`.trim(),kind:'object',handle:value.$handle??null};
try{return{text:JSON.stringify(value).slice(0,200),kind:'object',handle:null};}catch{return{text:String(value),kind:'object',handle:null};}
}
return{text:String(value),kind:'other',handle:null};
}
function createDebuggerUi({root,api,controller,page=null,trace=()=>{},storage=(()=>{try{return globalThis.localStorage??null;}catch{return null;}})(),win=globalThis.window,doc=globalThis.document,getPackage=()=>null}){
const h=(tag,props={},...children)=>{
const el=doc.createElement(tag);
for(const[k,v]of Object.entries(props)){if(v===undefined||v===null||v===false)continue;if(k==='class')el.className=v;else if(k==='text')el.textContent=v;else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else el.setAttribute(k,v===true?'':String(v));}
for(const child of children.flat())if(child!==null&&child!==undefined&&child!==false)el.append(child);
return el;
};
const U={frames:null,frame:0,locals:null,threads:[],expanded:new Map(),watch:loadWatch(),watchValues:new Map(),seq:0,popover:null,note:'',busy:false,lastPausedSeq:null,openKey:null,dirty:false};
function loadWatch(){try{const list=JSON.parse(storage?.getItem?.(WATCH_KEY)??'[]');return Array.isArray(list)?list.filter(item=>typeof item==='string').slice(0,30):[];}catch{return[];}}
function saveWatch(){try{storage?.setItem?.(WATCH_KEY,JSON.stringify(U.watch));}catch{}}
const button=(cls,label,title,onclick)=>h('button',{type:'button',class:`dbg-tool ${cls}`,title,'aria-label':title,onclick},h('span',{class:'dbg-glyph','aria-hidden':'true',text:label}));
const tools={
attach:button('dbg-attach','Attach','Attach the debugger (setting a breakpoint attaches it too)',()=>act(()=>controller.attach())),
pause:button('dbg-pause','❚❚','Pause every thread between two VM events',()=>act(()=>controller.command('pause'))),
resume:button('dbg-resume','▶','Resume (F8)',()=>act(resume)),
over:button('dbg-over','↷','Step over (F10)',()=>act(()=>step('over'))),
into:button('dbg-into','↓','Step into (F11)',()=>act(()=>step('into'))),
out:button('dbg-out','↑','Step out (Shift+F11)',()=>act(()=>step('out'))),
runTo:button('dbg-run-to','⇥','Run to the selected line',()=>act(runToCursor)),
detach:button('dbg-detach','Detach','Detach: every breakpoint leaves the VM and the threads go on (your breakpoints stay saved)',()=>act(()=>controller.detach())),
};
tools.attach.querySelector('.dbg-glyph').className='dbg-word';tools.detach.querySelector('.dbg-glyph').className='dbg-word';
const toolbar=h('div',{class:'dbg-toolbar',role:'toolbar','aria-label':'Debugger'},tools.attach,tools.pause,tools.resume,h('span',{class:'dbg-sep','aria-hidden':'true'}),tools.over,tools.into,tools.out,tools.runTo,h('span',{class:'dbg-spacer'}),tools.detach);
const status=h('p',{class:'dbg-status',role:'status','aria-live':'polite'});
const snapshotNote=h('p',{class:'dbg-snapshot',hidden:true});
const section=(cls,title,...body)=>{const s=h('details',{class:`dbg-section ${cls}`,open:true},h('summary',{},h('span',{class:'dbg-section-title',text:title}),h('span',{class:'dbg-section-count'})),...body);return s;};
const exceptionBody=h('div',{class:'dbg-exception-body'});
const exceptionSection=section('dbg-exception','Exception',exceptionBody);exceptionSection.hidden=true;
const stackList=h('ol',{class:'dbg-list dbg-stack','aria-label':'Call stack'});
const varsList=h('ul',{class:'dbg-list dbg-vars',role:'tree','aria-label':'Variables'});
const watchInput=h('input',{class:'dbg-input dbg-watch-input',type:'text',placeholder:'Add an expression, e.g. sum + i * 10','aria-label':'Watch expression',spellcheck:'false',autocomplete:'off'});
const watchList=h('ul',{class:'dbg-list dbg-watch','aria-label':'Watch'});
const threadsList=h('ul',{class:'dbg-list dbg-threads','aria-label':'Threads'});
const bpList=h('ul',{class:'dbg-list dbg-breakpoints','aria-label':'Breakpoints'});
const excClass=h('input',{class:'dbg-input dbg-exc-class',type:'text',placeholder:'Exception class (empty: any)','aria-label':'Exception class for an exception breakpoint',spellcheck:'false'});
const excCaught=h('input',{type:'checkbox',class:'dbg-exc-caught',checked:true}),excUncaught=h('input',{type:'checkbox',class:'dbg-exc-uncaught',checked:true});
const excForm=h('form',{class:'dbg-exc-form',onsubmit:event=>{event.preventDefault();act(addExceptionBreakpoint);}},excClass,
h('label',{class:'dbg-check'},excCaught,' Caught'),h('label',{class:'dbg-check'},excUncaught,' Uncaught'),h('button',{type:'submit',class:'cb-button',text:'Add'}));
const sections={
exception:exceptionSection,
stack:section('dbg-stack-section','Call stack',stackList),
vars:section('dbg-vars-section','Variables',varsList),
watch:section('dbg-watch-section','Watch',h('form',{class:'dbg-watch-form',onsubmit:event=>{event.preventDefault();addWatch(watchInput.value);}},watchInput),watchList),
threads:section('dbg-threads-section','Threads',threadsList),
breakpoints:section('dbg-bp-section','Breakpoints',bpList,h('p',{class:'dbg-hint',text:'Click the gutter of the code to set one; Shift+click for a condition, a hit count or a log message.'}),excForm),
};
const panel=h('aside',{class:'dbg','aria-label':'Debugger'},toolbar,status,snapshotNote,sections.exception,sections.stack,sections.vars,sections.watch,sections.threads,sections.breakpoints);
const body=root.querySelector('.cb-body');body.append(panel);body.classList.add('has-debugger');
const stage=root.querySelector('.cb-stage'),view=root.querySelector('.cb-view');
async function act(fn){try{await fn();}catch(error){setNote(`${error?.code?`${error.code}: `:''}${error?.message??error}`);}}
function setNote(text){U.note=text;render();}
const pausedThread=()=>controller.paused?.thread??null;
async function resume(){if(!controller.paused)return;await controller.command('resume',{});}
async function step(kind){
const thread=pausedThread();if(!thread)throw Object.assign(new Error('Nothing is paused: set a breakpoint or pause first.'),{code:'not-paused'});
const here=controller.paused?.location,statement=kind!=='out'&&U.frame===0&&here?.method?api.javaStatement?.(here.method,here.pc):null;
await controller.command('step',{thread,kind,...(statement?{method:here.method,pcs:statement.pcs,stops:statement.stops}:{})});
}
async function runToCursor(){
const sel=api.currentSelection();const at=sel?.line?locationAtLine(sel.line):null;
if(!at)throw Object.assign(new Error('Select a line of a method that runs code first.'),{code:'bad-args'});
await controller.command('run-to',{thread:pausedThread()??undefined,method:at.key,pc:at.pc});
}
function locationAtLine(line){
if(api.locationAt)return api.locationAt(line);
const d=api.document();if(!d||d.kind!=='class')return null;
for(const m of d.methods){
if(line<m.startLine||line>m.endLine||!m.hasCode)continue;
const hit=m.pcToLine.find(([,l])=>l>=line);return hit?{key:m.key,pc:hit[0],line:hit[1]}:null;
}
return null;
}
async function toggleAtLine(line,{shift=false}={}){
const at=locationAtLine(line);if(!at){setNote(api.document()?.tab==='java'?'Breakpoints go on the Java lines that run code (the ones with a pc in the gutter).':'Breakpoints go on the lines of a method with code.');return;}
if(shift){openPopover(at);return;}
await controller.toggleAt(at.key,at.pc);
}
async function addExceptionBreakpoint(){
const name=excClass.value.trim(),caught=excCaught.checked,uncaught=excUncaught.checked;
if(!caught&&!uncaught)throw Object.assign(new Error('Tick caught, uncaught or both.'),{code:'bad-args'});
await controller.setBreakpoint({type:'exception',...(name?{exceptionClass:name}:{}),caught,uncaught});
excClass.value='';
}
function addWatch(expression){
const text=String(expression??'').trim();if(!text||U.watch.includes(text)){watchInput.value='';return;}
U.watch.push(text);if(U.watch.length>30)U.watch.shift();saveWatch();watchInput.value='';evaluateWatch().then(render);
}
api.onGutterClick(detail=>{if((detail.tab!=='smali'&&detail.tab!=='java')||!detail.method)return;act(()=>toggleAtLine(detail.line,{shift:detail.shiftKey}));});
api.onOpen(()=>{closePopover();paintMarkers();});
function paintMarkers(){
const d=api.document();if(!d||d.kind!=='class')return;
const markers=new Map();
for(const bp of controller.breakpoints()){
const sites=bp.spec?.type==='location'?[{method:bp.spec.method,pc:bp.spec.pc}]:(bp.locations??[]);
for(const site of sites){if(ownerOfKey(site.method)!==d.descriptor)continue;const line=api.lineForPc(site.method,site.pc);if(line&&markers.get(line)!=='breakpoint')markers.set(line,bp.enabled===false?'disabled':'breakpoint');}
}
const here=currentLocation();
if(here&&ownerOfKey(here.method)===d.descriptor){const line=api.lineForPc(here.method,here.pc);if(line)markers.set(line,'current');}
api.setMarkers([...markers].map(([line,kind])=>({line,kind})));
}
function currentLocation(){
const p=controller.paused;if(!p)return null;
const f=U.frames?.frames?.[U.frame];return f&&!f.host?f:p.location??null;
}
async function reveal(location){
if(!location?.method)return;
const descriptor=ownerOfKey(location.method)??descriptorOf(location.className);
const key=`${location.method}@${location.pc}`;if(U.openKey===key&&api.currentSelection()?.descriptor===descriptor){paintMarkers();return;}
if(!root.open){U.dirty=true;return;}
U.openKey=key;
try{await api.open(descriptor,{method:location.method,pc:location.pc});}catch(error){setNote(`The paused class cannot be shown: ${error?.message??error}`);}
paintMarkers();
}
function openPopover(at){
closePopover();
const existing=controller.breakpointAt(at.key,at.pc),spec=existing?.spec??{};
const field=(label,cls,value,placeholder)=>h('label',{class:'dbg-pop-field'},h('span',{text:label}),h('input',{class:`dbg-input ${cls}`,type:'text',value:value??'',placeholder,spellcheck:'false',autocomplete:'off'}));
const condition=field('Condition','dbg-pop-condition',spec.condition,'i > 3 && name != null'),hits=field('Hit count','dbg-pop-hits',spec.hitCondition,'5, >= 5, % 5'),log=field('Log message','dbg-pop-log',spec.logMessage,'i={i} sum={sum} (a logpoint never stops)');
for(const f of[condition,hits,log]){const input=f.querySelector('input');input.value=input.getAttribute('value')??'';}
const where=h('p',{class:'dbg-pop-where',text:`${shortClass(dottedOf(ownerOfKey(at.key)))}.${at.key.slice(at.key.indexOf('->')+2)} at pc ${at.pc}`});
const save=async()=>{
const values={condition:condition.querySelector('input').value.trim(),hitCondition:hits.querySelector('input').value.trim(),logMessage:log.querySelector('input').value};
if(!values.logMessage.trim())values.logMessage='';
const spec2={type:'location',method:at.key,pc:at.pc,...(values.condition?{condition:values.condition}:{}),...(values.hitCondition?{hitCondition:values.hitCondition}:{}),...(values.logMessage?{logMessage:values.logMessage}:{})};
if(existing)await controller.removeBreakpoint(existing.id);
await controller.setBreakpoint(spec2);closePopover();
};
const form=h('form',{class:'dbg-popover',role:'dialog','aria-label':'Breakpoint options',onsubmit:event=>{event.preventDefault();act(save);},onkeydown:event=>{if(event.key==='Escape'){event.preventDefault();closePopover();}}},
where,condition,hits,log,
h('div',{class:'dbg-pop-actions'},existing?h('button',{type:'button',class:'cb-button dbg-pop-remove',text:'Remove',onclick:()=>act(async()=>{await controller.removeBreakpoint(existing.id);closePopover();})}):null,
h('button',{type:'button',class:'cb-button',text:'Cancel',onclick:()=>closePopover()}),h('button',{type:'submit',class:'cb-button cb-primary dbg-pop-save',text:existing?'Save':'Add breakpoint'})));
const line=api.lineForPc(at.key,at.pc)??1;
const lineTop=(line-1)*18-(view?.scrollTop??0),room=view?.clientHeight??400,FORM_H=190;
form.style.top=`${Math.max(4,lineTop+22+FORM_H>room?lineTop-FORM_H-4:lineTop+22)}px`;
(stage??panel).append(form);U.popover=form;
form.querySelector('input').focus();
}
function closePopover(){U.popover?.remove();U.popover=null;}
async function refreshPaused(){
const p=controller.paused,seq=++U.seq;
if(!p){U.frames=null;U.locals=null;U.frame=0;U.openKey=null;render();return;}
if(U.lastPausedSeq!==p.seq){U.lastPausedSeq=p.seq;U.frame=0;U.expanded.clear();}
try{
const[frames,threads]=await Promise.all([controller.command('frames',{thread:p.thread,count:64}),controller.command('threads')]);
if(seq!==U.seq)return;
U.frames=frames;U.threads=threads;await loadLocals(seq);
await evaluateWatch();
}catch(error){if(seq===U.seq)U.note=`${error?.message??error}`;}
if(seq!==U.seq)return;
render();await reveal(currentLocation());
}
async function loadLocals(seq=U.seq){
const p=controller.paused;if(!p)return;
const f=U.frames?.frames?.[U.frame];
if(!f||f.host){U.locals={locals:[],note:f?.host?'Host code (the lab\'s own JavaScript): no Java locals.':''};return;}
try{const out=await controller.command('locals',{thread:p.thread,frame:U.frame});if(seq===U.seq)U.locals=out;}
catch(error){if(seq===U.seq)U.locals={locals:[],note:error?.message??String(error)};}
}
async function evaluateWatch(){
const p=controller.paused;U.watchValues=new Map();
if(!p)return;
for(const expression of U.watch){
try{U.watchValues.set(expression,{ok:true,...(await controller.command('evaluate',{thread:p.thread,frame:U.frame,expression}))});}
catch(error){U.watchValues.set(expression,{ok:false,error:error?.message??String(error)});}
}
}
async function chooseFrame(index){U.frame=index;U.expanded.clear();const seq=++U.seq;await loadLocals(seq);await evaluateWatch();if(seq!==U.seq)return;render();await reveal(currentLocation());}
async function expand(handle,row){
if(U.expanded.has(handle)){U.expanded.delete(handle);render();return;}
try{const out=await controller.command('inspect',{handle,options:{depth:1,maxFields:100,maxItems:50}});U.expanded.set(handle,out);}
catch(error){U.expanded.set(handle,{error:error?.message??String(error)});}
render();row?.focus?.();
}
async function setLocal(local,text){
const p=controller.paused;if(!p)return;
let value=text.trim();
if(local.type==='boolean')value=value==='true';else if(local.type==='char')value=value.replace(/^'(.*)'$/,'$1');else if(PRIMITIVES.has(local.type)){const n=Number(value);if(!Number.isFinite(n))throw Object.assign(new Error(`${value} is not a ${local.type}`),{code:'bad-args'});value=local.type==='long'&&!Number.isSafeInteger(n)?value:n;}
else if(local.type==='java.lang.String')value=value.replace(/^"(.*)"$/,'$1');
await controller.command('set-local',{thread:p.thread,frame:U.frame,name:local.name,value});
await loadLocals();await evaluateWatch();render();
}
function render(){
const st=controller.state(),p=st.paused,attached=st.attached,held=!!p;
tools.attach.hidden=attached;tools.detach.hidden=!attached;
tools.pause.disabled=!attached||held;tools.resume.disabled=!held;
for(const t of[tools.over,tools.into,tools.out])t.disabled=!held;
tools.runTo.disabled=!held;
panel.dataset.state=held?'paused':attached?'running':'detached';
status.textContent=U.note||(held?`Paused in ${shortClass(p.location?.className)}.${p.location?.methodName??'?'}${p.location?.line?`, line ${p.location.line}`:''} (${reasonText(p)}; thread ${p.threadName??p.thread})`:attached?`Running · ${st.breakpoints.length} breakpoint${st.breakpoints.length===1?'':'s'}${st.engine?` · ${st.engine==='wasm'?'WebAssembly core':'JavaScript interpreter'}`:''}`:'Not attached · click the gutter of the code to set a breakpoint');
U.note='';
const snap=st.lastSnapshot;
snapshotNote.hidden=!snap||held;
if(snap&&!held)snapshotNote.textContent=`Snapshot only, no stepping: ${shortClass(snap.location?.className)}.${snap.location?.methodName??'?'} line ${snap.location?.line??'?'} was reported as it was and the thread went on (${snap.why??'it runs inside host code'}).${st.channel?'':' This page is not cross-origin isolated, so the Worker cannot be held inside host code (an input, a lifecycle callback): background threads and Looper messages on the WebAssembly core stop for real.'}`;
const ex=p?.exception;exceptionSection.hidden=!ex;
if(ex)exceptionBody.replaceChildren(h('p',{class:'dbg-exc-type',text:ex.type??'exception'}),ex.message?h('p',{class:'dbg-exc-message',text:ex.message}):null,
h('p',{class:'dbg-exc-meta',text:ex.caught?`Caught${ex.catchLocation?` in ${shortClass(ex.catchLocation.className)}.${ex.catchLocation.methodName} line ${ex.catchLocation.line??'?'}`:''}`:'Uncaught: no Java frame of this run handles it'}),
ex.handle?h('button',{type:'button',class:'cb-link',text:'Inspect the exception object',onclick:()=>act(()=>expand(ex.handle))}):null,ex.handle&&U.expanded.has(ex.handle)?objectRows(U.expanded.get(ex.handle),0):null);
const frames=held?(U.frames?.frames??[]):[];
setCount(sections.stack,frames.length?`${frames.length}${U.frames?.total>frames.length?` of ${U.frames.total}`:''}`:'');
stackList.replaceChildren(...(held?frames.map((f,index)=>h('li',{class:`dbg-frame${index===U.frame?' is-current':''}${f.host?' is-host':''}`,tabindex:'0',role:'button','aria-current':index===U.frame?'true':null,
onclick:()=>act(()=>chooseFrame(index)),onkeydown:event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();act(()=>chooseFrame(index));}}},
f.host?h('span',{class:'dbg-frame-name',text:'host code (the lab\'s JavaScript)'}):[h('span',{class:'dbg-frame-name',text:`${shortClass(f.className)}.${f.methodName}`}),h('span',{class:'dbg-frame-where',text:`${f.source??''}${f.line?`:${f.line}`:''} · pc ${f.pc}`})])):[h('li',{class:'dbg-empty',text:attached?'Running. The stack shows when a thread stops.':'Nothing to show while detached.'})]));
const locals=held?(U.locals?.locals??[]):[];
setCount(sections.vars,locals.length?String(locals.length):'');
varsList.replaceChildren(...(held?(locals.length?locals.map(local=>localRow(local)):[h('li',{class:'dbg-empty',text:U.locals?.note||(U.locals?.debugInfo===false?'This method has no debug info: see the registers.':'No locals here.')})]):[]));
if(held&&U.locals?.debugInfo===false&&U.locals.registers?.length)varsList.append(...U.locals.registers.map(r=>localRow({name:r.alias?`${r.register} (${r.alias})`:r.register,type:null,value:r.value,kind:'register',register:r.register,readOnly:true})));
setCount(sections.watch,U.watch.length?String(U.watch.length):'');
watchList.replaceChildren(...U.watch.map(expression=>{
const value=U.watchValues.get(expression),shown=!held?{text:'(not paused)',kind:'muted'}:!value?{text:'…',kind:'muted'}:value.ok?valueText(value.value,value.type):{text:value.error,kind:'error'};
return h('li',{class:'dbg-row dbg-watch-row'},h('code',{class:'dbg-name',text:expression}),h('span',{class:`dbg-value v-${shown.kind}`,text:shown.text,title:value?.type??''}),
h('button',{type:'button',class:'dbg-x',title:`Remove ${expression}`,'aria-label':`Remove the watch ${expression}`,text:'×',onclick:()=>{U.watch=U.watch.filter(item=>item!==expression);saveWatch();render();}}));
}));
const threads=held?U.threads:[];
setCount(sections.threads,threads.length?String(threads.length):'');
threadsList.replaceChildren(...threads.map(t=>h('li',{class:`dbg-row dbg-thread${String(t.id)===String(p?.thread)?' is-current':''}`},h('span',{class:'dbg-name',text:t.name}),h('span',{class:'dbg-value v-muted',text:t.stop?`stopped: ${t.stop.reason}`:t.held?'suspended':t.state}))));
const bps=st.breakpoints;
setCount(sections.breakpoints,bps.length?String(bps.length):'');
bpList.replaceChildren(...(bps.length?bps.map(bp=>breakpointRow(bp)):[h('li',{class:'dbg-empty',text:'None yet.'})]));
page?.paused?.(held?{...pausedInfo(p),resume:()=>act(resume)}:null);
paintMarkers();
}
const reasonText=pauseReasonText;
const setCount=(s,text)=>{s.querySelector('.dbg-section-count').textContent=text;};
function localRow(local){
const shown=valueText(local.value,local.type),canEdit=!local.readOnly&&(PRIMITIVES.has(local.type)||local.type==='java.lang.String'),open=shown.handle&&U.expanded.has(shown.handle);
const value=h('span',{class:`dbg-value v-${shown.kind}${canEdit?' is-editable':''}`,text:shown.text,title:canEdit?'Double-click to change the value':''});
if(canEdit)value.addEventListener('dblclick',()=>editValue(value,local,shown.text));
const row=h('li',{class:'dbg-row dbg-var',role:'treeitem','aria-expanded':shown.handle?String(!!open):null,tabindex:shown.handle?'0':null},
h('span',{class:'dbg-twist','aria-hidden':'true',text:shown.handle?(open?'▾':'▸'):''}),h('span',{class:'dbg-name',text:local.name}),local.type?h('span',{class:'dbg-type',text:shortClass(local.type)}):null,value);
if(shown.handle){row.addEventListener('click',event=>{if(event.target.closest?.('input'))return;act(()=>expand(shown.handle,row));});row.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();act(()=>expand(shown.handle,row));}});}
if(open){const frag=h('li',{class:'dbg-children',role:'group'},objectRows(U.expanded.get(shown.handle),1));return h('li',{class:'dbg-var-group'},h('ul',{class:'dbg-list'},row,frag));}
return row;
}
function objectRows(obj,depth){
if(!obj)return h('p',{class:'dbg-empty',text:'…'});
if(obj.error)return h('p',{class:'dbg-empty v-error',text:obj.error});
const entries=obj.fields?Object.entries(obj.fields):Array.isArray(obj.items)?obj.items.map((item,i)=>[Array.isArray(item)?String(item[0]):`[${i}]`,Array.isArray(item)?item[1]:item]):obj.entries?obj.entries.map(e=>[JSON.stringify(e.key??e[0]),e.value??e[1]]):[];
const list=h('ul',{class:'dbg-list dbg-fields',style:`--depth:${depth}`},...entries.slice(0,100).map(([name,value])=>{
const shown=valueText(value),open=shown.handle&&U.expanded.has(shown.handle);
const row=h('li',{class:'dbg-row dbg-var',tabindex:shown.handle?'0':null},h('span',{class:'dbg-twist','aria-hidden':'true',text:shown.handle?(open?'▾':'▸'):''}),h('span',{class:'dbg-name',text:name}),h('span',{class:`dbg-value v-${shown.kind}`,text:shown.text}));
if(shown.handle)row.addEventListener('click',event=>{event.stopPropagation?.();act(()=>expand(shown.handle,row));});
return open&&depth<6?h('li',{class:'dbg-var-group'},row,objectRows(U.expanded.get(shown.handle),depth+1)):row;
}));
if(!entries.length)list.append(h('li',{class:'dbg-empty',text:`${obj.$type??'object'}: no fields`}));
if(obj.$more||entries.length>100)list.append(h('li',{class:'dbg-empty',text:'more not shown'}));
return list;
}
function editValue(span,local,current){
const input=h('input',{class:'dbg-input dbg-edit',type:'text','aria-label':`New value of ${local.name}`,spellcheck:'false'});input.value=current;
const done=commit=>{if(input.dataset.done)return;input.dataset.done='1';if(commit)act(()=>setLocal(local,input.value));else render();};
input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();done(true);}else if(event.key==='Escape'){event.preventDefault();done(false);}});
input.addEventListener('blur',()=>done(false));
span.replaceChildren(input);input.focus();input.select?.();
}
function breakpointRow(bp){
const toggle=h('input',{type:'checkbox',class:'dbg-bp-enabled','aria-label':`Enable ${bp.where}`,checked:bp.enabled!==false});
toggle.addEventListener('change',()=>act(()=>controller.enableBreakpoint(bp.id,toggle.checked)));
const tags=[bp.condition?`if ${bp.condition}`:null,bp.hitCondition?`hits ${bp.hitCondition}`:null,bp.logMessage!==undefined?'logpoint':null,bp.resolved===false?'pending':null,bp.verified===false?'no code here':null].filter(Boolean);
const label=bp.type==='location'?`${shortClass(dottedOf(ownerOfKey(bp.spec?.method)))}.${String(bp.spec?.method??'').split('->')[1]?.split('(')[0]??'?'}${bp.locations?.[0]?.line?` line ${bp.locations[0].line}`:''} · pc ${bp.spec?.pc}`
:bp.type==='line'?`${shortClass(bp.spec?.className)}${bp.locations?.[0]?.methodName?`.${bp.locations[0].methodName}`:''} line ${bp.spec?.line}`
:bp.type==='exception'?`${bp.spec?.exceptionClass?shortClass(bp.spec.exceptionClass):'Any exception'}${bp.spec?.caught===false?', uncaught':bp.spec?.uncaught===false?', caught':''}`
:bp.where;
const row=h('li',{class:`dbg-row dbg-bp${bp.enabled===false?' is-disabled':''}`,'data-id':bp.id,title:`${bp.where}${bp.message?`\n${bp.message}`:''}`},toggle,
h('button',{type:'button',class:'dbg-bp-where cb-link',text:label,onclick:()=>act(()=>showBreakpoint(bp))}),
tags.length?h('span',{class:'dbg-bp-tags',text:tags.join(' · ')}):null,
h('span',{class:'dbg-bp-hits',text:bp.hits?`${bp.hits}×`:''}),
bp.owner&&bp.owner!=='user'?h('span',{class:'dbg-bp-owner',text:bp.owner.replace(/^plugin:/,'plugin ').replace(/^mcp:.*/,'MCP')}):null,
h('button',{type:'button',class:'dbg-x',title:'Remove','aria-label':`Remove the breakpoint ${bp.where}`,text:'×',onclick:()=>act(()=>controller.removeBreakpoint(bp.id))}));
return row;
}
async function showBreakpoint(bp){
const site=bp.spec?.type==='location'?{method:bp.spec.method,pc:bp.spec.pc}:bp.locations?.[0];
if(!site?.method){if(bp.spec?.className)await api.open(descriptorOf(bp.spec.className));return;}
root.open=true;await api.open(ownerOfKey(site.method),{method:site.method,pc:site.pc});paintMarkers();
}
const keyTarget=doc.documentElement??doc;
keyTarget.addEventListener('keydown',event=>{
const key=event.key;if(!['F8','F9','F10','F11'].includes(key))return;
const st=controller.state(),held=!!st.paused;
if(key==='F9'){if(!root.open)return;const sel=api.currentSelection();if(!sel?.line||sel.kind!=='class')return;event.preventDefault();act(()=>toggleAtLine(sel.line));return;}
if(!held)return;
event.preventDefault();
if(key==='F8')act(resume);else if(key==='F10')act(()=>step('over'));else if(key==='F11')act(()=>step(event.shiftKey?'out':'into'));
});
let javaPrepared=false;
controller.onChange(()=>{
if(controller.attached&&!javaPrepared){javaPrepared=true;api.prepareJava?.();}
if(!controller.attached)javaPrepared=false;
if(!root.open){U.dirty=true;page?.paused?.(controller.paused?{...pausedInfo(controller.paused),resume:()=>act(resume)}:null);return;}
const p=controller.paused;if((p?.seq??null)!==U.lastPausedSeq||(!p&&U.frames))refreshPaused();else render();
});
root.addEventListener?.('toggle',()=>{if(root.open&&U.dirty){U.dirty=false;refreshPaused();}});
render();
return{
render,refreshPaused,toggleAtLine,locationAtLine,chooseFrame,addWatch,openPopover,closePopover,
get state(){return U;},
get panel(){return panel;},
};
}

}, new URL("./debugger-ui.js?v=c3cc2e934d2f", __base).href],
"debugger-controller.js": [(__e, __r, __m) => {
__def(__e, { DEBUG_STORE_KEY: () => DEBUG_STORE_KEY, DEBUG_CONTROLLER_LIMITS: () => DEBUG_CONTROLLER_LIMITS, toDescriptor: () => toDescriptor, methodKey: () => methodKey, ownerOfKey: () => ownerOfKey, cleanBreakpointSpec: () => cleanBreakpointSpec, createDebuggerController: () => createDebuggerController });

const DEBUG_STORE_KEY='apkweb.debugger.breakpoints.v1';
const DEBUG_CONTROLLER_LIMITS=Object.freeze({breakpointsPerOwner:200,logs:200,searchResults:1000,searchSteps:40,storedPackages:50,decompileMs:60000});
const fail=(code,message)=>Object.assign(new Error(message),{code});
const READ_OPS=new Set(['search','class-tree','class-info','disassemble','java-outline','decompile','read-file','files','file-edits']);
const toDescriptor=name=>{const text=String(name??'').trim();return text.startsWith('L')&&text.endsWith(';')?text:`L${text.replaceAll('.','/')};`;};
function methodKey(descriptor,method){
const m=String(method??'');if(m.includes('->'))return m;
return`${toDescriptor(descriptor)}->${m}`;
}
const ownerOfKey=key=>{const at=String(key??'').indexOf('->');return at>0?String(key).slice(0,at):null;};
function cleanBreakpointSpec(spec={}){
const out={},s=spec&&typeof spec==='object'?spec:{};
for(const key of['type','className','line','method','signature','pc','exceptionClass','caught','uncaught','field','access','condition','hitCondition','logMessage','suspend','thread','enabled']){
if(s[key]===undefined||s[key]===null||s[key]==='')continue;
out[key]=typeof s[key]==='number'||typeof s[key]==='boolean'?s[key]:String(s[key]).slice(0,1000);
}
if(out.line!==undefined)out.line=Number(out.line);
if(out.pc!==undefined)out.pc=Number(out.pc);
if(!out.type)out.type=out.exceptionClass!==undefined||s.type==='exception'?'exception':out.field!==undefined?'field':out.pc!==undefined?'location':out.line!==undefined?'line':undefined;
if(out.type===undefined)delete out.type;
return out;
}
function defaultStorage(){try{return globalThis.localStorage??null;}catch{return null;}}
function createDebuggerController({vm,hooks=null,getPackage=()=>null,trace=()=>{},storage=defaultStorage(),now=()=>Date.now(),setTimer=(fn,ms)=>setTimeout(fn,ms),clearTimer=id=>clearTimeout(id),onFileEdit=null}={}){
const S={attached:false,attaching:null,engine:null,channel:false,breakpoints:new Map(),stops:new Map(),paused:null,lastSnapshot:null,logs:[],seq:0,fileOwners:new Map(),epoch:0};
const listeners=new Set(),eventListeners=new Set(),waiters=new Set();
const notify=()=>{for(const fn of[...listeners]){try{fn(view());}catch{}}};
const loaded=()=>!!vm?.worker;
const needVm=()=>{if(!loaded())throw fail('no-apk','No APK is running.');};
const ownerOf=owner=>({kind:owner?.kind==='plugin'||owner?.kind==='mcp'?owner.kind:owner?.id==='mcp'?'mcp':'user',id:String(owner?.id??(owner?.kind==='mcp'?'mcp':'user')),name:String(owner?.name??(owner?.kind==='mcp'||owner?.id==='mcp'?'MCP':owner?.kind==='plugin'?'plugin':'You')).slice(0,80)});
function readStore(){try{const raw=storage?.getItem?.(DEBUG_STORE_KEY);const data=raw?JSON.parse(raw):{};return data&&typeof data==='object'&&!Array.isArray(data)?data:{};}catch{return{};}}
function writeStore(data){try{storage?.setItem?.(DEBUG_STORE_KEY,JSON.stringify(data));}catch{}}
function persist(){
const pkg=getPackage();if(!pkg)return;
const data=readStore(),list=[...S.breakpoints.values()].filter(bp=>bp.owner.kind==='user').map(bp=>({...bp.spec,enabled:bp.result?.enabled!==false}));
if(list.length)data[pkg]=list;else delete data[pkg];
const keys=Object.keys(data);if(keys.length>DEBUG_CONTROLLER_LIMITS.storedPackages)for(const key of keys.slice(0,keys.length-DEBUG_CONTROLLER_LIMITS.storedPackages))delete data[key];
writeStore(data);
}
const storedFor=pkg=>{const list=readStore()[pkg];return Array.isArray(list)?list.map(cleanBreakpointSpec):[];};
async function attach(options={}){
needVm();
if(S.attached)return state();
if(S.attaching)return S.attaching;
const epoch=S.epoch;
S.attaching=(async()=>{
try{
const out=await vm.debugAttach({suspend:options.suspend==='thread'?'thread':'all'});
if(epoch!==S.epoch)return out;
S.attached=!!out?.attached;S.engine=out?.engine??null;S.channel=!!out?.channel;
trace(`Debugger: attached (${S.engine??'engine'}${S.channel?'':'; the page is not cross-origin isolated: stops inside host code are snapshots, without stepping'})`);
if(options.rearm!==false&&S.attached)S.lastRearm=await rearm();
notify();return state();
}finally{S.attaching=null;}
})();
return S.attaching;
}
async function detach({forget=false}={}){
if(forget){const pkg=getPackage();if(pkg){const data=readStore();delete data[pkg];writeStore(data);}}
if(!S.attached){notify();return{detached:false};}
let out={detached:true};
if(loaded()){try{out=await vm.debug('detach');}catch(error){if(error?.code!=='no-apk')throw error;}}
resetSession();trace('Debugger: detached (every breakpoint removed, every thread resumed)');
notify();return out;
}
function resetSession(){S.attached=false;S.engine=null;S.breakpoints.clear();S.stops.clear();S.paused=null;S.lastSnapshot=null;for(const waiter of[...waiters])waiter.resolve(null);}
async function setBreakpoint(spec,owner={kind:'user'},{keep=true}={}){
needVm();
const who=ownerOf(owner),clean=cleanBreakpointSpec(spec);
if([...S.breakpoints.values()].filter(bp=>bp.owner.id===who.id).length>=DEBUG_CONTROLLER_LIMITS.breakpointsPerOwner)throw fail('limit',`At most ${DEBUG_CONTROLLER_LIMITS.breakpointsPerOwner} breakpoints per owner.`);
await attach();
const same=[...S.breakpoints.values()].find(bp=>bp.owner.id===who.id&&JSON.stringify({...bp.spec,enabled:undefined})===JSON.stringify({...clean,enabled:undefined}));
if(same)return describe(same);
const result=await vm.debug('set-breakpoint',{breakpoint:clean});
S.breakpoints.set(result.id,{id:result.id,spec:clean,owner:who,result});
if(who.kind==='user'&&keep)persist();
notify();return describe(S.breakpoints.get(result.id));
}
const describe=bp=>({...bp.result,owner:bp.owner.kind==='user'?'user':`${bp.owner.kind}:${bp.owner.name}`,spec:{...bp.spec}});
function checkOwner(bp,owner){
const who=owner?ownerOf(owner):null;
if(who&&who.kind==='plugin'&&bp.owner.id!==who.id)throw fail('not-owner',`Breakpoint ${bp.id} belongs to ${bp.owner.kind==='user'?'the user':bp.owner.name}: a plugin removes or changes only its own.`);
}
async function removeBreakpoint(id,owner=null){
const bp=S.breakpoints.get(String(id));if(!bp)throw fail('no-breakpoint',`No breakpoint ${id}`);
checkOwner(bp,owner);
if(S.attached&&loaded()){try{await vm.debug('remove-breakpoint',{id:bp.id});}catch(error){if(error?.code!=='no-breakpoint')throw error;}}
S.breakpoints.delete(bp.id);if(bp.owner.kind==='user')persist();
notify();return{removed:bp.id};
}
async function enableBreakpoint(id,enabled=true,owner=null){
const bp=S.breakpoints.get(String(id));if(!bp)throw fail('no-breakpoint',`No breakpoint ${id}`);
checkOwner(bp,owner);
bp.result=await vm.debug('enable-breakpoint',{id:bp.id,enabled:!!enabled});bp.spec.enabled=!!enabled;
if(bp.owner.kind==='user')persist();
notify();return describe(bp);
}
async function updateBreakpoint(id,changes,owner=null){
const bp=S.breakpoints.get(String(id));if(!bp)throw fail('no-breakpoint',`No breakpoint ${id}`);
checkOwner(bp,owner);
const spec={...bp.spec};for(const key of['condition','hitCondition','logMessage','suspend'])if(key in(changes??{})){if(changes[key]===null||changes[key]==='')delete spec[key];else spec[key]=changes[key];}
await removeBreakpoint(bp.id,owner);
return setBreakpoint(spec,bp.owner);
}
function breakpoints({owner=null}={}){
const who=owner?ownerOf(owner):null;
return[...S.breakpoints.values()].filter(bp=>!who||who.kind!=='plugin'||bp.owner.id===who.id).map(describe);
}
const breakpointAt=(key,pc)=>[...S.breakpoints.values()].find(bp=>bp.spec.type==='location'&&bp.spec.method===key&&bp.spec.pc===pc)??null;
async function toggleAt(key,pc,owner={kind:'user'}){
const existing=breakpointAt(key,pc);
if(existing){await removeBreakpoint(existing.id);return null;}
return setBreakpoint({type:'location',method:key,pc},owner);
}
async function removeOwner(id,{files=true}={}){
const mine=[...S.breakpoints.values()].filter(bp=>bp.owner.id===String(id));
for(const bp of mine){try{await removeBreakpoint(bp.id);}catch{S.breakpoints.delete(bp.id);}}
if(files)for(const[path,who]of[...S.fileOwners])if(who.id===String(id)){try{await revertFile(path);}catch{}}
if(mine.length)notify();
return{removed:mine.length};
}
const COMMANDS=new Set(['pause','resume','step','run-to','threads','frames','locals','evaluate','set-local','inspect','field','state','return','invoke']);
async function command(name,args={}){
const op=String(name??'').replace(/^debug-/,'');
if(!COMMANDS.has(op))throw fail('bad-args',`Unknown debugger command: ${op.slice(0,40)}`);
needVm();
if(op==='state')return state();
if(!S.attached){if(op==='pause'||op==='threads')await attach();else throw fail('not-attached','The debugger is not attached: set a breakpoint or attach first.');}
const result=await vm.debug(op,args??{});
if(op==='set-local')notify();
return result;
}
function handleEvent(event){
if(!event||typeof event!=='object')return;
S.seq++;
switch(event.type){
case'paused':
if(event.held===false){S.lastSnapshot={...event,seq:S.seq,at:now()};}
else{S.stops.set(String(event.thread),{...event,seq:S.seq,at:now()});S.paused=S.stops.get(String(event.thread));}
for(const bp of S.breakpoints.values()){const hit=(event.reasons??[]).find(reason=>reason.id===bp.id);if(hit)bp.result={...bp.result,hits:(bp.result.hits??0)+1};}
for(const waiter of[...waiters])waiter.resolve({...event,seq:S.seq});
break;
case'resumed':
if(event.thread===null||event.thread===undefined)S.stops.clear();else S.stops.delete(String(event.thread));
S.paused=S.stops.size?[...S.stops.values()].at(-1):null;
break;
case'breakpoint-resolved':{const bp=S.breakpoints.get(event.breakpoint?.id);if(bp)bp.result=event.breakpoint;break;}
case'log':S.logs.push({...event,at:now()});if(S.logs.length>DEBUG_CONTROLLER_LIMITS.logs)S.logs.splice(0,S.logs.length-DEBUG_CONTROLLER_LIMITS.logs);break;
case'detached':resetSession();break;
default:break;
}
for(const fn of[...eventListeners]){try{fn(event);}catch{}}
notify();
}
function waitForPause(ms=10000,{current=true,after=null}={}){
if(current&&S.paused&&(after===null||S.paused.seq>after))return Promise.resolve(S.paused);
return new Promise(resolve=>{
const waiter={resolve:value=>{waiters.delete(waiter);clearTimer(waiter.timer);resolve(value);}};
waiter.timer=setTimer(()=>waiter.resolve(null),Math.max(0,Math.min(120000,Number(ms)||0)));
waiters.add(waiter);
});
}
async function vmAttached(packageName=getPackage()){
S.epoch++;resetSession();S.fileOwners.clear();S.logs=[];
const stored=packageName?storedFor(packageName):[];
if(!stored.length||!loaded()){notify();return{rearmed:0,failed:[]};}
await attach();
return S.lastRearm??{rearmed:0,failed:[]};
}
async function rearm(){
const pkg=getPackage(),stored=pkg?storedFor(pkg):[],have=new Set([...S.breakpoints.values()].map(bp=>JSON.stringify({...bp.spec,enabled:undefined})));
let rearmed=0;const failed=[];
for(const spec of stored){
const{enabled,...rest}=spec;if(have.has(JSON.stringify({...rest,enabled:undefined})))continue;
try{
const result=await vm.debug('set-breakpoint',{breakpoint:rest});
S.breakpoints.set(result.id,{id:result.id,spec:rest,owner:ownerOf({kind:'user'}),result});
if(enabled===false){S.breakpoints.get(result.id).result=await vm.debug('enable-breakpoint',{id:result.id,enabled:false});S.breakpoints.get(result.id).spec.enabled=false;}
rearmed++;
}catch(error){failed.push({where:spec.method??spec.className??spec.exceptionClass??'?',error:String(error?.message??error).slice(0,200)});}
}
if(rearmed||failed.length)trace(`Debugger: ${rearmed} saved breakpoint${rearmed===1?'':'s'} of ${pkg} set again${failed.length?` (${failed.length} could not be: ${failed.map(f=>f.where).join(', ')})`:''}`);
return{rearmed,failed};
}
function vmEnded(){S.epoch++;resetSession();S.fileOwners.clear();notify();}
async function codeRead(op,args){needVm();if(!READ_OPS.has(op))throw fail('bad-args',`Unknown code read: ${op}`);return vm.codeService(op,args);}
const plainDisassembly=out=>({descriptor:out.descriptor,name:out.name,file:out.file,framework:out.framework,lineCount:out.lineCount,text:out.text,
methods:out.methods.map(m=>({key:m.key,name:m.name,signature:m.signature,flags:m.flags,startLine:m.startLine+1,endLine:m.endLine+1,hasCode:m.hasCode,registers:m.registers,units:m.units,modified:m.modified,pcToLine:m.pcToLine.map(([pc,line])=>[pc,line+1])})),
...(out.method?{method:{key:out.method.key,text:out.method.text}}:{})});
const code={
async search(query,{kinds,limit=100,framework=false,cursor=null}={}){
const max=Math.max(1,Math.min(DEBUG_CONTROLLER_LIMITS.searchResults,Number(limit)||100)),results=[];
let at=cursor??null,steps=0;
do{
const step=await codeRead('search',{query:String(query??''),cursor:at,limit:Math.min(200,max-results.length),framework:!!framework,...(Array.isArray(kinds)?{kinds}:{})});
results.push(...step.results);at=step.cursor;steps++;
}while(at!==null&&results.length<max&&steps<DEBUG_CONTROLLER_LIMITS.searchSteps);
return{results:results.slice(0,max),more:at!==null,cursor:at};
},
async disassemble(descriptor,method=null){
const spec=method===null||method===undefined?null:typeof method==='object'?method:(()=>{const body=String(method).includes('->')?String(method).slice(String(method).indexOf('->')+2):String(method),open=body.indexOf('(');return open<0?{name:body,signature:null}:{name:body.slice(0,open),signature:body.slice(open)};})();
const out=await codeRead('disassemble',{descriptor:toDescriptor(descriptor),...(spec?{method:spec}:{})});
return plainDisassembly(out);
},
classInfo:descriptor=>codeRead('class-info',{descriptor:toDescriptor(descriptor)}),
async decompile(descriptor,method=null){
const started=Date.now();let out;
do{
out=await codeRead('decompile',{descriptor:toDescriptor(descriptor)});
if(!out.done&&Date.now()-started>DEBUG_CONTROLLER_LIMITS.decompileMs)throw fail('timeout',`Decompiling ${descriptor} takes longer than ${DEBUG_CONTROLLER_LIMITS.decompileMs/1000} s`);
}while(!out.done);
const lines=[];out.pcsOfLine.forEach((map,i)=>{if(map)lines.push([i+1,...map]);});
const result={descriptor:out.descriptor,name:out.name,file:out.file,framework:out.framework,lineCount:out.lineCount,text:out.text,stats:out.stats,
methods:out.methods.map(m=>({key:m.key,name:m.name,signature:m.signature,startLine:m.startLine+1,endLine:m.endLine+1,hasCode:m.hasCode,ok:m.ok,fallback:m.fallback,reason:m.reason,modified:m.modified})),lines};
if(method!==null&&method!==undefined){
const spec=typeof method==='object'?method:(()=>{const body=String(method).includes('->')?String(method).slice(String(method).indexOf('->')+2):String(method),open=body.indexOf('(');return open<0?{name:body,signature:null}:{name:body.slice(0,open),signature:body.slice(open)};})();
const m=result.methods.find(x=>x.name===spec.name&&(!spec.signature||x.signature===spec.signature||x.signature.startsWith(spec.signature)));
if(!m)throw fail('no-method',`Method not found: ${out.name}.${spec.name}${spec.signature??''}`);
result.method={key:m.key,startLine:m.startLine,endLine:m.endLine};
}
return result;
},
async readFile(path){const out=await codeRead('read-file',{path:String(path??'')});return out;},
files:()=>codeRead('files',{}),
async editFile(path,content,owner={kind:'user'}){
needVm();
const who=ownerOf(owner),name=String(path??'');if(!name)throw fail('bad-args','editFile(path, text | bytes)');
if(vm.debugHeld)throw fail('debugger-paused','The VM is held at a breakpoint: resume it before changing the app.');
const previous=S.fileOwners.get(name);if(previous&&who.kind==='plugin'&&previous.id!==who.id)throw fail('conflict',`${name} was edited by ${previous.name}: remove that edit first.`);
const by=who.kind==='plugin'?`plugin ${who.name}`:who.kind==='mcp'?'MCP':'Code browser';
const bytes=content instanceof Uint8Array?content:content instanceof ArrayBuffer?new Uint8Array(content):null;
const out=await vm.codeService('edit-file',{path:name,by,...(bytes?{bytes}:{text:String(content??'')})});
S.fileOwners.set(name,who);hooks?.setFiles?.(out.edits);onFileEdit?.(name,true);
trace(`${by}: app modified, ${name} edited (${out.edit?.bytes??0} bytes): the app reads it from its next read`);
return out.edit;
},
async revertFile(path,owner=null){return revertFile(path,owner);},
async editMethod(descriptor,method,smali,owner={kind:'user'},{persist=false}={}){
needVm();
if(!hooks?.add)throw fail('unsupported','Method changes are not available here.');
if(vm.debugHeld)throw fail('debugger-paused','The VM is held at a breakpoint: resume it before changing the app.');
const who=ownerOf(owner),key=methodKey(descriptor,method);
if(!/->[^(]+\(/.test(key))throw fail('bad-args',"editMethod(descriptor, 'name(params)ret', smali): name the method with its signature");
return hooks.add({id:who.id,name:who.name},{method:key,kind:'smali',smali:String(smali??''),persist:!!persist});
},
};
async function revertFile(path,owner=null){
needVm();
const name=String(path??''),who=owner?ownerOf(owner):null,previous=S.fileOwners.get(name);
if(who?.kind==='plugin'&&previous&&previous.id!==who.id)throw fail('not-owner',`${name} was edited by ${previous.name}: a plugin reverts only its own edits.`);
const out=await vm.codeService('revert-file',{path:name});
S.fileOwners.delete(name);hooks?.setFiles?.(out.edits);onFileEdit?.(name,false);
if(out.removed)trace(`${name} restored to the APK's bytes${who?` by ${who.kind==='mcp'?'MCP':who.name}`:''}`);
return{removed:!!out.removed};
}
function state(){
return{attached:S.attached,engine:S.engine,channel:S.channel,held:!!vm?.debugHeld,paused:S.paused?{...S.paused}:null,stops:[...S.stops.values()].map(stop=>({...stop})),
lastSnapshot:S.lastSnapshot?{...S.lastSnapshot}:null,breakpoints:breakpoints(),logs:S.logs.slice(-20)};
}
const view=()=>state();
return{
attach,detach,setBreakpoint,removeBreakpoint,enableBreakpoint,updateBreakpoint,breakpoints,breakpointAt,toggleAt,removeOwner,command,handleEvent,waitForPause,
vmAttached,vmEnded,code,state,storedFor,
get attached(){return S.attached;},
get paused(){return S.paused;},
get crossOriginIsolated(){return S.channel;},
onChange(fn){listeners.add(fn);return()=>listeners.delete(fn);},
onEvent(fn){eventListeners.add(fn);return()=>eventListeners.delete(fn);},
};
}

}, new URL("./debugger-controller.js?v=c3cc2e934d2f", __base).href],
"debugger-plugin-actions.js": [(__e, __r, __m) => {
__def(__e, { PLUGIN_CODE_LIMITS: () => PLUGIN_CODE_LIMITS, debuggerPluginActions: () => debuggerPluginActions });

const PLUGIN_CODE_LIMITS=Object.freeze({searchResults:500,textChars:4*1024*1024,waitMs:60000});
const fail=(code,message)=>Object.assign(new Error(message),{code});
const pluginOwner=plugin=>plugin?.id==='mcp'?{kind:'mcp',id:'mcp',name:'MCP'}:{kind:'plugin',id:String(plugin?.id??''),name:String(plugin?.name??'plugin')};
function debuggerPluginActions(controllerOrGetter){
const controller=()=>{const c=typeof controllerOrGetter==='function'?controllerOrGetter():controllerOrGetter;if(!c)throw fail('unsupported','The Code browser and the debugger are not available here.');return c;};
return{
async code(plugin,args={}){
const c=controller(),op=String(args.op??''),owner=pluginOwner(plugin);
switch(op){
case'search':return c.code.search(String(args.query??''),{kinds:Array.isArray(args.kinds)?args.kinds.map(String):undefined,limit:Math.min(PLUGIN_CODE_LIMITS.searchResults,Math.max(1,Number(args.limit)||100)),framework:args.framework===true,cursor:args.cursor??null});
case'disassemble':return c.code.disassemble(String(args.descriptor??''),args.method??null);
case'classInfo':return c.code.classInfo(String(args.descriptor??''));
case'decompile':return c.code.decompile(String(args.descriptor??''),args.method??null);
case'readFile':return c.code.readFile(String(args.path??''));
case'files':return c.code.files();
case'editFile':{
if(args.bytes!==undefined&&!(args.bytes instanceof Uint8Array))throw fail('bad-args','editFile(path, text | Uint8Array)');
if(args.bytes===undefined&&typeof args.text!=='string')throw fail('bad-args','editFile(path, text | Uint8Array)');
return c.code.editFile(String(args.path??''),args.bytes??args.text,owner);
}
case'revertFile':return c.code.revertFile(String(args.path??''),owner);
default:throw fail('bad-args',`Unknown lab.code operation: ${op.slice(0,40)}`);
}
},
async debug(plugin,args={}){
const c=controller(),op=String(args.op??''),owner=pluginOwner(plugin),thread=args.thread===undefined||args.thread===null?undefined:String(args.thread);
switch(op){
case'attach':return c.attach({suspend:args.suspend});
case'detach':{
await c.removeOwner(owner.id,{files:false});
if(!c.breakpoints().length&&c.attached)return c.detach();
return{detached:false,removed:true,note:'The breakpoints of the user or of others stay: the debugger stays attached for them.'};
}
case'state':return c.state();
case'setBreakpoint':return c.setBreakpoint(args.breakpoint??{},owner);
case'removeBreakpoint':return c.removeBreakpoint(String(args.id??''),owner);
case'enableBreakpoint':return c.enableBreakpoint(String(args.id??''),args.enabled!==false,owner);
case'breakpoints':return c.breakpoints({owner:args.all===true?null:owner});
case'pause':return c.command('pause',{thread});
case'resume':return c.command('resume',{thread});
case'step':return c.command('step',{thread,kind:['into','over','out'].includes(args.kind)?args.kind:'over',unit:args.unit==='instruction'?'instruction':'line',
...(Array.isArray(args.pcs)?{pcs:args.pcs.slice(0,65536).map(Number),method:args.method===undefined?undefined:String(args.method),...(Array.isArray(args.stops)?{stops:args.stops.slice(0,65536).map(Number)}:{})}:{})});
case'runTo':return c.command('run-to',{thread,...(args.method?{method:String(args.method),pc:Number(args.pc)}:{className:String(args.className??''),line:Number(args.line)})});
case'threads':return c.command('threads');
case'frames':return c.command('frames',{thread,start:args.start,count:Math.min(256,Math.max(1,Number(args.count)||64))});
case'locals':return c.command('locals',{thread,frame:Number(args.frame)||0});
case'evaluate':return c.command('evaluate',{thread,frame:Number(args.frame)||0,expression:String(args.expression??'')});
case'setLocal':return c.command('set-local',{thread,frame:Number(args.frame)||0,name:String(args.name??''),value:args.value});
case'inspect':return c.command('inspect',{handle:String(args.handle??''),options:args.options??{depth:1}});
case'wait':{const event=await c.waitForPause(Math.min(PLUGIN_CODE_LIMITS.waitMs,Math.max(0,Number(args.timeoutMs)||10000)),{current:args.current!==false});return event;}
default:throw fail('bad-args',`Unknown lab.debug operation: ${op.slice(0,40)}`);
}
},
};
}

}, new URL("./debugger-plugin-actions.js?v=c3cc2e934d2f", __base).href],
"smali-tools.js": [(__e, __r, __m) => {
__def(__e, { tokenizeSmaliLine: () => tokenizeSmaliLine, smaliReferences: () => smaliReferences, referenceAt: () => referenceAt, lineDiff: () => lineDiff });

const DIRECTIVE=/^\.[a-z-]+/,LABEL=/^:[\w$-]+/,REGISTER=/^[vp]\d+\b/,NUMBER=/^-?(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)[LlTtSsFfDd]?\b/;
const REF=/^(?:\[*L[^;\s(){},]+;)(?:->[^\s(:,]+(?:\([^)\s]*\)\[*(?:[ZBSCIJFDV]|L[^;\s]+;)|:\[*(?:[ZBSCIJFD]|L[^;\s]+;)))?/;
function tokenizeSmaliLine(line){
const out=[];let i=0,first=true;
const n=line.length;
while(i<n){
const c=line[i];
if(c===' '||c==='\t'){i++;continue;}
const rest=line.slice(i);
if(c==='#'){out.push([i,n,'comment']);break;}
if(c==='"'||c==="'"){let j=i+1;while(j<n&&line[j]!==c)j+=line[j]==='\\'?2:1;out.push([i,Math.min(n,j+1),'string']);i=j+1;first=false;continue;}
let m;
if((m=DIRECTIVE.exec(rest))){out.push([i,i+m[0].length,'keyword']);i+=m[0].length;first=false;continue;}
if((m=LABEL.exec(rest))){out.push([i,i+m[0].length,'label']);i+=m[0].length;first=false;continue;}
if((m=REF.exec(rest))){out.push([i,i+m[0].length,'ref']);i+=m[0].length;first=false;continue;}
if((m=REGISTER.exec(rest))){out.push([i,i+m[0].length,'reg']);i+=m[0].length;first=false;continue;}
if((m=NUMBER.exec(rest))){out.push([i,i+m[0].length,'number']);i+=m[0].length;first=false;continue;}
if('{}(),.=>@'.includes(c)||c==='-'){out.push([i,i+1,'punct']);i++;continue;}
const word=/^[\w/$<>.-]+/.exec(rest);
if(word){if(first)out.push([i,i+word[0].length,'key']);i+=word[0].length;first=false;continue;}
i++;
}
return out;
}
function smaliReferences(line){
const out=[];let quote=null;
for(let i=0;i<line.length;i++){
const c=line[i];
if(quote){if(c==='\\')i++;else if(c===quote)quote=null;continue;}
if(c==='"'||c==="'"){quote=c;continue;}
if(c==='#')break;
if(c!=='L'&&c!=='[')continue;
if(i>0&&/[\w/$]/.test(line[i-1]))continue;
const m=REF.exec(line.slice(i));if(!m)continue;
const text=m[0],arrow=text.indexOf('->'),classText=arrow<0?text:text.slice(0,arrow),dims=/^\[*/.exec(classText)[0].length;
const descriptor=classText.slice(dims);
if(arrow<0){out.push({start:i+dims,end:i+text.length,kind:'class',descriptor});i+=text.length-1;continue;}
out.push({start:i+dims,end:i+arrow,kind:'class',descriptor});
const member=text.slice(arrow+2),paren=member.indexOf('(');
if(paren>=0)out.push({start:i+arrow+2,end:i+text.length,kind:'method',descriptor,name:member.slice(0,paren),signature:member.slice(paren)});
else{const colon=member.indexOf(':');out.push({start:i+arrow+2,end:i+text.length,kind:'field',descriptor,name:member.slice(0,colon),type:member.slice(colon+1)});}
const tail=member.slice(paren>=0?paren:member.indexOf(':')+1),tailAt=i+arrow+2+(paren>=0?paren:member.indexOf(':')+1);
for(const t of tail.matchAll(/L[^;\s()]+;/g))out.push({start:tailAt+t.index,end:tailAt+t.index+t[0].length,kind:'class',descriptor:t[0]});
i+=text.length-1;
}
return out.sort((a,b)=>a.start-b.start||(b.end-b.start)-(a.end-a.start));
}
function referenceAt(line,col){
let best=null;
for(const ref of smaliReferences(line))if(col>=ref.start&&col<ref.end&&(!best||ref.end-ref.start<best.end-best.start))best=ref;
return best;
}
function lineDiff(a,b,{limit=2000}={}){
const x=String(a).split('\n'),y=String(b).split('\n'),out=[];
let head=0;while(head<x.length&&head<y.length&&x[head]===y[head])head++;
let tail=0;while(tail<x.length-head&&tail<y.length-head&&x[x.length-1-tail]===y[y.length-1-tail])tail++;
for(let i=0;i<head;i++)out.push({op:' ',text:x[i],a:i+1,b:i+1});
const xm=x.slice(head,x.length-tail),ym=y.slice(head,y.length-tail);
let truncated=false;
if(xm.length>limit||ym.length>limit){
truncated=true;
xm.forEach((text,i)=>out.push({op:'-',text,a:head+i+1,b:null}));
ym.forEach((text,i)=>out.push({op:'+',text,a:null,b:head+i+1}));
}else{
const n=xm.length,m=ym.length,table=new Uint32Array((n+1)*(m+1)),at=(i,j)=>i*(m+1)+j;
for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)table[at(i,j)]=xm[i]===ym[j]?table[at(i+1,j+1)]+1:Math.max(table[at(i+1,j)],table[at(i,j+1)]);
let i=0,j=0;
while(i<n||j<m){
if(i<n&&j<m&&xm[i]===ym[j]){out.push({op:' ',text:xm[i],a:head+i+1,b:head+j+1});i++;j++;}
else if(i<n&&(j>=m||table[at(i+1,j)]>=table[at(i,j+1)])){out.push({op:'-',text:xm[i],a:head+i+1,b:null});i++;}
else{out.push({op:'+',text:ym[j],a:null,b:head+j+1});j++;}
}
}
for(let k=tail;k>0;k--)out.push({op:' ',text:x[x.length-k],a:x.length-k+1,b:y.length-k+1});
out.truncated=truncated;
out.changes=out.filter(line=>line.op!==' ').length;
return out;
}

}, new URL("./smali-tools.js?v=c3cc2e934d2f", __base).href],
"code-panes.js": [(__e, __r, __m) => {
__def(__e, { PANES_KEY: () => PANES_KEY, MIN_LEFT: () => MIN_LEFT, MIN_RIGHT: () => MIN_RIGHT, MIN_CODE: () => MIN_CODE, STEP: () => STEP, clampPanes: () => clampPanes, createCodePanes: () => createCodePanes });

const PANES_KEY='apkweb.codePanes.v1';
const MIN_LEFT=160,MIN_RIGHT=220,MIN_CODE=280,STEP=16;
const readSaved=storage=>{try{const value=JSON.parse(storage?.getItem(PANES_KEY)??'null');return value&&typeof value==='object'?value:{};}catch{return{};}};
function clampPanes({left,right},total,withRight){
const r=withRight&&Number.isFinite(right)?Math.max(MIN_RIGHT,Math.min(right,total-MIN_CODE-MIN_LEFT)):null;
const l=Number.isFinite(left)?Math.max(MIN_LEFT,Math.min(left,total-MIN_CODE-(withRight?r??MIN_RIGHT:0))):null;
return{left:l,right:r};
}
function createCodePanes({body,side,doc=body.ownerDocument,win=doc?.defaultView??globalThis.window,storage=(()=>{try{return win?.localStorage??null;}catch{return null;}})()}){
let saved=readSaved(storage);
const handle=which=>{
const el=doc.createElement('div');
el.className=`cb-splitter cb-splitter-${which}`;el.tabIndex=0;
el.setAttribute('role','separator');el.setAttribute('aria-orientation','vertical');
el.setAttribute('aria-label',which==='left'?'Resize the list':'Resize the debugger');
el.title='Drag to resize · double-click: default width';
return el;
};
const left=handle('left'),right=handle('right');
const debuggerColumn=()=>[...body.children].find(child=>child.classList?.contains('dbg'))??null;
const columns=()=>{const text=win?.getComputedStyle?.(body)?.gridTemplateColumns??'';return text.trim()?text.trim().split(/\s+/).length:0;};
const save=()=>{try{storage?.setItem(PANES_KEY,JSON.stringify(saved));}catch{}};
function apply(){
const total=body.clientWidth||0,withRight=!!debuggerColumn()&&body.classList.contains('has-debugger');
const fit=total?clampPanes(saved,total,withRight):{left:saved.left??null,right:saved.right??null};
if(fit.left!==null)body.style.setProperty('--cb-left',`${Math.round(fit.left)}px`);else body.style.removeProperty('--cb-left');
if(fit.right!==null)body.style.setProperty('--cb-right',`${Math.round(fit.right)}px`);else body.style.removeProperty('--cb-right');
}
function place(){
const n=columns(),dbg=debuggerColumn();
left.hidden=n<2;right.hidden=!(n>=3&&dbg);
if(!left.hidden){left.style.left=`${side.offsetLeft+side.offsetWidth-4}px`;left.setAttribute('aria-valuenow',String(side.offsetWidth));}
if(!right.hidden){right.style.left=`${dbg.offsetLeft-4}px`;right.setAttribute('aria-valuenow',String(dbg.offsetWidth));}
}
function refresh(){if(!left.isConnected)body.append(left,right);apply();place();}
function set(which,width){
saved={...saved,[which]:width};
const total=body.clientWidth,fit=total?clampPanes(saved,total,!!debuggerColumn()&&body.classList.contains('has-debugger')):null;
if(fit?.[which]!==null&&fit?.[which]!==undefined)saved={...saved,[which]:Math.round(fit[which])};
save();apply();place();
}
function reset(which=null){if(which){const{[which]:_,...rest}=saved;saved=rest;}else saved={};save();apply();place();}
const current=which=>which==='left'?side.offsetWidth:debuggerColumn()?.offsetWidth??MIN_RIGHT;
for(const[el,which]of[[left,'left'],[right,'right']]){
el.addEventListener('pointerdown',event=>{
if(event.button!==0)return;event.preventDefault();
const startX=event.clientX,start=current(which);
el.setPointerCapture?.(event.pointerId);el.classList.add('is-dragging');doc.body?.classList?.add('cb-resizing');
const move=e=>set(which,which==='left'?start+(e.clientX-startX):start-(e.clientX-startX));
const up=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.classList.remove('is-dragging');doc.body?.classList?.remove('cb-resizing');};
el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
});
el.addEventListener('dblclick',()=>reset(which));
el.addEventListener('keydown',event=>{
const grow=which==='left'?1:-1;
if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();set(which,current(which)+(event.key==='ArrowRight'?STEP:-STEP)*grow*(event.shiftKey?4:1));}
else if(event.key==='Home'){event.preventDefault();reset(which);}
});
}
const ResizeObs=win?.ResizeObserver,MutationObs=win?.MutationObserver;
const resized=ResizeObs?new ResizeObs(()=>{apply();place();}):null;resized?.observe(body);resized?.observe(side);
const mutated=MutationObs?new MutationObs(()=>{const dbg=debuggerColumn();if(dbg&&resized)resized.observe(dbg);refresh();}):null;
mutated?.observe(body,{childList:true,attributes:true,attributeFilter:['class']});
refresh();
return{refresh,reset,widths:()=>({...saved}),elements:{left,right},dispose(){resized?.disconnect();mutated?.disconnect();left.remove();right.remove();}};
}

}, new URL("./code-panes.js?v=c3cc2e934d2f", __base).href],
});
