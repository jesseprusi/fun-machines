# Fun Machines 0.1.0 RC1

This is the release candidate for Fun Machines 0.1.0.

## Included

- Elevator with lobby call controls, 20 floors + Lobby, multiple queued stops,
  door-open/door-close controls, floor announcements, and arrival behavior.
- Coke machine using the current photographic machine artwork, A1-C6 mapping,
  large popup keypad, reusable money icons, and purchased-bottle popup.
- Pepsi machine using the current rendered machine artwork, direct product-window
  selection, reusable money icons, and purchased-product popup.
- Mouse + touch/pointer money dragging.
- PWA manifest and Home Screen icons.
- Service worker for offline use after the app has been loaded once over HTTPS/localhost.
- Relative paths suitable for GitHub Pages project hosting.

## Local desktop test

For a quick functional test on Windows:

1. Unzip the folder.
2. Double-click `index.html`.
3. Test the elevator, Coke machine, and Pepsi machine.

The app itself works when opened directly from disk, but browsers do not run service
workers from `file://`. Therefore PWA installation and the real offline-cache test
must be done from HTTPS (GitHub Pages) or localhost.

## Optional localhost test

If Python is installed:

```text
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

This allows the service worker to register locally.

## iPad release-candidate test

After publishing the folder to GitHub Pages:

1. Open the site in Safari.
2. Add it to the Home Screen.
3. Launch it from the Home Screen.
4. Test money dragging with a finger on Coke and Pepsi.
5. Test Coke keypad selection and bottle popup.
6. Test direct Pepsi product selection.
7. Test the elevator, multiple floor selections, door controls, and audio.
8. Close and relaunch the app.
9. Turn on Airplane Mode and verify the app still launches and all three machines work.

If those checks pass, this RC can be tagged/released as `v0.1.0`.

## Version

`0.1.0-rc1`
