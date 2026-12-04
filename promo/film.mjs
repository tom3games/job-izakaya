import '../mute-auto.mjs'   // ブラウザでは音を出さない。音は記録して後から重ねる
// X 用の動画。縦で字幕なしに撮り、_shared/promo-landscape.mjs で横長（1920x1080）に組む。node promo/film.mjs
// 筋: 注文が一瞬だけ出る → カウンターでトレーに → 一輪車で運ぶ → 早送りで忙しい時間 → 満杯のトレーで転倒 → 給料明細
// 遊びは検査用の bot.js（ゲームのファイルは変えない・配信の写しに読み込ませるだけ）
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { serve, open, Recorder, mix, encode, inspect, stills } from '../../_shared/promo-film.mjs'
import { landscape } from '../../_shared/promo-landscape.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const SEED = +(process.env.SEED || 21)
const TMP = process.env.FRAMES || join(tmpdir(), 'izakaya-frames-' + Date.now()); mkdirSync(TMP, { recursive: true })
const OUT_DIR = join(homedir(), 'Desktop/バカゲー動画'); mkdirSync(OUT_DIR, { recursive: true })

const srv = await serve(ROOT)
const { b, p, errs } = await open({ chromium, port: srv.port, path: '/', ready: '__izReady' })
await p.waitForFunction(() => IZ.charsReady, null, { timeout: 60000 })
await p.addScriptTag({ content: readFileSync(join(ROOT, 'bot.js'), 'utf8') })
await p.evaluate(() => {
  const F = window.__film; F.hookSnd(); F.on()
  F.botOn = false; F.botO = { jump: true }
})
const tick = (F, a) => {
  if (F.botOn && IZ.S.mode === 'play') IZBot.tick(F.botO)
  if (F.cid !== a.id) { F.cid = a.id; F.cn = 0 } F.cn++
  const S = IZ.S
  return !!(0, eval)('(function(S,F){const N=n=>F.cn>=n;return ' + a.cond + '})')(S, F)
}
const rec = new Recorder(p, TMP)
const segs = []; let sid = 0
const seg = async (name, cond, o = {}) => { const id = ++sid; const t0 = rec.sec; await rec.run(tick, { max: 30 * (o.max || 60), ff: !!o.ff, arg: { cond, id } }); segs.push([name, o.ff ? 'ff' : 'rec', +t0.toFixed(2), +rec.sec.toFixed(2)]); console.log(name, rec.sec.toFixed(2), await p.evaluate(() => JSON.stringify({ m: IZ.S.mode, t: +IZ.S.t.toFixed(1), tray: IZ.S.tray.length, falls: IZ.S.falls }))) }

await seg('タイトル', 'N(40)', { max: 3 })
await p.evaluate(s => { IZ.dbg.start(s); window.__film.botOn = true }, SEED)
await seg('最初の注文', 'S.orders.length && S.tray.length && N(10)', { max: 25 })
await seg('運ぶ', '!S.orders.length && N(30)', { max: 20 })
await seg('ff 忙しい時間まで', 'S.t > 95 && S.tray.length >= 3', { ff: true, max: 200 })
await seg('満杯で運ぶ', 'N(120)', { max: 6 })
await p.evaluate(() => { IZ.dbg.fall() })
await seg('転倒', 'N(110)', { max: 6 })
await p.evaluate(() => { window.__film.botOn = true })
await seg('ff 閉店まで', "S.mode !== 'play'", { ff: true, max: 400 })
await seg('給料明細', "S.mode === 'result' && N(170)", { max: 15 })
console.log(JSON.stringify(segs), errs.slice(0, 3))
writeFileSync(join(TMP, 'segs.json'), JSON.stringify(segs))
const log = await p.evaluate(() => ({ rec: window.__film.rec, gains: window.__film.gains, res: IZ.state().result }))
console.log(JSON.stringify(log.res))
await b.close(); srv.close()

const dur = rec.sec, wav = join(TMP, 'mix.wav'), portrait = join(TMP, 'portrait.mp4')
mix({ rec: log.rec, gains: log.gains, dur, root: ROOT, out: wav })
encode({ frames: TMP, wav, out: portrait })
const at = n => segs.find(s => s[0] === n)
const caps = [
  [0, at('最初の注文')[2] + 1.5, 'ホール係は', 'なぜか一輪車'],
  [at('最初の注文')[2] + 1.5, at('運ぶ')[2], '注文は一瞬だけ', '覚えてトレーへ'],
  [at('運ぶ')[2], at('満杯で運ぶ')[2], 'ふらつきながら', '席まで運ぶ'],
  [at('満杯で運ぶ')[2], at('転倒')[2], '忙しくなると', 'トレーは満杯'],
  [at('転倒')[2], at('給料明細')[2], 'バランスを崩すと', '全部割れる'],
  [at('給料明細')[2], dur, '最後は', '給料明細で精算'],
]
const theme = { font: "'Zen Kaku Gothic New'", fontUrl: 'https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@700;900&display=swap', accent: '#e0483a', ink: '#2a1a12', paper: '#fff6e8' }
const r = await landscape({ chromium, src: portrait, out: join(OUT_DIR, 'job-izakaya-x-1920x1080.mp4'), series: '1日だけ職場体験', title: ['居酒屋', 'ホール'], caps, url: 'tom3games.com/play/job-izakaya/', theme })
console.log(JSON.stringify({ ...r, info: inspect(r.out), stills: stills(r.out, [1, 4, 8, 12, 16, 20, 24, dur - 1], join(TMP, 'still')) }, null, 1))
