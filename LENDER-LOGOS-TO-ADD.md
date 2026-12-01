# Lender logos to add

34 lender logos for the homepage strip (first 8) and the About page (all 34). Owner chose to take the files from the Kiwi Adviser Network lending panel page (https://www.kiwiadvisernetwork.co.nz/why-kan/lending-panel) for now. Swap in an official logo pack later if one is supplied; no code changes needed.

Status 2026-11-24: all downloaded and tidied (empty space trimmed). Note: running the script with `--force` brings back the untrimmed originals; ask Claude to tidy them again if you do. The Bank of China file actually shows the ICBC logo, so the site shows a "Bank of China" name tile instead (client to confirm).

## How to add them

**Quickest:** in the project folder run `npm run logos:download`. It downloads them all into the right place with the right names, and lists any it couldn't get so you can save those by hand as below.

**By hand:**

1. Open each link below.
2. Right-click the logo and choose **Save image as**.
3. Save it into `D:\Nila\src\assets\lenders\` with the file name shown. The extension doesn't matter (.png, .webp, .avif, .jpg and .svg all work), but the name before it must match exactly.
4. Run `npm run dev`. Each name tile turns into the logo once its file is there.

Before launch: the adviser confirms this list matches the lenders Nila can actually use, and that showing their logos is fine with whoever gives Nila its lender access.

| Done | Save as | Lender | Link |
| --- | --- | --- | --- |
| [x] | `anz` | ANZ | https://framerusercontent.com/images/pBlgC604YAF7nIjpe66Cg0WWICo.png |
| [x] | `asb` | ASB | https://framerusercontent.com/images/uxDe9moQeHgiipy2AUufQbYK6kU.png |
| [x] | `bnz` | BNZ | https://framerusercontent.com/images/Ccj5L0BwtuUTXWQW6OMjhQdyJk.png |
| [x] | `westpac` | Westpac | https://framerusercontent.com/images/DidzmcS6SStvYZ0DMbIbBHbTGQ.png |
| [x] | `kiwibank` | Kiwibank | https://framerusercontent.com/images/B8xRcmaUU9voXBZbypYYITxpPaE.png |
| [x] | `cooperative-bank` | The Co-operative Bank | https://framerusercontent.com/images/SGMqfps8UgBNQEFIjJWq0HxHmo.png |
| [x] | `tsb` | TSB Bank | https://framerusercontent.com/images/EyIU5yolGtIek2EWEwsTwVUcM.png |
| [x] | `sbs` | SBS | https://framerusercontent.com/images/431aa8DCTUym9MQl0c5OIJfskI.png |
| [x] | `asap-finance` | ASAP Finance | https://framerusercontent.com/images/4RiWNLSKrXWOPuAv1ag47moNLc.png |
| [x] | `avanti-finance` | Avanti Finance | https://framerusercontent.com/images/4X6GhkTAKla23UN9SGyDwwB5gY.png |
| [x] | `basecorp-finance` | Basecorp Finance | https://framerusercontent.com/images/QFPUgMRG0MLUojzhpu6yNnoQWp4.png |
| [x] | `bizcap` | Bizcap | https://framerusercontent.com/images/3Gv3IFVyaW4byiXA9NGMmdbdjY.png |
| [x] | `cfml` | CFML | https://framerusercontent.com/images/1iiaWGYHOpbpLMc6gtzXUWEkwk.jpg |
| [x] | `bank-of-china` | Bank of China | https://framerusercontent.com/images/6njCirqTrNDFGDZVn9MaXWMi8M.jpg |
| [x] | `bluestone` | Bluestone Home Loans | https://framerusercontent.com/images/8kaHEaDezMTmKP1f4dgOunKnB10.png |
| [x] | `china-construction-bank` | China Construction Bank | https://framerusercontent.com/images/F2iK1qo39FuLzkSfeczHD8pnG0.png |
| [x] | `cressida-capital` | Cressida Capital | https://framerusercontent.com/images/wjiyAZE2g3sjSYcvWaLeKoKITD4.png |
| [x] | `dbr` | DBR | https://framerusercontent.com/images/fvvTfUAqqPAVHNJonlSlqDy7fc.png |
| [x] | `finbase` | Finbase | https://framerusercontent.com/images/XIlpG3o8soRlSQTCa6Jq3eC7YDU.png |
| [x] | `first-mortgage-trust` | First Mortgage Trust | https://framerusercontent.com/images/UhJE3wkrTlJr7d1Tqia1OvL9vk.png |
| [x] | `funding-partners` | Funding Partners | https://framerusercontent.com/images/1oKl0LtRabwnlqPQS1exltHl8.png |
| [x] | `heartland-bank` | Heartland Bank | https://framerusercontent.com/images/Z8AQEuoBiEYRXQ1ZBAFqKcIuHNA.png |
| [x] | `liberty` | Liberty | https://framerusercontent.com/images/hWNNub57LMJNIGMS0HLVZs3p74.png |
| [x] | `pepper-money` | Pepper Money | https://framerusercontent.com/images/Fa2yAALPruVfCgVeR1c5SgYrE.png |
| [x] | `plus-finance` | Plus Finance | https://framerusercontent.com/images/mHv8HSvN7lKZ52Bh2DD3OVaZ4.png |
| [x] | `prospa` | Prospa | https://framerusercontent.com/images/2IqtzFbjXO6Vsj5HeD1IsIQMpE.png |
| [x] | `resimac` | Resimac | https://framerusercontent.com/images/c3GJIiYBuzZ2YqTM63icHHoYQFk.png |
| [x] | `aia-go-home-loans` | AIA Go Home Loans | https://framerusercontent.com/images/fek4zIQtmHNXu2oYRgWY6Ddpfg4.png |
| [x] | `pallas-capital` | Pallas Capital | https://framerusercontent.com/images/YkviTecV8Ui0PQs2pQyWyTuUEk.png |
| [x] | `southern-cross-partners` | Southern Cross Partners | https://framerusercontent.com/images/iPPWC8LNt5BA1WGLp6Dv2G2enok.png |
| [x] | `unity` | Unity | https://framerusercontent.com/images/Z1Sl1RKnxx7jar7E1sx8SZGbTI.png |
| [x] | `lendr` | Lendr | https://framerusercontent.com/images/tlCGfDFQ5XrXrrbiObSBM5JS4.png |
| [x] | `scotpac` | ScotPac | https://framerusercontent.com/images/oeiq6bs8DBC3eWQhUGZAWKTF4.png |
| [x] | `xceda` | Xceda | https://framerusercontent.com/images/wcbcdgKpERFwx1h2ioGPlfW6Xk.png |
