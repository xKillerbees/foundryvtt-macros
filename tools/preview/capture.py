#!/usr/bin/env python3
"""Regenerate the README screenshots.

Serves the repository, loads each macro into the preview harness with a stubbed
Foundry API, and captures a full-height PNG of the rendered window.

    python3 tools/preview/capture.py            # all shots
    python3 tools/preview/capture.py downtime   # one shot, by name

Needs Chrome or Chromium on PATH, or Chrome installed as a Flatpak. Nothing
else — no Node, no Puppeteer, no package manager.
"""

import functools
import http.server
import re
import shutil
import socketserver
import subprocess
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "screenshots"
WIDTH = 1000

# Tallest window worth putting in a README. Past this the console keeps its own
# scrollbar, exactly as it does in Foundry.
MAX_HEIGHT = 1900

# The console clamps its scroll area to `100vh - 140px`; the rest is the window
# header and the page padding around it.
CHROME_HEIGHT = 79

# name -> (macro path under macros/, fixture from fixtures.js, output png)
SHOTS = {
    "downtime": (
        "season-of-ghosts/fall-downtime-tracker.js", "downtime",
        "season-of-ghosts/fall-downtime-tracker.png"),
    "downtime-player": (
        "season-of-ghosts/fall-downtime-tracker.js", "downtime-player",
        "season-of-ghosts/fall-downtime-player.png"),
    "downtime-feast": (
        "season-of-ghosts/fall-downtime-tracker.js", "downtime-feast",
        "season-of-ghosts/fall-downtime-feast.png"),
    "festival": (
        "season-of-ghosts/first-long-night-console.js", "festival",
        "season-of-ghosts/first-long-night-console.png"),
    "games": (
        "season-of-ghosts/first-long-night-console.js", "games",
        "season-of-ghosts/first-long-night-games.png"),
    "path": (
        "season-of-ghosts/enlightened-path-console.js", "path",
        "season-of-ghosts/enlightened-path-console.png"),
    "monastery": (
        "season-of-ghosts/ruins-of-wisdom-console.js", "monastery",
        "season-of-ghosts/ruins-of-wisdom-console.png"),
    "monastery-grove": (
        "season-of-ghosts/ruins-of-wisdom-console.js", "monastery-grove",
        "season-of-ghosts/ruins-of-wisdom-grove.png"),
    "spring": (
        "season-of-ghosts/to-bloom-below-the-web-console.js", "spring",
        "season-of-ghosts/to-bloom-below-the-web-console.png"),
    "spring-order": (
        "season-of-ghosts/to-bloom-below-the-web-console.js", "spring-order",
        "season-of-ghosts/to-bloom-below-the-web-order.png"),
    "spring-rites": (
        "season-of-ghosts/to-bloom-below-the-web-console.js", "spring-rites",
        "season-of-ghosts/to-bloom-below-the-web-rites.png"),
    "spring-finale": (
        "season-of-ghosts/to-bloom-below-the-web-console.js", "spring-finale",
        "season-of-ghosts/to-bloom-below-the-web-finale.png"),
    "winter": (
        "season-of-ghosts/no-breath-to-cry-console.js", "winter",
        "season-of-ghosts/no-breath-to-cry-console.png"),
    "winter-spirits": (
        "season-of-ghosts/no-breath-to-cry-console.js", "winter-spirits",
        "season-of-ghosts/no-breath-to-cry-spirits.png"),
    "winter-clock": (
        "season-of-ghosts/no-breath-to-cry-console.js", "winter-clock",
        "season-of-ghosts/no-breath-to-cry-clock.png"),
    "summer": (
        "season-of-ghosts/summer-console.js", "summer",
        "season-of-ghosts/summer-console.png"),
    "summer-wall": (
        "season-of-ghosts/summer-console.js", "summer-ch4-camp",
        "season-of-ghosts/summer-console-wall.png"),
    "duel": (
        "season-of-ghosts/who-leads-willowshore-console.js", "duel",
        "season-of-ghosts/who-leads-willowshore-console.png"),
    "duel-thrown": (
        "season-of-ghosts/who-leads-willowshore-console.js", "duel-thrown",
        "season-of-ghosts/who-leads-willowshore-console-thrown.png"),
    "duel-setup": (
        "season-of-ghosts/who-leads-willowshore-console.js", "duel-setup",
        "season-of-ghosts/who-leads-willowshore-console-setup.png"),
    "duel-player": (
        "season-of-ghosts/who-leads-willowshore-console.js", "duel-player",
        "season-of-ghosts/who-leads-willowshore-console-player.png"),
    "duel-player-thrown": (
        "season-of-ghosts/who-leads-willowshore-console.js", "duel-player-thrown",
        "season-of-ghosts/who-leads-willowshore-console-player-thrown.png"),
    "campaign": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign",
        "season-of-ghosts/campaign-status-tracker.png"),
    "novarush": (
        "battle-for-nova-rush/nova-rush-console.js", "novarush",
        "battle-for-nova-rush/nova-rush-console.png"),
    "novarush-bridge": (
        "battle-for-nova-rush/nova-rush-console.js", "novarush-bridge",
        "battle-for-nova-rush/nova-rush-bridge.png"),
    "novarush-escape": (
        "battle-for-nova-rush/nova-rush-console.js", "novarush-escape",
        "battle-for-nova-rush/nova-rush-escape.png"),
    "novarush-fx": (
        "battle-for-nova-rush/nova-rush-console.js", "novarush-fx",
        "battle-for-nova-rush/nova-rush-fx.png"),
    "planner": (
        "pf2e-downtime/downtime-planner.js", "planner-raw",
        "pf2e-downtime/downtime-planner.png"),
    "planner-house": (
        "pf2e-downtime/downtime-planner.js", "planner",
        "pf2e-downtime/downtime-planner-house-rules.png"),
    "otari": (
        "beginner-box/menace-under-otari-console.js", "otari",
        "beginner-box/menace-under-otari-console.png"),
    "coins": (
        "beginner-box/abadar-coin-puzzle.js", "coins",
        "beginner-box/abadar-coin-puzzle.png"),
    "boss": (
        "pf2e-multipart-boss/multipart-boss-console.js", "boss",
        "pf2e-multipart-boss/multipart-boss-console.png"),
    "otari-floor1": (
        "beginner-box/menace-under-otari-console.js", "otari-floor1",
        "beginner-box/menace-under-otari-floor1.png"),
    "otari-floor2": (
        "beginner-box/menace-under-otari-console.js", "otari-floor2",
        "beginner-box/menace-under-otari-floor2.png"),
    "otari-table": (
        "beginner-box/menace-under-otari-console.js", "otari-table",
        "beginner-box/menace-under-otari-table.png"),
    "mantis": (
        "mark-of-the-mantis/mark-of-the-mantis-console.js", "mantis",
        "mark-of-the-mantis/mark-of-the-mantis-console.png"),
    "mantis-infiltration": (
        "mark-of-the-mantis/mark-of-the-mantis-console.js", "mantis-infiltration",
        "mark-of-the-mantis/mark-of-the-mantis-infiltration.png"),
    "mantis-manor": (
        "mark-of-the-mantis/mark-of-the-mantis-console.js", "mantis-manor",
        "mark-of-the-mantis/mark-of-the-mantis-manor.png"),
    "mantis-alternates": (
        "mark-of-the-mantis/mark-of-the-mantis-console.js", "mantis-alternates",
        "mark-of-the-mantis/mark-of-the-mantis-alternates.png"),
    "metalcity": (
        "murder-in-metal-city/metal-city-console.js", "metalcity",
        "murder-in-metal-city/metal-city-chase.png"),
    "metalcity-trial": (
        "murder-in-metal-city/metal-city-console.js", "metalcity-trial",
        "murder-in-metal-city/metal-city-trial.png"),
    "metalcity-case": (
        "murder-in-metal-city/metal-city-console.js", "metalcity-case",
        "murder-in-metal-city/metal-city-case-file.png"),
    "metalcity-table": (
        "murder-in-metal-city/metal-city-console.js", "metalcity-table",
        "murder-in-metal-city/metal-city-table.png"),
    "graveworld": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld",
        "guilt-of-the-grave-world/grave-world-diaspora.png"),
    "graveworld-chase": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld-chase",
        "guilt-of-the-grave-world/grave-world-chase.png"),
    "graveworld-souffle": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld-souffle",
        "guilt-of-the-grave-world/grave-world-souffle.png"),
    "graveworld-barrow": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld-barrow",
        "guilt-of-the-grave-world/grave-world-barrow.png"),
    "graveworld-ledger": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld-ledger",
        "guilt-of-the-grave-world/grave-world-ledger.png"),
    "graveworld-table": (
        "guilt-of-the-grave-world/grave-world-console.js", "graveworld-table",
        "guilt-of-the-grave-world/grave-world-table.png"),
    "waffle": (
        "waffle-house-isekai/waffle-house-console.js", "waffle",
        "waffle-house-isekai/waffle-house-console.png"),
    "waffle-register": (
        "waffle-house-isekai/waffle-house-console.js", "waffle-register",
        "waffle-house-isekai/waffle-house-register.png"),
    "waffle-kitchen": (
        "waffle-house-isekai/waffle-house-console.js", "waffle-kitchen",
        "waffle-house-isekai/waffle-house-kitchen.png"),
    "waffle-close": (
        "waffle-house-isekai/waffle-house-console.js", "waffle-close",
        "waffle-house-isekai/waffle-house-closing.png"),
    "novarush-scene": (
        "battle-for-nova-rush/nova-rush-console.js", "novarush-scene",
        "battle-for-nova-rush/nova-rush-scene.png"),
    "campaign-loot": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign-loot",
        "season-of-ghosts/campaign-status-loot.png"),
    "campaign-act4": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign-act4",
        "season-of-ghosts/campaign-status-act4.png"),
    "campaign-threads": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign-threads",
        "season-of-ghosts/campaign-status-threads.png"),
    "campaign-act1": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign-act1",
        "season-of-ghosts/campaign-status-act1.png"),
    "campaign-hinterlands": (
        "season-of-ghosts/campaign-status-tracker.js", "campaign-hinterlands",
        "season-of-ghosts/campaign-status-hinterlands.png"),
}


