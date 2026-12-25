// Run with node test.cjs from the repository root
const fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={};
const document={getElementById(id){
 if(['filter','comments'].includes(id)&&!elements.view?.innerHTML?.includes('id="filter"'))return null;
 return elements[id]??={replaceChildren(){},close(){},value:'-1'}
},querySelectorAll(){return []}};
class Option{}
function test(){
 const all=Object.values(demo);
 assert.equal(all.length,4);
 for(const [i,s] of all.entries()){
  current=i;
  for(page=0;page<3;page++){
   render();
   assert(!/NaN|undefined|Infinity/.test($('view').innerHTML));
   assert.equal($('view').innerHTML.includes('Идёт накопление выборки'),i===3)
  }
  const m=metrics(s);
  assert.deepEqual([m.hi,m.cr,m.a].map(fmt),[
   ['35,6%','68,9%','51,6%'],['47,9%','68,8%','69,7%'],
   ['59,6%','73,1%','81,6%'],['61,1%','77,8%','78,6%']][i]);
  const rows=modules(s);
  for(const x of rows){
   assert.equal(x.n,x.m.started-x.m.paused);
   assert(Math.abs(x.values[0]+x.values[1]+percent(x.m.passed,x.n)-100)<1e-7)
  }
  let report;
  save=(name,text)=>{report=text};
  $('report').onclick();
  assert(report&&!/NaN|undefined|Infinity/.test(report));
  console.log(s.id,diagnosis(s)[0],rows.map(x=>x.level))
 }
 assert.equal(modules(all[1])[3].valid,false);
 assert.equal(enough(15,30),true);assert.equal(enough(15,31),false);
 assert.equal(zone(65,65,55),'good');assert.equal(risk(15,10,15),'warn');
 const s=structuredClone(all[0]);
 s.modules[0].name='<img src=x>';
 start({test:s});
 assert(!learning(s,modules(s)).includes('<img'));
 s.finished=0;s.passed_task=0;s.attempted_task=0;s.nps_respondents=0;
 start({test:s});assert.equal(metrics(s).a,null);
 s.modules[0].passed++;
 assert.throws(()=>validate({test:s}),/сумму/);
 assert.throws(()=>validate({}));
 assert.throws(()=>validate({test:{...s,finished:200}}));
 start(JSON.parse(JSON.stringify(demo)));
 assert.equal(current,0)
}
new Function('document','Option','assert',code+'\n('+test.toString()+')()')(document,Option,assert);
