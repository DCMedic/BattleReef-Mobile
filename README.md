# BattleReef Mobile

BattleReef Mobile is an offline-first aquarium management application for iOS and Android. The initial product is intentionally standalone: it records aquarium data, helps owners maintain consistent care, and produces useful insights without controlling external hardware.

Direct device control is outside the launch product. A future BattleReef Marine Controller integration will be introduced only when BRMC enters active production and will be designed around Matter compatibility and an explicit capability boundary.

## Current foundation

- Expo SDK 58, React Native 0.88, React 19.3, and strict TypeScript
- Expo Router navigation for iOS, Android, and web development
- Offline SQLite storage with versioned migrations and foreign keys
- Multiple aquarium profiles
- Manual water-parameter logging
- Local maintenance tasks and completion tracking
- BattleReef-branded responsive dashboard
- No external-device discovery, pairing, commands, or control paths

## Local development

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
npm run start
```

Useful checks:

```bash
npm test
npm run typecheck
npm run lint
npm run doctor
npm run export:web
```

## Product documentation

- [Product requirements](docs/product-requirements.md)
- [Architecture](docs/architecture.md)
- [Delivery roadmap](docs/roadmap.md)
- [Beta release checklist](docs/beta-release.md)
- [Privacy and data practices](docs/privacy-data-practices.md)
- [Store metadata draft](docs/store-metadata.md)

## Status

Beta candidate `0.9.1` (build 2). Core MVP development is complete and the repository includes preview/production EAS build profiles, local-first backup/restore, release configuration validation, and pre-beta QA hardening.

The mobile app is linked to the BattleReef Expo project. The [release checklist](docs/beta-release.md) covers device signing, store records and internal testing. Simulator and Lab packages are for evaluation only.

See [internal testing](docs/beta-release.md) for 0.9.1 device acceptance
and the separate experimental tvOS and Android TV target. For browser QA
install Chromium with `npx playwright install chromium`, then run
`npm run export:web` and `npm run test:browser` on Linux or macOS.
