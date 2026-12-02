# Printing and scanner integration

## Model and print-path selection

| Path | Confirm before implementation | Acceptance exercise |
|---|---|---|
| PX-60 built-in 58 mm | Exact SDK, version, app sample, media width and label sensing settings | Text, logo, barcode and QR output on the actual roll; inspect clipping and scan the printed result |
| PX-608 built-in 80 mm | Exact PX-608 SDK, media sensing, scanner mode and Android build | Run the same scan-to-paper checks on the PX-608; do not assume PX-60 SDK compatibility |
| Separate external 80 mm printer | Exact printer model, transport, Android driver/SDK, power and media | Connect/disconnect while a job is pending; verify printer identity and no duplicate receipt |

Paper width, printable pixel width and DPI are different values. Obtain the latter
two from the actual printer's integration materials. Do not assume ESC/POS support
or convert the published 80 mm/s PX-60 speed into an 80 mm media specification.

First render a synthetic receipt with a long identifier (including leading zeros),
the intended language and a QR code. Exercise empty paper, lid/open where applicable,
overheating, low power and loss of connection. Record SDK result codes privately.
Persist the business record before a print request; a successful enqueue is not proof
that paper emerged. An interrupted job is `unknown` until the operator reconciles it.
Reprints need an explicit operator decision and a reference to the original record.

## Barcode broadcast Intent configuration

Ask for the scan service package, broadcast action, category, text/byte extra keys,
encoding, terminator, symbology key and delivery mode. Set them in
`config/integration.example.json`; there are deliberately no guessed vendor actions.
Match output mode to the application: a keyboard wedge and a broadcast listener
enabled together may create duplicate input. Preserve identifiers as strings.

For an Android receiver, register for the exact agreed action only for the required
lifecycle. On modern Android, choose exported/not-exported according to the sender:
an external vendor scan service may need an exported receiver. Use the sender's
permission boundary when provided. Action matching alone does not authenticate an
external broadcast; validate payloads and never let an unauthenticated scan execute
a privileged operation. Unregister when that context is destroyed. The template
must be implemented by the customer's Android developer after SDK review.

Android reference: [Broadcasts overview](https://developer.android.com/develop/background-work/background-tasks/broadcasts).

## Android trial checklist

- Exact sample Android build, target SDK, CPU ABI and vendor package versions recorded.
- Scanner permission and output mode checked; a synthetic scan reaches the intended field once.
- Leading zeros, long IDs, Unicode, delimiters and invalid input handled without numeric conversion.
- Activity recreation, sleep/resume and repeated trigger presses tested.
- Printer transport permission and status/error callbacks tested on the quoted unit.
- Offline records persist; recovery does not silently repeat uncertain print jobs.
- Logs contain no customer names, payment details or live barcodes.
- APK signing, updates and rollback agreed with the owner; no secret keys committed.
