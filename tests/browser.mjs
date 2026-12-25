import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,join,sep} from 'node:path';
const root=resolve('.'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep)&&p!==root){res.writeHead(403);return res.end()}if(!extname(p))p=join(p,'index.html');res.writeHead(200,{'content-type':mime[extname(p)]||'application/octet-stream'});res.end(await readFile(p))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
let b;try{b=await chromium.launch({headless:true});for(let width of [930,390,320])for(let reducedMotion of ['no-preference','reduce']){
 let page=await b.newPage({viewport:{width,height:900},reducedMotion}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url,{waitUntil:'networkidle'});
 let seam=page.locator('bias-seam-allowance');await seam.getByRole('radio',{name:'Size L',exact:true}).click();await seam.getByRole('slider',{name:'Seam allowance'}).press('End');assert.deepEqual(await seam.evaluate(e=>e.value),{size:'L',allowance:2.5});await seam.getByRole('slider').press('ArrowLeft');assert.equal(await seam.evaluate(e=>e.value.allowance),2.4);
 let fabric=page.locator('bias-fabric-selector');await fabric.getByRole('radio',{name:'Indigo linen'}).click();assert.equal(await fabric.evaluate(e=>e.value),'indigo');await fabric.getByRole('radio',{name:'Indigo linen'}).press('ArrowRight');assert.equal(await fabric.evaluate(e=>e.value),'rose');
 let fold=page.locator('bias-pattern-fold');await fold.getByRole('switch',{name:'Fold pattern'}).click();await fold.getByRole('checkbox',{name:'Grainline'}).click();assert.deepEqual(await fold.evaluate(e=>e.value),{folded:true,stitch:false,grain:true});await fold.getByRole('switch').press('Space');assert.equal(await fold.evaluate(e=>e.value.folded),false);
 await page.locator('#search').fill('seam allowance');assert.equal(await page.locator('.entry:visible').count(),1);await page.locator('#reset').click();assert.equal(await page.locator('.entry:visible').count(),8);

 let angle=page.locator('bias-angle');await angle.getByRole('button',{name:'90°',exact:true}).click();assert.equal(await angle.evaluate(e=>e.value),90);await angle.getByRole('slider').press('ArrowLeft');assert.equal(await angle.evaluate(e=>e.value),89);
 let grain=page.locator('bias-grainline-compass');await grain.getByRole('radio',{name:'Weft',exact:true}).click();assert.equal(await grain.evaluate(e=>e.value),'weft');await grain.getByRole('radio',{name:'Weft',exact:true}).press('ArrowRight');assert.equal(await grain.evaluate(e=>e.value),'bias');
 let spacing=page.locator('bias-button-spacing');await spacing.getByRole('spinbutton',{name:'Button count'}).fill('7');await spacing.getByRole('spinbutton',{name:'Button count'}).press('Tab');assert.equal(await spacing.evaluate(e=>e.value.gap),4);assert.deepEqual(await spacing.evaluate(e=>e.value.positions),[0,4,8,12,16,20,24]);
 let mirror=page.locator('bias-pattern-mirror');await mirror.getByRole('switch').click();assert.equal(await mirror.evaluate(e=>e.value),'right');await mirror.getByRole('switch').press('Space');assert.equal(await mirror.evaluate(e=>e.value),'left');
 let pocket=page.locator('bias-pocket-placement');await pocket.getByRole('button',{name:'Move pocket with arrow keys'}).press('ArrowRight');assert.deepEqual(await pocket.evaluate(e=>e.value),[51,50]);await pocket.getByRole('slider',{name:'Pocket horizontal'}).press('End');assert.deepEqual(await pocket.evaluate(e=>e.value),[80,50]);await pocket.getByRole('slider',{name:'Pocket vertical'}).press('Home');assert.deepEqual(await pocket.evaluate(e=>e.value),[80,22]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 await page.goto(url+'/seam-allowance/');await page.getByRole('radio',{name:'Size XL'}).click();assert.deepEqual(JSON.parse(await page.locator('form').evaluate(f=>new FormData(f).get('seam-allowance'))),{size:'XL',allowance:1.5});await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(JSON.parse(await page.locator('form').evaluate(f=>new FormData(f).get('seam-allowance'))),{size:'M',allowance:1.5});
 await page.close();console.log('PASS',width,reducedMotion);
}}finally{await b?.close();server.close()}
