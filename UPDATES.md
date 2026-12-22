# Auto updates

## Set up (once, in the project folder)
1. Copy in `add-updates.js`, `updater.js` and `.github/`.
2. `node add-updates.js`
3. `npm install electron-updater@6.8.11 --save-exact`
4. Make sure `.gitignore` lists `node_modules/` and `dist/`.
5. Push the whole project, including `package-lock.json`, to
   github.com/kagemonster87/Turbo-Trax-Auto-Update (the repo must stay public).
6. `git tag v0.4.0 && git push origin v0.4.0`

GitHub Actions builds both platforms and publishes the release.

## Each new version
Change `app/index.html`, run `npm version patch --no-git-tag-version`, commit,
then tag `v<that version>` and push the commit and tag.
`build/installer.nsi` is no longer used.

## Behaviour
Checks at launch, downloads in the background, installs when the game is closed.
The portable exe does not update. Log: `updater.log` in the game's data folder.

## Players on 0.3.9
They have no updater, so they install 0.4.0 by hand once. On Windows, uninstall
0.3.9 first (saves are kept). On Linux the AppImage file name changes with each
update, so shortcuts pointing at the old name need fixing.

## Security
The builds are unsigned. Anyone who can publish a release in the repo can send
code to every player, so turn on two-factor authentication.
