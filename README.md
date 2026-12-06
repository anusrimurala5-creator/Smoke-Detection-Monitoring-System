# Smoke Detection Monitoring System (SDMS) — Prototype

This folder contains a **browser-based demonstration prototype** for the Software Engineering PBL project.

## What it demonstrates
- A dashboard showing smoke, carbon monoxide (CO), temperature and humidity.
- A sample zone status and three alert levels: Advisory, Warning and Severe.
- A simple alert history for the current browser session.
- A button that generates simulated sensor readings.

## Files
- `index.html` — dashboard structure
- `style.css` — page styling
- `script.js` — sample readings and alert-level logic

## Run the prototype
1. Download or clone this folder.
2. Open `index.html` in a web browser.
3. Select **Generate sample readings** to see different example values and alert levels.

No installation is required.

## Important implementation note
This is a **simulation-only prototype**. It does not connect to an ESP32, MQ-2, MQ-7, DHT22, Firebase, SMS or email services. The readings are randomly generated in the browser. Hardware integration, cloud database integration and real notifications are not implemented.

The alert thresholds are based on the example rules shown in the SDMS project presentation. This prototype is for academic demonstration only and is not a certified fire detection or life-safety system.
