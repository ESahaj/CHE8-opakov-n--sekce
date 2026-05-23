# Chemické kvízy – modulární verze

## Jak spustit funkční modulární verzi

Tahle verze má sekce rozdělené do samostatných HTML souborů ve složce `sections/`.
Proto ji prohlížeč nesmí otevírat přímo přes dvojklik na `index.html`, protože potom blokuje načítání souborů přes `fetch()`.

### Windows
Dvakrát klikni na:

`SPUSTIT_WINDOWS.bat`

### macOS / Linux
Dvakrát klikni na:

`SPUSTIT_MAC_LINUX.command`

Nebo v terminálu spusť:

```bash
python3 spustit-server.py
```

Pak se otevře adresa:

`http://localhost:8000/`

## Nouzová verze na dvojklik

Když nechceš používat lokální server, otevři:

`index-jednim-klikem.html`

To je původní nerozdělená verze v jednom souboru.

Samostatná hra Názvosloví na dvojklik je:

`nazvoslovi-jednim-klikem.html`

## Struktura modulární verze

```txt
index.html
css/style.css
js/app.js
js/data/topics.js
sections/header.html
sections/start-screen.html
sections/game-screen.html
sections/result-screen.html
nazvoslovi/index.html
nazvoslovi/css/style.css
nazvoslovi/js/app.js
nazvoslovi/sections/*.html
```

## Obrázky

Otázky odkazují na obrázky jako `kadinka.jpg`, `byreta.jpg` apod. Pokud je máš jako samostatné soubory, dej je do hlavní složky vedle `index.html`.


## Oprava Názvosloví

V této verzi je opravené Názvosloví: modulární verze má zpět prvek `#message`, který skript potřebuje pro hlášky po kontrole odpovědí.

- Při spuštění přes server používej hlavní `index.html` a tlačítko Názvosloví otevře `nazvoslovi/index.html`.
- Při spuštění dvojklikem používej `index-jednim-klikem.html`; tlačítko Názvosloví otevře `nazvoslovi-jednim-klikem.html`.

## Kde jsou otázky

Otázky jsou nově rozdělené po jednotlivých okruzích:

```txt
js/data/okruhy/
├─ tema-01.js
├─ tema-02.js
├─ tema-03.js
├─ tema-04.js
├─ tema-05.js
├─ tema-06.js
├─ tema-07.js
├─ tema-08.js
├─ tema-09.js
├─ tema-10.js
├─ mlady-chemik.js
├─ mcho.js
└─ tema-sklo-nadobi.js
```

Soubor `js/data/topics.js` už obsahuje jen importy a seznam okruhů. Když chceš upravit třeba „Svět chemie a bezpečnost“, otevři `js/data/okruhy/tema-01.js`.

