# Handleiding: Galactic Miniatures online zetten en zelf beheren

Stap voor stap, zonder technische kennis. Bijna alles is gratis; alleen de domeinnaam kost ongeveer € 5–15 per jaar.

---

## Overzicht: wat heb je nodig?

| Wat | Waarvoor | Kosten | Waar |
|---|---|---|---|
| **GitHub-account** | De "kluis" waar de sitebestanden in staan, en waar je ze aanpast | Gratis | github.com |
| **Netlify-account** | Zet de site online (hosting), automatisch bij elke wijziging | Gratis | netlify.com |
| **Domeinnaam** | Je eigen adres, bv. `galacticminiatures.nl` | ± € 5–15 per jaar | bv. TransIP, Versio, Cloudflare |
| **Web3Forms** | Laat het contactformulier berichten naar je mail sturen | Gratis (250 berichten/maand) | web3forms.com |
| **ImprovMX** (optioneel) | Mail op je eigen domein, bv. `info@galacticminiatures.nl`, doorsturen naar je gewone mailbox | Gratis | improvmx.com |

**Belangrijk:** maak alle accounts aan op **jouw eigen e-mailadres**. Dan is de site echt van jou.

Hoe het samenwerkt:

```
Jij past iets aan op GitHub  →  Netlify ziet het  →  binnen ± 1 minuut staat het online op jouw domein
```

---

## Stap 1 – De bestanden ontvangen

Je krijgt van Marco een zip-bestand met:

- `index.html` – de Nederlandse pagina (alle teksten)
- map `en/` met `index.html` – de Engelse pagina
- `style.css` – opmaak en kleuren
- `script.js` – het "gedrag" (sterrenhemel, fotovergroting, formulier). Hoef je niet aan te komen.
- `config.js` – **je instellingen**: e-mailadres en formulier-sleutel
- map `img/` – de foto's
- `HANDLEIDING.md` – dit document

Pak de zip uit op je computer. Je krijgt dan een map `galactic-miniatures` met deze bestanden erin.

> **Gebruik hiervoor een computer of laptop.** Uploaden naar GitHub (stap 2) gaat niet goed vanaf een telefoon. Aanpassingen achteraf (stap 7) kunnen later wel op de telefoon.

---

## Stap 2 – GitHub: de bestanden een thuis geven

1. Ga naar **github.com** → **Sign up** en maak een gratis account.
2. Klik rechtsboven op **+** → **New repository**.
   - Naam: `galactic-miniatures`
   - Kies **Public** (nodig voor gratis gebruik, de bestanden zijn toch al zichtbaar als website).
   - Vink **Add a README file** aan → **Create repository**.
3. Klik in je nieuwe repository op **Add file** → **Upload files**.
4. Open de uitgepakte map `galactic-miniatures` en sleep **alles wat erin zit** (de losse bestanden én de mappen `img` en `en`) in het venster. Sleep dus níet de map `galactic-miniatures` zelf, want `index.html` moet bovenaan staan.
   - Tip: dit werkt het best in **Chrome** of **Edge**.
5. Onderaan: klik **Commit changes** (= opslaan).

Klaar: je bestanden staan veilig online, met een geschiedenis van elke wijziging (je kunt dus altijd terug).

---

## Stap 3 – Netlify: de site online zetten

1. Ga naar **netlify.com** → **Sign up** → kies **Sign up with GitHub** (dan zijn ze meteen gekoppeld).
2. Klik **Add new project** → **Import an existing project** → **GitHub**.
3. Geef Netlify toegang tot je repository `galactic-miniatures` en kies die.
4. Instellingen: laat **Build command** leeg, **Publish directory** leeg (of `/`). Klik **Deploy**.
5. Na ± 1 minuut krijg je een adres als `random-naam-123.netlify.app`.
   - Mooier maken: **Project configuration** → **Change project name** → bv. `galactic-miniatures`.
6. **Controle:** open het adres in een privévenster. Vraagt Netlify om in te loggen?
   Ga dan naar **Project configuration → Access & security → Visitor access** en zet de beveiliging **uit**.

