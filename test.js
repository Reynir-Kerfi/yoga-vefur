// Sannreynir gögnin: allar stöður hafa texta, mynd og video og allir tímar vísa á stöður sem eru til.
const fs=require('fs'),assert=require('assert');
const {P,V,C}=new Function(fs.readFileSync(__dirname+'/data.js','utf8')+';return {P:POSES,V:VIDEO,C:CLASSES}')();
for(const [i,p] of Object.entries(P)){for(const x of ['k','is','en','s','g','v','e'])assert(p[x],i+' vantar '+x);assert(/^[a-z0-9-]+$/.test(i)&&!i.includes('--'),i);assert(p.m.h&&p.m.t&&p.m.l,i+' vantar mynd');assert(V[i]&&/^[\w-]{11}$/.test(V[i][0]),i+' vantar video')}
for(const i in V)assert(P[i],'óþekkt staða í VIDEO: '+i);
assert.equal(new Set(C.map(c=>c.id)).size,C.length);
for(const c of C){assert(/^[\w-]{11}$/.test(c.yt),c.id);assert(c.st.length&&new Set(c.st).size===c.st.length,c.id);for(const s of c.st)assert(P[s],c.id+' vísar á '+s)}
console.log(`Í lagi: ${Object.keys(P).length} stöður, ${C.length} tímar`);
