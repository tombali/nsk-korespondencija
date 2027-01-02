# Database of Correspondence at the NSK

**Website: https://tombali.github.io/nsk-korespondencija/**

**Article about the process and challenges:** [AI and Humanities: Turning 17,073 Index Cards into a Database and Interactive Graph](https://ister.substack.com/p/ai-and-humanities-turning-17073-index)

A database, searchable list and interactive network of letters, based on the "Korespondencija" (correspondence) card catalogue of the National and University Library in Zagreb ([stari.nsk.hr](http://stari.nsk.hr/ruk/?yearid=4&language=)). See who wrote to whom, when and how often, and the shelfmark the letters are kept under.

- 17,073 cards, 21,270 records, 14,567 people, editorial boards and institutions
- **database:** all the data to download as zipped SQLite and JSON, under CC BY 4.0 ([more below](#data))
- **searchable list:** people and institutions with their letters, name search
- **interactive network:** a graph of who wrote to whom, with selection by type and number of connections
- four arrangements of the graph: usual, star with the ten best-connected on its points, circles around a person, and by time
- adjustable appearance of the graph: spread, circle size, names, line strength; circles can be moved with the mouse, and the settings are kept in the link
- every record links to its original card on the library's site
- interface in Croatian and English
- dark or light theme

![The whole graph as a star: circles are people, squares institutions and diamonds editorial boards](images/graph.webp)
*The whole graph in the star arrangement, with the ten best-connected on its points: everyone with a known correspondent. From this distance only connections of at least 10 letters are drawn.*

![The page of Vatroslav Jagić: legend and filters on the left, his connections in the middle, his letters on the right](images/vatroslav-jagic.webp)
*Vatroslav Jagić with the legend open and his letters listed: correspondent, number of letters, years, shelfmark and a link to the original card. The years are those on the cards, not the years of his life.*

**Running it locally:** download the repository and open `index.html` in a browser. No server or installation is needed.

**Reliability:** the cards were read by software (Tesseract), unclear ones were also read by Claude Code, using the model Opus 5.6, and a person manually reviewed around 1,100 cards. In a check of 100 random finished cards, 97 were fully right; the data has been corrected further since then. Connections with an uncertain name are dashed and can be switched off in the legend. People marked "surname only" have no given name on the card, but nobody else in the catalogue has that surname. For some people the name is not given on the card, but was completed or corrected from books and other sources. Such names are inferred, not read from the card. Descriptions of people and institutions (occupation, place and the like) are taken from the cards. An uncertain number, year or shelfmark is marked [?]. The same correspondence can be recorded on the cards of both people. Both are shown, but the total counts them once. **Only the original card is authoritative: check it before citing anything.**

This is not an official site of the library.

![The graph with the connections of Elza Kučera highlighted](images/elza-kucera.webp)
*The connections of Elza Kučera.*

## Files

| File | Contents |
|---|---|
| `index.html`, `style.css`, `app.js`, `layouts.js`, `theme.js` | the page; `layouts.js` holds the further arrangements of the graph, `theme.js` the dark or light theme chosen with the switch (dark unless light was chosen; remembered in the browser) |
| `about.html` | about the data |
| `data.js` | the data, generated from the card database; do not edit by hand |
| `positions.js` | where people stand in the graph, worked out beforehand so that it opens at once; generated, do not edit by hand |
| `data/` | the data for your own use, zipped SQLite and JSON (see below) |
| `images/` | pictures for this README |
| `lib/d3-force.js` | graph layout, [D3](https://d3js.org/) by Mike Bostock |

The scans and the programs that read the cards are not in this repository.

## Data

The same data as on the website, in two zip files with equal contents:

- [`data/nsk-korespondencija.sqlite.zip`](data/nsk-korespondencija.sqlite.zip) (2.3 MB, 8 MB unpacked), a SQLite database
- [`data/nsk-korespondencija.json.zip`](data/nsk-korespondencija.json.zip) (1.7 MB, 15 MB unpacked), UTF-8

| Table | Contents |
|---|---|
| `people` | people, editorial boards and institutions: name in its basic form, type, description from the cards |
| `spellings` | up to 12 spellings of each name as read from the cards (in JSON a list inside `people`) |
| `cards` | the cards: drawer, heading, description, `url` of the original card |
| `records` | the lines of the cards: sender, recipient, number of letters, date, shelfmark, note, and the name as read from the card |
| `letters` | SQLite only: `records` of kind `letters`, with the names of sender and recipient and the link to the card |
| `about` | date of the data, source, licence, warning |

Before using the data:

- **Every value has a mark** in the column ending in `_mark`: `sure` (the readings agree), `inferred` (worked out from several readings, other cards or other sources), `corrected` (corrected after the card was checked), `surname_only` (no given name on the card, but nobody else has that surname), `unsure` and `unreadable` (do not rely on these). Even a `sure` value can be wrong.
- A "?" in `name_on_card` is usually the doubt of the cataloguer, typed on the card.
- A few cards have a year that cannot be right, such as a letter dated after its writer had died. There `date` is the probable year with a "?", and `note` says (in Croatian) what the card has and, where known, why it is wrong.
- **Do not simply add up `count`:** the same letters can be recorded on the cards of both people.
- `kind` in `records` is `letters`, `anonymous` (sender or recipient not named), `summary` (only totals) or `unreadable`.
- `unit` is the kind of item in Croatian (`pismo` is a letter); it is empty where it could not be told.
- `id` of a person can change between versions; `key` is meant to stay the same.

### Example queries

Unpack the SQLite file first. The queries run in any SQLite program, such as [DB Browser for SQLite](https://sqlitebrowser.org/), or in the command line: `sqlite3 nsk-korespondencija.sqlite`. Names are written "Surname, Given name", with Croatian letters.

Who Elza Kučera exchanged letters with, and how many records there are in each direction:

```sql
SELECT other, sum(sent) AS records_sent, sum(received) AS records_received FROM (
  SELECT recipient AS other, 1 AS sent, 0 AS received FROM letters WHERE sender = 'Kučera, Elza'
  UNION ALL
  SELECT sender, 0, 1 FROM letters WHERE recipient = 'Kučera, Elza')
GROUP BY other ORDER BY records_sent + records_received DESC LIMIT 20;
```

Letters to Ljudevit Gaj from the 1840s, without uncertain connections and dates:

```sql
SELECT sender, count, date, shelfmark, url FROM letters
WHERE recipient = 'Gaj, Ljudevit' AND year_from >= 1840 AND year_to <= 1849
  AND connection_mark <> 'unsure' AND date_mark <> 'unsure'
ORDER BY year_from, sender;
```

Find a person by any spelling on the cards:

```sql
SELECT DISTINCT p.name, p.type, p.description FROM people p
JOIN spellings s ON s.person_id = p.id WHERE s.spelling LIKE '%Mažurani%' ORDER BY p.name;
```

People with the most correspondents:

```sql
SELECT p.name, count(DISTINCT x.other) AS correspondents FROM (
  SELECT sender_id AS person, recipient_id AS other FROM records WHERE kind = 'letters' AND connection_mark <> 'unsure'
  UNION ALL
  SELECT recipient_id, sender_id FROM records WHERE kind = 'letters' AND connection_mark <> 'unsure') x
JOIN people p ON p.id = x.person GROUP BY p.id ORDER BY correspondents DESC LIMIT 10;
```

People who wrote to both Vatroslav Jagić and Ljudevit Gaj:

```sql
SELECT sender FROM letters WHERE recipient = 'Jagić, Vatroslav' AND connection_mark <> 'unsure'
INTERSECT
SELECT sender FROM letters WHERE recipient = 'Gaj, Ljudevit' AND connection_mark <> 'unsure';
```

Everything under one shelfmark:

```sql
SELECT sender, recipient, count, date, url FROM letters WHERE shelfmark LIKE 'R 4610%' ORDER BY sender, recipient;
```

Records by decade of the first letter:

```sql
SELECT year_from / 10 * 10 AS decade, count(*) AS records FROM letters
WHERE date_mark NOT IN ('unsure', 'unreadable') AND year_from IS NOT NULL
GROUP BY decade ORDER BY decade;
```

The same file in Python:

```python
import sqlite3
con = sqlite3.connect("nsk-korespondencija.sqlite")
for row in con.execute("SELECT sender, count, date, url FROM letters WHERE recipient = ?", ("Kučera, Elza",)):
    print(row)
```

## Licence

**Data** (the files in `data/`, and the same data in `data.js`): [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) ([data/LICENSE.txt](data/LICENSE.txt)). You may use, change and share it, also commercially, if you give credit, link to the licence and say what you changed. For example:

> Database of Correspondence at the NSK, https://github.com/tombali/nsk-korespondencija, CC BY 4.0. Source: "Korespondencija" catalogue cards, National and University Library in Zagreb.

The licence does not cover the library's scans, which are not in this repository.

**Code:** GNU General Public License v3 ([LICENSE](LICENSE)). `lib/d3-force.js` has its own licence ([lib/LICENSE.txt](lib/LICENSE.txt)).

## Support

This project is free, but it is not without cost. If you would like to support it, please consider becoming a paid subscriber at [ister.substack.com](https://ister.substack.com/).