def find_chrome():
    for exe in ("google-chrome", "chromium", "chromium-browser", "google-chrome-stable"):
        if shutil.which(exe):
            return [exe]
    if shutil.which("flatpak"):
        listed = subprocess.run(["flatpak", "list", "--app", "--columns=application"],
                                capture_output=True, text=True).stdout
        if "com.google.Chrome" in listed:
            return ["flatpak", "run", "com.google.Chrome"]
    sys.exit("No Chrome or Chromium found. Install one, or capture manually.")


def chrome(base, args):
    return subprocess.run(
        base + ["--headless=new", "--disable-gpu", "--hide-scrollbars",
                "--virtual-time-budget=5000"] + args,
        capture_output=True, text=True, timeout=120)


def serve():
    """Serve the repo on a free port, so a preview server already running on a
    fixed port doesn't collide with a capture run."""
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    handler = functools.partial(Quiet, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


def capture(base, port, name):
    macro, seed, out = SHOTS[name]
    url = f"http://127.0.0.1:{port}/tools/preview/?macro={macro}&seed={seed}"
    dest = OUT / out
    dest.parent.mkdir(parents=True, exist_ok=True)

    # Pass one: unclamped, so the harness can report how tall the console wants
    # to be. Same width as the capture, since the layout is width-dependent.
    dom = chrome(base, [f"--window-size={WIDTH},800", "--dump-dom", url + "&fit=1"]).stdout
    match = re.search(r"<title>preview:(\d+)</title>", dom)
    if not match:
        sys.exit(f"{name}: harness never finished rendering — check the page in a browser")
    height = min(int(match.group(1)) + CHROME_HEIGHT, MAX_HEIGHT)

    # Pass two: capture at that size, with the console's own clamp back in
    # force so a long one ends flush instead of being cut off mid-panel.
    chrome(base, [f"--window-size={WIDTH},{height}", f"--screenshot={dest}", url])
    if not dest.exists():
        sys.exit(f"{name}: chrome wrote no file")
    print(f"  {out}  {WIDTH}x{height}  {dest.stat().st_size // 1024} KB")


def main():
    names = sys.argv[1:] or list(SHOTS)
    unknown = [n for n in names if n not in SHOTS]
    if unknown:
        sys.exit(f"Unknown shot(s): {', '.join(unknown)}. Known: {', '.join(SHOTS)}")

    base = find_chrome()
    httpd, port = serve()
    print(f"serving {ROOT} on :{port}")
    try:
        for name in names:
            capture(base, port, name)
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
