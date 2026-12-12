import * as espree from 'espree';
import fs from 'fs';
const file=process.argv[2], names=new Set(process.argv.slice(3));
let s=fs.readFileSync(file,'utf8');
const ast=espree.parse(s,{ecmaVersion:2022,sourceType:'module',range:true});
const cuts=[];
(function walk(n){ if(!n||typeof n.type!=='string')return;
  if(n.type==='FunctionDeclaration'&&names.has(n.id.name)){cuts.push(n.range);return;}
  if(n.type==='VariableDeclaration'&&n.declarations.every(d=>d.id.type==='Identifier'&&names.has(d.id.name))){cuts.push(n.range);return;}
  for(const k in n){ if(k==='parent')continue; const v=n[k]; if(Array.isArray(v))v.forEach(walk); else if(v&&typeof v.type==='string')walk(v); } })(ast);
cuts.sort((a,b)=>b[0]-a[0]); for(const [a,b] of cuts){ s=s.slice(0,a)+s.slice(b); }
fs.writeFileSync(file,s); console.log('removed',cuts.length);
