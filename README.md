# Lotus Client

Lotus Client is an independent desktop companion for World of Warcraft. It brings addon management, character information and raid planning together for players who switch between Retail and Classic.

## New in 1.8.17 · Per-profile update locks

Click the lock next to an addon in the library to keep its current version. A closed purple lock excludes the addon and its grouped modules from automatic updates, **Update all** and **Update selected**. You can still see available versions but must unlock the addon before installing a version manually.

For example, lock ElvUI in Retail before a raid, then update the rest of your library. Your Classic profile stays independent. The lock persists across restarts. Click it again to allow updates again.

## How it works

Each game profile points to a specific WoW installation. A player can update addons for a Classic raid without changing the addons in their Retail folder.

| Area | What players can do |
| --- | --- |
| Game profiles | Select an installation, open its addon folder and launch the game. |
| Addon library | Search across sources, compare compatible releases and update addons individually or in batches. |
| Studio | Review character gear, plan talents, explore combat logs and track upcoming raids. |
| News | Browse game updates by source, category and date. |

## Proposed CurseForge integration

The project has applied for permission to use the CurseForge API for addon discovery, version matching and author-approved downloads. Where authors disable third-party distribution, the proposed workflow directs players to the original CurseForge project page.

The application also requests clarification on automatic updates, server-side API requests through Lotus Connect and temporary metadata caching. This description does not imply approval or endorsement by CurseForge or Overwolf.

## Project status

Lotus Client is in development and is designed to remain free and ad-free. See [build instructions](BUILD.md), [known issues](docs/en/KNOWN_ISSUES.md) and the [changelog](docs/en/CHANGELOG.md).

## Release notes

The [changelog](docs/en/CHANGELOG.md) and [known issues](docs/en/KNOWN_ISSUES.md) include language links for all eight supported languages. The [original changelog](docs/archive/CHANGELOG-original.md) and [early release notes](docs/archive/release-notes-original.md) are historical records. Older entries in the app are summarized.

After editing the app's release notes or translations, run `node scripts/release-notes.mjs --write` to refresh the Markdown files. Run it without `--write` to check translations and detect outdated files.
