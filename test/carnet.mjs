// Carnet de Néo : l'observateur note les premières fois (datées, une seule fois chacune), sans toucher au cerveau,
// et le carnet survit à une sauvegarde puis une reprise.
import {boot} from './harness.mjs';
const {run}=boot();
run(`onmessage({data:{type:'house',geometry:__house}});onmessage({data:{type:'restore',state:null}});`);
run(`for(const r of records)r.mastered=true;skill=4;records[4].champions=[{valid:true,policy:Array(64).fill(.5),start:null}];`);
const avant=run(`JSON.stringify(Brain.save())`);
run(`snapshot();`);
const memeCerveau=run(`JSON.stringify(Brain.save())`)===avant;
run(`for(let i=0;i<120*2400;i++){ticks++;experience();if(i%36===0)snapshot();}`);
const c=JSON.parse(run(`JSON.stringify(carnet)`));
const cles=new Set(c.map(e=>e.cle));
const dates=c.every(e=>e.t===null||Number.isFinite(e.t));
const sauve=run(`JSON.stringify(save().carnet.length)`);
const s=run(`JSON.stringify(save())`);
const b=boot();b.run(`onmessage({data:{type:'house',geometry:__house}});onmessage({data:{type:'restore',state:${s}}});snapshot();`);
const repris=+b.run(`carnet.length`);
console.log(c.length+" premières fois · ex. : "+c.slice(0,6).map(e=>e.texte).join(" | "));
const ok=memeCerveau&&c.length>=5&&cles.size===c.length&&dates&&repris>=+sauve;
console.log(ok?'OK carnet':'ECHEC carnet');
process.exit(ok?0:1);