Vanaf nu: elke wijziging op GitHub staat binnen een minuut automatisch online.

---

## Stap 4 – Contactformulier en e-mail instellen

### 4a. Formulier-sleutel aanvragen (gratis)
1. Ga naar **web3forms.com** → vul het e-mailadres in waar berichten heen moeten → **Create Access Key**.
2. Je krijgt een mail met een lange code (de *access key*).

### 4b. Invullen in `config.js`
1. Open op GitHub het bestand `config.js` → klik op het **potloodje** (Edit).
2. Vul in tussen de aanhalingstekens:
   ```js
   email: "jouw@mailadres.nl",
   web3formsKey: "de-code-uit-de-mail",
   ```
3. Klik **Commit changes**. Na een minuut werkt het formulier.
4. **Test het:** stuur jezelf een berichtje via de site.

---

## Stap 5 – Eigen domeinnaam (± € 5–15 per jaar)

### 5a. Naam kiezen en kopen
1. Bedenk een naam, bv. `galacticminiatures.nl` of `.com`.
2. Kijk of hij vrij is en koop hem bij een **registrar** (domeinverkoper), bijvoorbeeld:
   - **TransIP** of **Versio** – Nederlands, Nederlandse klantenservice
   - **Cloudflare Registrar** – geen winstopslag, wel Engelstalig
3. **Let op de verlengprijs** (prijs na het eerste jaar), niet alleen de actieprijs.
4. Hosting, webruimte of e-mailpakket hoef je **niet** te kopen: alleen de domeinnaam.

### 5b. Domein koppelen aan Netlify
1. In Netlify: **Domain management** → **Add a domain** → typ je domein → **Verify** → **Add domain**.
2. Netlify geeft nu twee mogelijkheden. Kies er één:

**Optie A – Makkelijkst: Netlify regelt alles (aanbevolen)**
- Kies **Set up Netlify DNS**. Netlify toont **4 nameservers** (bv. `dns1.p01.nsone.net` …).
- Log in bij je registrar → je domein → **Nameservers wijzigen** → vul die 4 in → opslaan.

**Optie B – DNS bij je registrar laten**
- Log in bij je registrar → **DNS-instellingen** van je domein en maak:

| Type | Naam | Waarde |
|---|---|---|
| `A` | `@` (of leeg) | het IP-adres dat Netlify toont (nu meestal `75.2.60.5`) |
| `CNAME` | `www` | `jouw-projectnaam.netlify.app` |

3. Wachten: het kan **een paar minuten tot 48 uur** duren voor het werkt. Dat is normaal.
4. **HTTPS (het slotje):** Netlify regelt dit gratis en automatisch zodra het domein werkt.
   Zie je het niet? **Domain management → HTTPS → Verify DNS configuration**.

### 5c. (Optioneel) Mail op je eigen domein
Wil je `info@galacticminiatures.nl`, doorgestuurd naar je gewone mailbox?
1. Ga naar **improvmx.com**, vul je domein en je gewone mailadres in.
2. Voeg de records toe die ImprovMX toont (bij Netlify DNS onder **Domain management → DNS records**, anders bij je registrar):
   - `MX` → `mx1.improvmx.com` (prioriteit 10)
   - `MX` → `mx2.improvmx.com` (prioriteit 20)
   - `TXT` → `v=spf1 include:spf.improvmx.com ~all`
3. Zet daarna dit adres in `config.js` en bij Web3Forms.

*Veel registrars (bv. Versio, TransIP) bieden ook zelf gratis mail-doorsturen; dan heb je ImprovMX niet nodig.*

---

## Stap 6 – Laatste puntjes bij de livegang

In `index.html` (via het potloodje op GitHub):

1. **Verwijder deze regel** (bovenaan, regel 6) in `index.html` **én** `en/index.html`, anders vindt Google de site niet:
   ```html
   <meta name="robots" content="noindex, nofollow"><!-- TESTVERSIE: weghalen bij livegang -->
   ```
2. **Deelplaatje voor WhatsApp/Facebook:** zoek in beide bestanden `og:image` en zet daar het volledige adres met je domein:
   ```html
   <meta property="og:image" content="https://galacticminiatures.nl/img/at-rt-212th.jpg">
   ```
