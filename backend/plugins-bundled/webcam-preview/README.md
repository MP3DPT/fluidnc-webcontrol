# Webcam Preview

Live preview for up to 4 cameras — USB webcams plugged into the Pi, or IP cameras on your network that already serve an MJPEG stream — shown on the main screen.

## Before you install: one system package

USB cameras need **ffmpeg** and **v4l2-ctl** (from `v4l-utils`) installed on the Pi itself — neither comes with Node.js or this app. `scripts/install.sh` installs both automatically on a normal install, so there's usually nothing to do here. If you're on an older install from before that, or a USB camera tile fails to start, install them yourself:

```bash
sudo apt update
sudo apt install -y ffmpeg v4l-utils
```

IP cameras (MJPEG URL) don't need either of these — they're only used for capturing from a local `/dev/videoN` device.

## Finding the right device

A single USB webcam often exposes more than one `/dev/videoN` node (e.g. `/dev/video0` and `/dev/video1`), and only one of them actually captures video — the other is usually a metadata node. Once the plugin's installed, use **Plugins → Webcam Preview → Configure → List USB Cameras** to see what's actually connected, rather than guessing.

## Configuring the plugin

In the app: **Plugins → Webcam Preview → Configure**, enable a camera slot, pick USB or IP as the source, and set the device path (USB) or stream URL (IP). Autofocus and manual focus only apply to USB webcams whose hardware actually supports focus control (e.g. the Logitech StreamCam) — on a fixed-focus camera, those fields simply won't do anything.

## Choosing a resolution

Most small USB camera modules (OV2640, OV3660, OV5640 and similar) have a **4:3 sensor**. On those, the 16:9 sizes (1280×720, 1920×1080) don't show more — the camera crops the top and bottom of the sensor to make them. Pick a **4:3 size** to see the whole field of view:

- **2048×1536** — the full sensor of a 3 MP camera. The best choice for a camera over the bed (aligning work, checking the whole spoilboard).
- **1024×768** — the same field of view at a quarter of the pixels; lighter on the Pi and on the network.
- **640×480** — lowest bandwidth.

The plugin passes the camera's own MJPEG frames straight through without re-encoding them (since 0.2.0), so the Pi's CPU barely notices even 2048×1536. This also means the camera must offer the size you pick **in MJPEG**. Check what yours supports on the Pi with:

```bash
v4l2-ctl -d /dev/video0 --list-formats-ext
```

and pick a size listed under `MJPG`. If you pick one it doesn't support, the tile won't start.
