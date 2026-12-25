// Draws a 1200x630 share card. Text becomes vector paths, so CI needs no installed fonts.
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

const font = async (name: string, family: string, weight: 500 | 800) => ({
  name, weight, style: 'normal' as const,
  data: await readFile(`node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`),
});
const fonts = Promise.all([font('Unbounded', 'unbounded', 800), font('Manrope', 'manrope', 500)]);
const el = (style: object, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export async function card(o: { title: string; lines: string; label: string; color: string; photo?: string }) {
  const width = o.photo ? 700 : 1200;
  const text = el(
    { width: width - 128, height: 502, flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: '#0e0d12', color: '#f6f3ee', fontFamily: 'Manrope' },
    [
      el({ alignSelf: 'flex-start', background: o.color, color: '#14121c', padding: '6px 20px', borderRadius: 10, fontSize: 28 }, o.label),
      el({ flexDirection: 'column' }, [
        el({ fontFamily: 'Unbounded', fontSize: o.title.length > 28 ? 44 : 60, lineHeight: 1.15, marginBottom: 24 }, o.title),
        el({ fontSize: 28, lineHeight: 1.5, color: '#aaa7b6', whiteSpace: 'pre-wrap' }, o.lines),
      ]),
      el({ fontSize: 24, borderTop: `4px solid ${o.color}`, paddingTop: 20 }, 'Garv Agarwal'),
    ],
  );
  const svg = await satori(text as any, { width, height: 630, fonts: await fonts });
  let img = sharp(Buffer.from(svg));
  if (o.photo) {
    const right = await sharp(o.photo).resize(500, 630, { fit: 'cover', position: 'attention' }).toBuffer();
    const left = await img.png().toBuffer();
    img = sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0e0d12' } })
      .composite([{ input: left, left: 0, top: 0 }, { input: right, left: 700, top: 0 }]);
  }
  return new Response(new Uint8Array(await img.png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
}