3. Commit changes.

Daarna:
- Zet de link in je **Instagram-bio**.
- Meld de site aan bij **Google Search Console** (search.google.com/search-console) zodat Google hem sneller vindt. Gratis.

---

## Stap 7 – Zelf de site aanpassen

Alles kan via de GitHub-website, je hoeft niets te installeren.

### Tekst wijzigen
1. Open `index.html` op GitHub → **potloodje**.
2. Zoek de tekst met **Ctrl+F**.
3. Verander **alleen de gewone tekst**, niet wat tussen `<` en `>` staat.
   ```html
   <p>Dit is tekst die je mag aanpassen.</p>
   ```
4. **Commit changes** → na ± 1 minuut online.
5. **Niet vergeten:** pas dezelfde tekst ook aan in de Engelse versie, `en/index.html`.

### Foto toevoegen aan het portfolio
1. **Maak de foto klein** (anders laadt de site traag): ga naar **squoosh.app** (gratis), sleep je foto erin, stel **Resize** in op max. 1600 pixels breed, formaat **MozJPEG**, kwaliteit ± 80 → downloaden.
2. Geef het bestand een simpele naam **zonder spaties**, bv. `arc-troopers.jpg`.
3. Op GitHub: open de map `img` → **Add file → Upload files** → foto erin → Commit.
4. Open `index.html` → zoek `PORTFOLIO` → kopieer een bestaand blok zoals:
   ```html
   <figure class="tile reveal" data-full="img/arc-troopers.jpg">
     <img src="img/arc-troopers.jpg" alt="Korte beschrijving van de foto" loading="lazy">
     <figcaption>ARC troopers · 501st</figcaption>
   </figure>
   ```
   - Pas de bestandsnaam (2×), de beschrijving en het onderschrift aan.
   - Doe hetzelfde in `en/index.html`, maar dan met `../img/` ervoor (bv. `../img/arc-troopers.jpg`) en een Engels onderschrift.
   - `class="tile tall reveal"` = hoge foto, `class="tile wide reveal"` = brede foto, `class="tile reveal"` = normaal.
5. Commit changes.

### Kleur veranderen
Open `style.css`. Bovenaan staat `--accent: #ffb020;` (het oranje). Vervang de code door een andere kleurcode (kies er een op **htmlcolorcodes.com**).

### Iets mis gegaan?
Geen paniek. Op GitHub: **History** (klokje) → open een eerdere versie. Of in Netlify: **Deploys** → kies een oudere versie → **Publish deploy**. Dan staat de oude site er binnen seconden weer.

### Iemand laten meehelpen
GitHub → je repository → **Settings → Collaborators → Add people** (bv. Marco).

---

## Handig om te weten

- **Gratis grenzen:** de gratis pakketten van Netlify en Web3Forms zijn ruim genoeg voor een portfoliosite.
- **Domein verlengen:** zet automatisch verlengen aan bij je registrar, anders ben je je naam kwijt.
- **Wachtwoorden:** gebruik voor GitHub, Netlify en de registrar een sterk wachtwoord en zet **tweestapsverificatie** aan.
- **Liever programma's op je pc?** Installeer **GitHub Desktop** (desktop.github.com) en **Visual Studio Code** (code.visualstudio.com). Dan bewerk je de bestanden op je computer, kijk je het resultaat door `index.html` te openen in je browser, en zet je het met één klik (**Push**) online.

---

## Checklist

- [ ] GitHub-account + repository met alle bestanden
- [ ] Netlify gekoppeld, site werkt op `.netlify.app`
- [ ] Web3Forms-sleutel en e-mailadres in `config.js`, formulier getest
- [ ] Domeinnaam gekocht (automatisch verlengen aan)
- [ ] Domein gekoppeld aan Netlify, slotje (HTTPS) zichtbaar
- [ ] (Optioneel) mail op eigen domein
- [ ] `noindex`-regel weg, `og:image` met volledig adres
- [ ] Link in Instagram-bio, aangemeld bij Google Search Console
