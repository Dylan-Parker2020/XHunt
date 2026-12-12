# XHunt

A free hunting map for Wisconsin that runs on your phone. It shows property lines and landowners, lets you pin your deer stands and trail cameras, and tracks the wind, weather and legal shooting hours. It's a lightweight alternative to paid hunting map apps.

**Live app:** https://dylan-parker2020.github.io/XHunt/

## Features

- **Property lines and owners**: Wisconsin's statewide parcel map shown over satellite or topo maps. Touching parcels with the same owner are merged into one outline. Tap it to see the owner, total acreage, number of parcels, addresses and county. Land that looks public (DNR, county, federal, town) is outlined in green. Lines appear once you zoom in.
- **Stands and trail cameras**: tap the orange **＋** in the bottom bar or press and hold on the map to drop a pin. Each pin has a name, notes, the winds that suit it, a directions link, and options to edit, move or delete it.
- **Wind**: shows the current wind direction, speed and temperature, plus a 12-hour outlook. Each stand gets a green ring when the wind is right and a red ring when it's wrong, and tapping a stand draws a scent cone. You can turn the wind layer (and the property lines) on or off under **Layers**.
- **Weather**: forecast for today and tomorrow with highs and lows, rain and snow, wind and gusts, and an hour-by-hour list.
- **Legal shooting hours, sun and moon**: shows whether shooting is legal right now, plus sunrise, sunset, moon phase and moonrise/moonset. These are calculated on the phone, so they work offline.
- **Stand log**: tap a stand or camera, then **Log**, to log sits, sightings and harvests with buck and doe counts and notes. The wind and temperature are saved with each entry, and the log shows which winds produce the most deer at each stand.
- **Offline maps** (**Offline** tab): save an area so the map, property lines and owners work without signal.
- **Shared camp** (**Camp** tab): an optional feature where you and your hunting partners see and edit the same stands and log. It needs a free Firebase project. See [SETUP.md](SETUP.md).

## Layout

The top bar shows the wind and whether it's legal to shoot right now. Tap it for the 12-hour wind outlook. The bottom bar has **Layers** (satellite or topo, plus overlays), **Weather**, the orange **＋** to drop a pin, **Camp** and **Offline**. The arrow button above the bar centers the map on you.

## Install on your phone

Open the live link, then:
- **iPhone:** in Safari, tap **Share → Add to Home Screen**
- **Android:** in Chrome, tap **⋮ → Add to Home screen** (or **Install app**)

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app (map, features, styles) |
| `sw.js` | Service worker that powers offline mode |
| `SETUP.md` | GitHub Pages and Firebase (shared camp) setup steps |

## Data sources

- Parcels: [Wisconsin Statewide Parcel Map](https://www.sco.wisc.edu/parcels/data/) from the State Cartographer's Office and the Wisconsin Land Information Program (WLIP)
- Basemaps: Esri World Imagery and World Topo
- Weather and wind: [Open-Meteo](https://open-meteo.com) (free, no API key)
- Sun and moon: [SunCalc](https://github.com/mourner/suncalc)
- Map library: [Leaflet](https://leafletjs.com) and [Esri Leaflet](https://developers.arcgis.com/esri-leaflet/)

## Notes

- Shooting hours use Wisconsin's deer rule of 30 minutes before sunrise to 20 minutes after sunset (Wis. Admin. Code NR 10.06). Always confirm the current DNR regulations for your zone and season.
- Parcel lines come from county records and aren't survey-grade. Don't rely on them to settle a boundary.
- Without Firebase, pins and logs are saved only on the phone that made them.
