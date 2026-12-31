# Baza korespondencije u NSK / Database of Correspondence at the NSK

[Hrvatski](#hrvatski) · [English](#english)

## Hrvatski

Interaktivna mreža korespondencije prema kataložnim karticama „Korespondencija” Nacionalne i sveučilišne knjižnice u Zagrebu ([stari.nsk.hr](http://stari.nsk.hr/)). Prikazuje tko je kome pisao, koliko pisama, kada i pod kojom se signaturom čuvaju.

- 17.073 kartice, 21.270 zapisa, 14.674 osoba, uredništava i ustanova
- graf i popis, pretraživanje imena, odabir po vrsti i broju veza
- svaki zapis vodi na izvornu karticu na stranicama knjižnice
- sučelje na hrvatskom i engleskom

**Pokretanje:** preuzmite repozitorij i otvorite `index.html` u pregledniku. Poslužitelj i instalacija nisu potrebni.

**Pouzdanost:** kartice su pročitane računalno (Tesseract), nejasne je dodatno pročitao Claude, a dio je pregledao čovjek. U provjeri 100 nasumičnih dovršenih kartica 97 ih je bilo potpuno ispravno; nakon toga podaci su još ispravljani. Veze s nesigurnim imenom iscrtkane su, a mogu se isključiti u legendi. Osobe s oznakom „samo prezime” na kartici nemaju ime, ali nitko drugi u katalogu nema to prezime. Nekim osobama ime nije navedeno na kartici, nego je dopunjeno ili ispravljeno prema literaturi i drugim izvorima. Takva su imena zaključena, a ne pročitana s kartice. Nesiguran broj, godina ili signatura imaju oznaku [?]. Ista prepiska može biti zapisana na karticama obiju osoba. Prikazane su obje, ali se u zbroju računa samo jednom. **Mjerodavna je samo izvorna kartica: provjerite je prije navođenja podataka.**

Ovo nije službena stranica knjižnice.

## English

An interactive network of letters, based on the "Korespondencija" (correspondence) catalogue cards of the National and University Library in Zagreb ([stari.nsk.hr](http://stari.nsk.hr/)). It shows who wrote to whom, how many letters, when, and the shelfmark they are kept under.

- 17,073 cards, 21,270 records, 14,674 people, editorial boards and institutions
- graph and list views, name search, selection by type and number of connections
- every record links to its original card on the library's site
- interface in Croatian and English

**Running it:** download the repository and open `index.html` in a browser. No server or installation is needed.

**Reliability:** the cards were read by software (Tesseract), unclear ones were also read by Claude, and some were reviewed by a person. In a check of 100 random finished cards, 97 were fully right; the data has been corrected further since then. Connections with an uncertain name are dashed and can be switched off in the legend. People marked "surname only" have no given name on the card, but nobody else in the catalogue has that surname. For some people the name is not given on the card, but was completed or corrected from books and other sources. Such names are inferred, not read from the card. An uncertain number, year or shelfmark is marked [?]. The same correspondence can be recorded on the cards of both people. Both are shown, but the total counts them once. **Only the original card is authoritative: check it before citing anything.**

This is not an official site of the library.

### Files

| File | Contents |
|---|---|
| `index.html`, `style.css`, `app.js` | the page |
| `about.html` | about the data |
| `data.js` | the data, generated from the card database; do not edit by hand |
| `lib/d3-force.js` | graph layout, [D3](https://d3js.org/) by Mike Bostock |

The scans and the programs that read the cards are not in this repository.

### Licence

The code is under the GNU General Public License v3 ([LICENSE](LICENSE)). `lib/d3-force.js` has its own licence ([lib/LICENSE.txt](lib/LICENSE.txt)).
