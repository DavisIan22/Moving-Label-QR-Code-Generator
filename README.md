# Moving Label QR Code Generator

QR labels for moving bins. Each label's QR code holds only a link (`?b=07`), and the contents live in a Google Sheet, so you can change what's in a bin without reprinting.

Live: https://davisian22.github.io/Moving-Label-QR-Code-Generator/

## Files
- `index.html`: scan page. `?b=07` shows one bin; with no `?b` it lists every bin with search ("which bin has the sockets?").
- `print.html`: prints labels on 2" x 4" sheets (10 per Letter sheet, Avery 5163 / Trunium APLT10 layout).
- `config.js`: your Google Sheet link.
- `common.js`: sheet loading and CSV parsing.
- `bins-template.csv`: starter sheet to import.

## Setup
1. Create a Google Sheet. Import `bins-template.csv` (File, Import) or make the columns `Bin, Room, Contents, Fragile, Notes`. Keep this tab first and name it `Bins`.
2. Share, General access: **Anyone with the link: Viewer**.
3. Paste the sheet link into `config.js` and commit.

Contents can be one item per line in the cell, or comma separated. Fragile takes TRUE/FALSE, a checkbox, or yes/no.

## Printing
Open `print.html`, enter bin numbers (`1-30`) or leave blank for all bins in the sheet. Bins don't have to be in the sheet yet, so you can print a batch of numbered labels first and fill in the sheet as you pack. In the print dialog set Scale to 100% / Actual size and Margins to None. Test on plain paper with outlines on first.

The room name and fragile tag are printed on the label from the sheet when you print. Turn off "Print room name" if rooms might change.

## Notes
- The sheet is readable by anyone who has the site link, since the page loads it publicly. Don't put anything sensitive in it.
- The scan page saves the last loaded list on each phone, so it still shows contents without signal.

Built on [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), inlined in `print.html`.
