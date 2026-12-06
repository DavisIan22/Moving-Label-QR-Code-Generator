# Moving Label QR Code Generator

Print QR code labels for moving bins on 2" x 4" label sheets (10 per Letter sheet, Avery 5163 / Trunium APLT10 layout).

Live: https://davisian22.github.io/Moving-Label-QR-Code-Generator/

- Each QR code stores the bin number, room and contents as plain text, so a phone camera reads it with no internet or website.
- Labels also show the bin number, room and a short contents list in print.
- Bulk add: one bin per line, `number | room | item, item, item`.
- Copies per bin, start position for partly used sheets, and X/Y nudge for alignment.
- Bin lists are saved in your browser only. Use Export/Import to back up or move them.

## Printing
Set Scale to 100% / Actual size and Margins to None. Print a test on plain paper with "Print label outlines" on, then hold it over a label sheet and adjust the nudge if needed.

Built on [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), inlined in `index.html`.
