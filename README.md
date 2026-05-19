# Next.js SEO Template

Template per siti SEO di business locali. Stack: Next.js 15 App Router, TypeScript, Tailwind CSS, output statico (SSG), deploy su Vercel.

Ogni pagina è pre-renderizzata a HTML al build time — `view-source` mostra il contenuto completo, sitemap e schema JSON-LD inclusi.

---

## Come si usa

**Leggi `SETUP.md`** — guida passo-passo per adattare il template a un nuovo cliente in 30-60 minuti.

In sintesi:
1. Clona il repo
2. Compila `lib/business.ts` con i dati reali del business
3. Compila i file `references/` con la voce del titolare
4. Carica i CSV delle keyword (Ahrefs o SEMrush)
5. `npm run dev` per verificare
6. Usa `/blog` e `/service` in Claude Code per generare contenuti

---

## Stack

| Layer | Scelta |
|-------|--------|
| Language | TypeScript |
| Framework | Next.js 15 (App Router) |
| Rendering | `output: 'export'` — SSG completo |
| Styling | Tailwind CSS |
| Immagini | Pexels API al build time |
| Hosting | Vercel |
| Contenuti | File `.ts` flat — no database |

---

## Struttura chiave

```
lib/business.ts          ← dati aziendali (unica source of truth)
references/              ← voce, umorismo, numeri, storie, opinioni del titolare
keywords.csv             ← keyword informazionali per blog
Service-keywords.csv     ← keyword commerciali per landing page
.claude/skills/blog/     ← skill /blog per generare post end-to-end
.claude/skills/service/  ← skill /service per generare landing page
app/v4/page.tsx          ← template di riferimento: landing page locale
app/v5/page.tsx          ← template di riferimento: blog post con on-page SEO
on-page-seo.md           ← checklist SEO 80+ voci
```

---

## Comandi

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # export statico in out/
node scripts/fetch-pexels.mjs  # scarica immagini (richiede PEXEL_API in .env.local)
```

---

## Skills Claude Code

Una volta configurato il progetto, genera contenuti con:

```
/blog      → blog post end-to-end (keyword → SERP research → immagini → contenuto → route → build)
/service   → landing page locale (keyword → NAP locale → testimonianze → immagini → route → build)
```

---

## Variabili d'ambiente

Copia `.env.example` in `.env.local`:

```
PEXEL_API=your_pexels_api_key
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

Basato su [SEO_brief](https://github.com/jonocatliff/SEO_brief) di jonocatliff.
