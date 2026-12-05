# Upstream modules

This directory is populated by Git submodules, pinned to reviewed upstream commits.

| Path | Repository | Pinned commit |
|---|---|---|
| `ideal-enigma` | https://github.com/machackabook/ideal-enigma | `3fb3deb3bfae6eb72e271468f8ed480d89945539` |
| `gaia-the-nexus-generation` | https://github.com/machackabook/Gaia-The-Nexus-Generation | `6b87a82c129a547093b04f1d64a6a3304606d780` |

Clone the product with:

```bash
git clone -b forensics/lineage-erd-fabric-v1 --recurse-submodules https://github.com/NexusCryptic/Welcome-Sentience.git
cd Welcome-Sentience
git submodule status
```

After the review branch is merged, the default-branch clone command can omit `-b forensics/lineage-erd-fabric-v1`.

For an existing checkout:

```bash
git submodule update --init --recursive
```

Submodules preserve upstream Git history and pin exact commits. They do not automatically merge source code into the product runtime. Build orchestration and API contracts remain separate review gates.
