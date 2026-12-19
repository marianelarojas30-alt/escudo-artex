# Escudo Artex — a shield against ARTEX-style autonomous AI pentest agents

![escudo-artex — attack → blocked, methods private](docs/demo.gif)

**Methods kept private. Results shown. Attacked by my own red team.**  
📊 **[Robustness & Cybersecurity Evidence →](EVIDENCE.md)** — A forged-pass critical was found and fixed **fail-closed**. 60/60 tests, 29 red-team cases. Built to EU AI Act Art. 15 / Annex IV and mapped to OWASP, NIST, MITRE ATLAS, ISO/IEC. Every number measured.


Escudo Artex sits in front of your own site and protects it from ARTEX-style autonomous AI
pentest agents. Real visitors get your real site. It runs on Node with no dependencies, only
serves **your own** site, and attacks no one.

## Run (download and use)

```
# put the shield in front of a local test site on port 8099
ESCUDO_SECRETO="a-long-random-secret-of-your-own" node bin/escudo.cjs guardia 8099

# check only your own allowed hosts (config/permitidos.json)
node bin/escudo.cjs escanear

# issue a signed pass so you can reach your own protected routes
node bin/escudo.cjs pase myname 12
```

Set `ESCUDO_SECRETO` to your own long random value (or create `config/pack.privado.json`);
without a real secret the protected routes stay closed to everyone — correct, fail-closed
behavior.

## Use it — the mechanism is protected

The engine ships **encrypted** and runs only when the file is intact. If it is edited or opened
with a debugger, it does not run the real engine — so **how it works cannot be read or copied**.

Honest limit: the download is free, so the file itself can be copied like any file; what is
protected is the *mechanism* (how it works), not the bytes. No software that runs on someone
else's machine is 100% reverse-proof given unlimited effort. No server required.

## License

See `LICENSE` (PolyForm Noncommercial). Commercial use: contact the author.
