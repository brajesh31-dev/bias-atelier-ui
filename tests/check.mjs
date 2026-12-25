import {readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
let root=JSON.parse(await readFile('package.json')),dirs=Object.keys(root.exports).map(x=>x.slice(2)),art=0;
for(let d of dirs){let p=JSON.parse(await readFile(d+'/package.json'));assert.equal(p.name,'@brajesh31-dev/'+(d==='bias-angle'?d:'bias-'+d));for(let f of [d+'.js',d+'.css','index.html','demo.css','README.md','LICENSE','NOTICE.md'])assert.ok((await stat(d+'/'+f)).size>0);execFileSync(process.execPath,['--check',d+'/'+d+'.js']);for(let f of await readdir(d+'/art')){let b=await readFile(d+'/art/'+f);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');art++}}
assert.equal(dirs.length,38);assert.equal(art,131);execFileSync(process.execPath,['--check','gallery.js']);execFileSync(process.execPath,['--check','tests/browser.mjs']);console.log(dirs.length+' original interactive components; '+art+' WebPs verified.')
