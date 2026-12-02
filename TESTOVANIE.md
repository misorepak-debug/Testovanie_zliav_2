# Testovanie
Automatický test sa spúšťa príkazom `node overenie.cjs`. Spustí kód zo záložky so simulovanými prvkami stránky. Skontroluje zhodu zdroja, odkazu a textovej verzie, prevzatie vybraného textu a výsledky pre nasledujúce vstupy.

| Pôvodná cena | Nová cena | Uvádzaná zľava | Overený výsledok |
|---|---|---|---|
| 80 € | 60 € | −25 % | Zľava sedí |
| 100 € | 85 € | −20 % | Nesúlad, skutočná zľava 15 % |
| 30 | 20 | 33 % | Sedí po zaokrúhlení percenta |
| 1 299,90 Kč | 1 039,92 Kč | 20 % | Zľava sedí |
| 19.99 | 0 | 100 % | Zľava sedí |
| 80 | 80 | 0 % | Zľava sedí |
| 0 | 0 | 0 % | Chybová správa |
| 80 | 60 | 105 % | Chybová správa |
| 80 € 60 € | 60 | 25 % | Chybová správa pre dve sumy v jednom poli |
| 100 | 110 | 10 % | Nesúlad, cena stúpla |

## Manuálna skúška v prehliadači
Otvor index.html a použi tri cenovky podľa návodu. Pri batohu skontroluj aj očakávanú cenu 80 €. Panel zavri, znova ho otvor a skús ručne vložiť nesprávny údaj. Tento postup je pripravený na predvedenie. Automatické overenie pokrýva skript v simulovanom prostredí. Skutočné e-shopy a ovládanie myšou v prehliadači zostávajú na manuálne overenie.
