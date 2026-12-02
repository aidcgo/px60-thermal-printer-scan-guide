# 58 mm and 80 mm are different configurations

| Model / route | Public scope | Still to confirm |
|---|---|---|
| PX-60 | Built-in 58 mm printer; 30-58 mm media, 40 mm roll diameter | Actual roll core, printable dots, sensing, SDK callbacks |
| PX-608 | Android 12 and built-in 80 mm line thermal printer | Selected model SDK, media compatibility, target-market documents |
| External 80 mm printer | Generic integration route only | Printer, transport, power, driver and Android compatibility |

80 mm/s on PX-60 is a print-speed specification. It is not paper width. An SDK success response may acknowledge dispatch without establishing a readable physical ticket. Preserve a job identifier, inspect the output and scan the printed identifier back before treating the acceptance exercise as passed.

Sources: [PX-60](https://www.aidcgo.com/product/aidcgo-px-60/?utm_source=github&utm_medium=referral), [PX-608](https://www.aidcgo.com/product/aidcgo-px-608/?utm_source=github&utm_medium=referral), [printing acceptance](https://www.aidcgo.com/solutions/mobile-label-receipt-printing-handheld-sdk/?utm_source=github&utm_medium=referral). No SDK binary or guessed broadcast action is included.
