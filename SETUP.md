# SETUP — Come adattare questo template

Segui questi passaggi nell'ordine. 30-60 minuti di setup, poi il sito genera da solo.

---

## Passo 1 — Clona il template

```bash
git clone https://github.com/saff-it/nextjs-seo-template.git nome-progetto
cd nome-progetto
npm install
```

---

## Passo 2 — Dati aziendali (obbligatorio prima di qualsiasi altra cosa)

Apri **`lib/business.ts`** e sostituisci tutti i placeholder con i dati reali:

- `name` — nome del business
- `legalName` — ragione sociale
- `tagline` — tagline breve
- `description` — descrizione 1-2 frasi per i meta tag
- `founded` — anno fondazione
- `jobsCompleted` — lavori completati (numero reale)
- `licenseNumber` — numero licenza/patentino
- `address` — indirizzo fisico completo
- `phone` + `phoneE164` — telefono in formato locale e E.164
- `email` — email contatto
- `hours` — orari
- `serviceAreas` — lista suburb/città servite
- `socials` — link social reali
- `review` — rating e numero recensioni Google reali
- `siteUrl` — dominio definitivo del sito

---

## Passo 3 — File references/ (la voce del titolare)

Questi file sono ciò che rende il contenuto AI impossibile da distinguere da quello scritto a mano.
Compila ogni file parlando con il titolare o leggendo i suoi messaggi/email passati.

| File | Tempo stimato | Cosa ti serve |
|------|--------------|---------------|
| `references/voice.md` | 20 min | Una chiacchierata con il titolare |
| `references/humour.md` | 10 min | Come parla? Fa battute? |
| `references/stats.md` | 15 min | Listino prezzi, dati Google, anni attività |
| `references/stories.md` | 20 min | "Raccontami un lavoro che ricordi bene" |
| `references/opinions.md` | 15 min | "Cosa fanno di sbagliato i tuoi concorrenti?" |

---

## Passo 4 — Keyword research

Sostituisci i CSV con quelli del nuovo cliente:

- **`keywords.csv`** — keyword informazionali (intent: Informational) per blog post.
  Colonne: `Keyword,Volume,KD,Intent,SERP Features`
- **`Service-keywords.csv`** — keyword commerciali (città+servizio) per landing page.
  Colonne: `Keyword,Volume,KD,CPC (USD),Intent`

Formato consigliato: export da Ahrefs o SEMrush.

---

## Passo 5 — Pexels API

1. Crea account su [pexels.com/api](https://www.pexels.com/api/)
2. Copia il tuo API key
3. Crea `.env.local` nella root:

```
PEXEL_API=your_api_key_here
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## Passo 6 — Personalizza il sito base

Aggiorna le pagine di base con i contenuti del cliente:

- `app/page.tsx` — homepage (hero, servizi, testimonianze)
- `components/home/Hero.tsx` — titolo e sottotitolo hero
- `components/home/ServiceAreas.tsx` — aree servite
- `components/home/Testimonials.tsx` — testimonianze reali

---

## Passo 7 — Prima build

```bash
npm run build
```

Ogni route deve mostrare `○ (Static)`. Se qualcosa fallisce, correggi prima di andare avanti.

---

## Passo 8 — Genera contenuti con le skill

Da Claude Code, nella cartella del progetto:

```
/blog          → genera un blog post (sceglie keyword automaticamente)
/service       → genera una landing page locale (sceglie keyword automaticamente)
```

Ogni skill legge i `references/` che hai compilato e produce contenuto in voice.

---

## Passo 9 — Deploy su Vercel

```bash
vercel --prod
```

Poi manualmente su Google Search Console:
1. Verifica proprietà sito
2. Invia sitemap: `https://yourdomain.com/sitemap.xml`

---

## File da NON modificare

Questi sono i template di riferimento che le skill usano come base. Copiano da loro, non li modificano.

- `app/v4/page.tsx` — template landing page locale
- `app/v5/page.tsx` — template blog post con on-page SEO
- `content/blog-voiced.ts` — shape del contenuto blog
- `content/landing-baldwin-park.ts` — shape del contenuto landing
- `on-page-seo.md` — checklist SEO (non toccare)

---

## Riepilogo file da personalizzare

```
lib/business.ts          ← PRIMA COSA
references/voice.md      ← prima di generare contenuti
references/humour.md     ← prima di generare contenuti
references/stats.md      ← prima di generare contenuti
references/stories.md    ← prima di generare contenuti
references/opinions.md   ← prima di generare contenuti
keywords.csv             ← sostituisci con keyword research del cliente
Service-keywords.csv     ← sostituisci con keyword research del cliente
.env.local               ← PEXEL_API + NEXT_PUBLIC_SITE_URL
app/page.tsx             ← homepage del cliente
```
