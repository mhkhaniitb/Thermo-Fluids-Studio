const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'shared','catalogue.js'),'utf8'),ctx);
ctx.rows=JSON.parse(fs.readFileSync(path.join(root,'games.json'),'utf8'));const run=s=>vm.runInContext(s,ctx);
run('validateRegistry(rows)');
for(const g of ctx.rows)if(g.status==='available'){assert(fs.existsSync(path.join(root,g.file)));if(g.scorm)assert(fs.existsSync(path.join(root,g.scorm)))}
assert.equal(run('orderGames([{id:"HT-G02",domain:"heat-transfer",category:"concepts",order:10},{id:"HT-G01.2",domain:"heat-transfer",category:"concepts",order:5},{id:"HT-G01.1",domain:"heat-transfer",category:"concepts",order:5}],"heat-transfer","concepts").map(x=>x.id).join(",")'),'HT-G01.1,HT-G01.2,HT-G02');
assert.throws(()=>run('validateRegistry([...rows,rows[0]])'));
assert.throws(()=>run('validateRegistry([{...rows.find(g=>g.status==="available"),file:"heat-transfer/concepts/../bad.html"}])'));
assert.throws(()=>run('validateRegistry([{...rows.find(g=>g.status==="available"),file:""}])'));
console.log('Game registry, released paths, stable ordering and unsafe path rejection passed.');
