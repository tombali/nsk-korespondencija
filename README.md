# Database of Correspondence at the NSK

**Website: https://tombali.github.io/nsk-korespondencija/**

An interactive network of letters, based on the "Korespondencija" (correspondence) catalogue cards of the National and University Library in Zagreb ([stari.nsk.hr](http://stari.nsk.hr/ruk/?yearid=4&language=)). It shows who wrote to whom, how many letters, when, and the shelfmark they are kept under.

- 17,073 cards, 21,270 records, 14,567 people, editorial boards and institutions
- graph and list views, name search, selection by type and number of connections
- adjustable appearance of the graph: spread, circle size, names, line strength, an optional star with the ten best-connected on its points; circles can be moved with the mouse, and the settings are kept in the link
- every record links to its original card on the library's site
- interface in Croatian and English

![The whole graph as a star: circles are people, squares institutions and diamonds editorial boards](images/graph.webp)
*The whole graph in the star arrangement, with the ten best-connected on its points: everyone with a known correspondent. From this distance only connections of at least 10 letters are drawn.*

![The graph with the connections of Elza Kučera highlighted](images/elza-kucera.webp)
*The connections of Elza Kučera.*

**Running it locally:** download the repository and open `index.html` in a browser. No server or installation is needed.

**Reliability:** the cards were read by software (Tesseract), unclear ones were also read by Claude, and some were reviewed by a person. In a check of 100 random finished cards, 97 were fully right; the data has been corrected further since then. Connections with an uncertain name are dashed and can be switched off in the legend. People marked "surname only" have no given name on the card, but nobody else in the catalogue has that surname. For some people the name is not given on the card, but was completed or corrected from books and other sources. Such names are inferred, not read from the card. Descriptions of people and institutions (occupation, place and the like) are taken from the cards. An uncertain number, year or shelfmark is marked [?]. The same correspondence can be recorded on the cards of both people. Both are shown, but the total counts them once. **Only the original card is authoritative: check it before citing anything.**

This is not an official site of the library.

## Files

| File | Contents |
|---|---|
| `index.html`, `style.css`, `app.js` | the page |
| `about.html` | about the data |
| `data.js` | the data, generated from the card database; do not edit by hand |
| `positions.js` | where people stand in the graph, worked out beforehand so that it opens at once; generated, do not edit by hand |
| `images/` | pictures for this README |
| `lib/d3-force.js` | graph layout, [D3](https://d3js.org/) by Mike Bostock |

The scans and the programs that read the cards are not in this repository.

## Licence

The code is under the GNU General Public License v3 ([LICENSE](LICENSE)). `lib/d3-force.js` has its own licence ([lib/LICENSE.txt](lib/LICENSE.txt)).
