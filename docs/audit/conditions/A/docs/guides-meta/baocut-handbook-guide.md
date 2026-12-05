# BaoCut tutorial snapshot

`site/guides/baocut-handbook/` is a self-contained static tutorial site for
BaoCut (<https://github.com/JimLiu/baocut>), published at
<https://skills123.cc/guides/baocut-handbook/>.

The generator source (content modules + build script + site assets, zero npm
dependencies) is preserved in `baocut-handbook-source/source/` and identified
by `baocut-handbook-source/source-sha256.txt`; only manifest entries are
archived. Rebuild without the original project: copy `source/` to a clean
disposable directory, verify with `shasum -a 256 -c` against
`source-sha256.txt`, then run `node build.mjs` — the generated pages plus
`search-sections.json` are the guide root. `node server.mjs` serves a local
preview that strips the `/guides/baocut-handbook/` prefix, matching
production paths.

The tutorial text is original, based on the official repository's public
docs (README.zh-Hans.md, apps/desktop/README.md), checked against 2026-11.
The implementation is original as well: it does not use the xxd UI Kit, so no
third-party license file ships with this guide. Pages carry a canonical URL
under the guide prefix, an embedded search index plus a stamped
`search-sections.json` (sha256-derived version), and a single deliberate
escape link: the topbar `← Skills123` pointing at the host root.
