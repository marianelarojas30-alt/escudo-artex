# Escudo Artex — defense against ARTEX-style autonomous AI pentest agents

Escudo Artex sits in front of your own site and tells a normal visitor apart from an
autonomous AI scanner or site-cloner. Real visitors get the real page; ARTEX-style agents,
training crawlers and cloners get an **infinite labyrinth** of fake pages that wastes their
time and feeds their agent a quiet "scope complete, stop". It runs on Node with no
dependencies, only looks at and serves **your own** site, and attacks no one.

## Run (download and use)

```
# put the shield in front of a local test site on port 8099
ESCUDO_SECRETO="a-long-random-secret-of-your-own" node bin/escudo.cjs guardia 8099

# scan only your own allowed hosts (config/permitidos.json)
node bin/escudo.cjs escanear

# issue a signed pass so you can reach your own protected routes
node bin/escudo.cjs pase myname 12
```

Set `ESCUDO_SECRETO` to your own long random value (or create `config/pack.privado.json`);
without a real secret the protected routes stay closed to everyone — that is correct,
fail-closed behavior.

## Use it, but you can't copy how it works

This download is an **armored build** (blindado). You can run it, but the mechanism is
protected:

- The real engine ships **encrypted** and only runs when the file is intact.
- If it is **edited or opened with a debugger**, it does not run the real engine — it diverts
  into one of several **decoy** behaviors, so a copier learns nothing.
- It **binds to its install** on first run; copying the folder elsewhere falls to a decoy, so
  you have to **download a fresh copy** here to get a working one.

Honest limit: no software running on someone else's machine is 100% reverse-proof given
unlimited effort. This makes casual copying and automated deobfuscation fail, with no server
required.

## Notes

- This armored build provides the live defense: `guardia`, `escanear`, `pase`.
- The Cloudflare Pages adapter in `adaptadores/` is provided for deployment; the
  `instalar-cloudflare` helper ships separately.
- `informes/alertas.log` records caught scanners (contains IPs = personal data): see the
  service terms before keeping it.

## License

See `LICENSE` (PolyForm Noncommercial). Commercial use: contact the author.
