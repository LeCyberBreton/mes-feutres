# tools / buildlib / outputs

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [outputs](index.md)

The three outputs of the build: Claude artifact, standalone folder with its zip, public site.

## Files

- [`common.py`](detail-1.md) — Helpers shared by the outputs: neutrality check, and the files every installable page needs.
- [`artifact.py`](detail-1.md) — Output 1: the page for a Claude artifact (private; synced through the Claude database; only with the private seed).
- [`standalone.py`](detail-1.md) — Output 2: the standalone folder (and its zip) for a person without a Claude account; private, it holds the sample data.
- [`public.py`](detail-1.md) — Output 3: the public site (Cloudflare Workers): an empty notebook, link-preview tags, screenshots; never any personal data.

[detail-1.md →](detail-1.md)
