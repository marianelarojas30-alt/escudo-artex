# Escudo Artex — a shield against ARTEX-style autonomous AI pentest agents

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

## Use it, but you can't copy how it works

This download is an armored build. You can run it, but the inner workings are protected:

- The real engine ships **encrypted** and only runs when the file is intact.
- If it is **edited or opened with a debugger**, it does not run the real engine.
- It **binds to its install**; copying the folder elsewhere stops it working, so you have to
  **download a fresh copy** here to get a working one.

Honest limit: no software running on someone else's machine is 100% reverse-proof given
unlimited effort. This makes casual copying and automated analysis fail, with no server required.

## License

See `LICENSE` (PolyForm Noncommercial). Commercial use: contact the author.
