# fluidnc-webcontrol v0.4.13

Keyboard jogging no longer gets stuck behind the Step box or an open side panel.

## Fixed: the Step box kept the keyboard

After picking a step size the box stayed focused, so the next PgUp/PgDn or arrow key changed the value in the box instead of moving the machine. It now applies the value and lets go of focus. Re-picking the value already selected works too: while connected, jog keys on the Step box always move the machine.

Jog keys also keep working after toggling a switch. Text and number fields still keep their own arrow keys while you're typing in them.

## Changed: clicking outside closes a side panel

Files, Tools, Plugins, Settings, Logs and About now close when you click anywhere outside them. The click still does what it normally would - pressing a jog button closes the panel and jogs. Anything typed in a field that saves when you leave it (such as the jog step sizes) is saved before the panel closes.

## Also included: Webcam Preview 0.2.0

The Webcam Preview plugin gains 4:3 resolutions (up to the full 2048x1536 sensor), passes the camera's MJPEG frames through without re-encoding, and shows the whole frame in its panel. Update it from the **Plugins** panel. It has not been tested on a Pi yet.

## Upgrading

This reaches an already-flashed Pi through the in-app **Update now** button (About page) - no new SD card image needed, since it's a frontend/backend-only change.

## Full changelog

See the [commit history](https://github.com/MP3DPT/fluidnc-webcontrol/commits/master) for everything included in this build.
