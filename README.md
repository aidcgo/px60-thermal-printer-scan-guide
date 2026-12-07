# PX-60 scan-to-print integration guide

AIDC GO (https://www.aidcgo.com/) — Shenzhen MobileX Technology Co., Ltd. (Founded 2011)

Build a sample trial that scans a code, validates a business record and prints an
acknowledgement. The [PX-60 product page](https://www.aidcgo.com/product/aidcgo-px-60/) lists Android 12,
1D/2D barcode scanning and a built-in **58 mm** thermal printer. Its published media
range is 30–58 mm with a 40 mm roll diameter. **80 mm is not its built-in paper width**:
the separate [PX-608](https://www.aidcgo.com/product/aidcgo-px-608/?utm_source=github&utm_medium=referral) is publicly listed with an 80 mm mechanism. An external printer is another separately validated route.

This repository provides original checklists, configuration templates and an offline
JavaScript state example. It does not contain the PX-60 printer SDK, broadcast action
names or firmware. Nothing here has been run on a PX-60 sample.

## Start here

1. Read [printing and scanner integration](docs/integration.md).
2. Fill [the configuration template](config/integration.example.json) from the
   materials supplied for your exact sample. `null` means unverified, not a default.
3. Run `npm test` and `npm run demo` with Node.js 20 or later; no dependency install is needed.
4. Complete [sample acceptance](docs/acceptance-record.md).

```mermaid
flowchart LR
  A[Scanner service] --> B[Configured input adapter]
  B --> C[Validate and preserve code as text]
  C --> D[Persist business record and print job]
  D --> E[Model-specific printer adapter]
  E --> F[Read status and reconcile receipt]
```

[Official product](https://www.aidcgo.com/product/aidcgo-px-60/) · [Integration and SDK requests](https://www.aidcgo.com/integration-support/)
· [Contact AIDC GO](https://www.aidcgo.com/contact/)

## PX-60 exterior and paper exit

Identify the paper path and screen on the front and the camera area on the rear. The drawing gives the nominal enclosure dimensions for initial accessory selection.

### PX-60

[![PX-60 front and rear, built-in printer and touchscreen](assets/px-60-front-rear.webp)](assets/px-60-front-rear.svg)

[PX-60 published specifications](https://www.aidcgo.com/product/aidcgo-px-60/)

## Public engineering references

- [Scenario and acceptance scope](https://www.aidcgo.com/solutions/mobile-label-receipt-printing-handheld-sdk/?utm_source=github&utm_medium=referral)
- [Model specification](https://www.aidcgo.com/product/aidcgo-px-60/?utm_source=github&utm_medium=referral)
- [Integration support and SDK requests](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral)
- [Project records and engineering reference architectures](https://www.aidcgo.com/case-studies/?utm_source=github&utm_medium=referral)

The project archive separates historical project records from engineering references. These examples are prospective acceptance procedures, not evidence that this repository was tested in a customer installation.

Prepared with AI assistance from the linked public specifications and primary documentation. Hardware results must be entered by the responsible engineer; no field measurements are fabricated.

## Choose a printer using one real label

1. **Compact 58 mm scan and print.** Start with the [55-second PX-60 scan-to-print bench video](https://www.aidcgo.com/product/aidcgo-px-60/#scan-print-bench-test). Use your own longest record to check the line breaks and rescan the physical output.
2. **An 80 mm service ticket.** Bring the receipt or adhesive label to the PX-608 trial when width is the binding constraint. Reading a nearby inventory tag and encoding the inlay in the label you issue are separate requirements.
3. **A label template or a serialized inlay.** For a 2-inch or 4-inch head, ZPL/CPCL/TSPL migration or optional UHF label writing, select the head and regional encoder from the [PX-388 product specification](https://www.aidcgo.com/product/aidcgo-px-388/). Compare the [all-in-one workflow](https://www.aidcgo.com/solutions/all-in-one-handheld-label-uhf-rfid-printer/) and run the [stock, template and independent EPC checklist](https://github.com/aidcgo/px388-handheld-zpl-uhf-rfid-printer-checklist) with the intended roll.

## Check whether you need a peeler

If your trial also requires roll loading and one-at-a-time label dispensing, use the [PX-388 peeler setup video](https://www.aidcgo.com/product/aidcgo-px-388/#px388-setup-video) to define a separate dispensing test.
