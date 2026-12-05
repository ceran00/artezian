import { chromium } from 'playwright';
import fs from 'fs';
const URL = 'https://artezian.vercel.app/';
fs.mkdirSync('out', { recursive: true }); // log.txt tee ile yazılır
const sleep = ms => new Promise(r => setTimeout(r, ms));
const settle = async (page, extra = 2500) => { try { await page.waitForLoadState('networkidle', { timeout: 20000 }); } catch {} await sleep(extra); };
// tema galerisindeki / sanatçı eserlerindeki görsellerin yüklenmesini bekle
const waitImgs = async page => {
  for (let i = 0; i < 40; i++) {
    const pending = await page.evaluate(async () => {
      if (document.body.innerText.includes('yükleniyor')) return 1;
      const urls = [...document.querySelectorAll('#pbody [style*="background-image"]')].map(e => (e.style.backgroundImage.match(/url\("?(.*?)"?\)/) || [])[1]).filter(Boolean);
      const imgs = [...document.querySelectorAll('#pbody img')].filter(i => i.src && i.style.display !== 'none');
      const res = await Promise.all(urls.map(u => new Promise(r => { const im = new Image(); im.onload = () => r(0); im.onerror = () => r(0); im.src = u; })));
      return imgs.filter(i => !i.complete).length + res.reduce((a, b) => a + b, 0);
    });
    if (!pending) break; await sleep(500);
  }
  await settle(page, 1500);
};
const shot = async (page, name) => { await page.screenshot({ path: `out/${name}.png` }); console.log('ok', name); };
const minPanel = `panel.classList.add('min');document.querySelector('#pToggle').textContent='▴';`;

const browser = await chromium.launch();
// ---------- masaüstü, açık tema ----------
const d = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'tr-TR' });
const page = await d.newPage();
page.on('pageerror', e => console.log('pageerror', e.message));
await page.goto(URL); await settle(page);
console.log('sayilar', await page.evaluate(() => JSON.stringify({ akim: M.length, kisi: A.length, sanatci: A.filter(a => !a.x).length, tema: T.length, istanbul: TB.istanbul.works.map(w => w.a.n + ' ' + w.y) })));

// 01 genel bakış
await page.evaluate(`ppy=2.5;render();scroller.scrollLeft=0;scroller.scrollTop=0;${minPanel}`); await sleep(800);
await shot(page, '01-genel-bakis');

// 02 Caravaggio paneli
await page.evaluate(`ppy=13.76;render();selectA(AB.caravaggio);scroller.scrollLeft=X(1550)-112;scroller.scrollTop=AB.caravaggio.y-100;`);
await waitImgs(page); await shot(page, '02-sanatci-caravaggio');

// 04 ilişki ağı (aynı seçim, panel kapalı, aşağıdaki Lastman ve Rembrandt da görünsün)
await page.evaluate(`${minPanel}scroller.scrollTop=AB.caravaggio.y-100;`); await sleep(800);
await shot(page, '04-iliski-agi');

// gönderi 3: aynı yer, aynı zaman (ilişkiler kapalı, Arcimboldo kesişimi)
await page.evaluate(`document.querySelector('#tRel').checked=false;selectA(AB.caravaggio);${minPanel}hoverCol=AB.arcimboldo;drawSel();scroller.scrollLeft=X(1525)-78;scroller.scrollTop=AB.caravaggio.y-125;`); await sleep(1000);
await shot(page, 'gonderi-3-ayni-yer-ayni-zaman');
await page.evaluate(`document.querySelector('#tRel').checked=true;hoverCol=null;clearSel();intro();`);

// 03 İstanbul teması
await page.evaluate(`ppy=9;render();selectT(TB.istanbul);`); await sleep(1500);
await waitImgs(page);
await page.evaluate(`panel.scrollTop=document.querySelector('.twork').offsetTop-16;`); await sleep(500);
await shot(page, '03-tema-istanbul');

// gönderi 4: İstanbul, geniş panel (galerinin tamamı)
await page.evaluate(`panel.style.height='64vh';panel.scrollTop=0;selectT(TB.istanbul);`); await sleep(1500);
await waitImgs(page); await shot(page, 'gonderi-4-tema-istanbul');
await page.evaluate(`panel.style.height='';clearSel();intro();`);

// gönderi 2: akımlar (Empresyonizm)
await page.evaluate(`ppy=7;render();selectM(MB.empresyonizm);scroller.scrollLeft=X(MB.empresyonizm.x1)-200;scroller.scrollTop=MB.empresyonizm.y-60;`);
await settle(page); await shot(page, 'gonderi-2-akimlar');

// gönderi 5: Türk sanatı
await page.evaluate(`ppy=5.5;render();selectM(MB.turk);scroller.scrollLeft=X(MB.turk.x1)-260;scroller.scrollTop=MB.turk.y-60;`);
await settle(page); await shot(page, 'gonderi-5-turk-sanati');

// yedek: koyu tema masaüstü genel bakış
await page.evaluate(`clearSel();intro();setTheme('dark',false);ppy=2.5;render();scroller.scrollLeft=0;scroller.scrollTop=0;${minPanel}`); await sleep(1000);
await shot(page, 'yedek-genel-bakis-koyu');
await d.close();

// ---------- mobil, koyu tema ----------
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: 'dark', locale: 'tr-TR',
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
const mp = await m.newPage();
await mp.goto(URL); await settle(mp);
await mp.evaluate(`scroller.scrollLeft=X(1480);scroller.scrollTop=0;`); await sleep(800);
await shot(mp, '05-mobil');
await mp.evaluate(`selectT(TB.napoleon);`); await sleep(1500);
await waitImgs(mp); await shot(mp, '06-mobil-tema');
await mp.evaluate(`clearSel();selectA(AB.caravaggio,true);`); await sleep(1500);
await waitImgs(mp); await shot(mp, 'yedek-mobil-caravaggio');
await browser.close();
