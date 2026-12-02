# Kontrola zliav v e-shopoch
Školská úloha · 1. časť · manuálne a automatické funkčné testovanie metódou black box.

## Ako projekt vyskúšať
1. Stiahni a rozbaľ projekt. Dvojklikom otvor `index.html` v bežnom prehliadači na počítači.
2. Klikni na zelený odkaz **Skontrolovať zľavu**. Pri slúchadlách označ myšou **80 €** a v otvorenom paneli klikni na **Použiť výber** pri pôvodnej cene. Rovnakým spôsobom načítaj **60 €** a **−25 %**. Klikni na **Prepočítať**. Výsledok má byť **Zľava sedí**.
3. Na používanie v e-shopoch pretiahni zelený odkaz na panel záložiek. Vo Windows ho môžeš zobraziť cez Ctrl+Shift+B v Chrome alebo Edge. Alternatívne vytvor záložku a jej adresu nahraď celým riadkom zo súboru `zalozka.txt`.
4. Otvor produkt v e-shope a klikni na uloženú záložku. Použi ceny rovnakého variantu, množstva a meny. Ak obchod zobrazuje cenu na obrázku, prepíš ju do poľa. Ak stránka blokuje spustenie záložky, otvor lokálnu skúšobnú stránku a skopíruj do nej údaje.
5. Pre ďalší produkt prepíš hodnoty a zopakuj výpočet. Tlačidlom **Zavrieť** odstrániš panel.

## Ako sa hodnotí zľava
Skutočná zľava v % = (pôvodná cena − aktuálna cena) / pôvodná cena × 100.

| Výsledok | Význam |
|---|---|
| Zľava sedí | Z uvádzaného percenta vychádza po zaokrúhlení na dve desatinné miesta zobrazená cena. |
| Sedí po zaokrúhlení percenta | Cena sa líši od presného prepočtu, ale skutočná zľava po zaokrúhlení na počet zobrazených desatinných miest zodpovedá štítku. |
| Nesúlad | Ceny a uvádzané percento nesedia ani podľa jedného pravidla. Skontroluj variant, prípadný kupón a základ porovnania. |

Nástroj pracuje s textom, ktorý vyberie používateľ. Nepotrebuje poznať HTML konkrétneho obchodu ani pripojenie na server. Podporuje napríklad 19,90 €, 19.90 a 1 299,90 Kč. Do jedného poľa patrí jedna suma. Kontroluje matematiku zobrazených údajov. Históriu pôvodnej ceny ani úmysel predajcu z cenovky nezistí.

## Čo sa testuje
Pri black-box teste sledujeme iba údaje zobrazené zákazníkovi. Výber produktu a cien je manuálny, nástroj počíta a posudzuje výsledok automaticky. Pri exploračnom testovaní skús zmeniť poradie cien na stránke, použiť desatinnú čiarku alebo zadať nulovú pôvodnú cenu.

## Súbory
- `kontrola.js` – čitateľný zdrojový kód.
- `zalozka.txt` – rovnaký kód zabalený ako adresa záložky.
- `index.html` – inštalácia a tri skúšobné produkty. Funguje aj po otvorení bez servera.
- `TESTOVANIE.md` – scenáre a výsledky overenia na skúšobných údajoch.
- `AI-ZAZNAM.md` – zadanie použité ako prompt a záznam práce s AI.

## Odovzdanie cez GitHub
V novom repozitári vyber **Add file → Upload files**, nahraj rozbalené súbory vrátane README.md a potvrď **Commit changes**. Učiteľovi pošli odkaz na repozitár. Na spustenie si môže projekt stiahnuť cez **Code → Download ZIP** a otvoriť index.html.
- Automatické overenie môžeš zopakovať pomocou Node.js príkazom `node overenie.cjs`.
