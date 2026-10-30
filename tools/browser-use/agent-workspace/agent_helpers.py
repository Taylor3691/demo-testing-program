"""Small observation/assertion helpers; the agent chooses the browser actions."""

import html as _html
import json as _json
import os as _os
from pathlib import Path as _Path
import time as _time

from browser_harness import helpers as _browser


def demo_wait_for(predicate, description, timeout=10):
    deadline = _time.monotonic() + timeout
    while _time.monotonic() < deadline:
        value = predicate()
        if value:
            return value
        _time.sleep(0.2)
    raise AssertionError(f"Timed out waiting for {description}")


def demo_ax_nodes(role, name=None):
    return [node for node in _browser.cdp("Accessibility.getFullAXTree")["nodes"]
            if not node.get("ignored") and node.get("role", {}).get("value") == role
            and (name is None or node.get("name", {}).get("value") == name)]


def demo_ax_center(role, name=None, index=0):
    nodes = demo_wait_for(lambda: demo_ax_nodes(role, name), f"{role} {name or ''}")
    points = _browser.cdp("DOM.getBoxModel", backendNodeId=nodes[index]["backendDOMNodeId"])["model"]["content"]
    return sum(points[0::2]) / 4, sum(points[1::2]) / 4


def demo_assert_equal(label, actual, expected, scenario="checkpoints"):
    """Persist real values and capture failures before raising a Python assertion."""
    folder = _Path(_os.environ["ESHOP_EVIDENCE_DIR"])
    folder.mkdir(parents=True, exist_ok=True)
    results_path = folder / "checkpoints.json"
    rows = _json.loads(results_path.read_text(encoding="utf-8")) if results_path.exists() else []
    passed = actual == expected
    row = {"scenario": scenario, "label": label, "expected": expected,
           "actual": actual, "status": "PASS" if passed else "FAIL"}
    if not passed:
        try:
            filename = f"failure-{len(rows)+1:03d}.png"
            _browser.capture_screenshot(str(folder / filename))
            row["screenshot"] = filename
        except Exception as error:
            row["screenshot_error"] = str(error)
    rows.append(row)
    results_path.write_text(_json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[{row['status']}] {label}: expected={expected!r}, actual={actual!r}", flush=True)
    assert actual == expected, f"{label}: expected {expected!r}, got {actual!r}"
    return row


def demo_report():
    """Render observed checkpoints, without driving or deciding any browser action."""
    folder = _Path(_os.environ["ESHOP_EVIDENCE_DIR"])
    rows = _json.loads((folder / "checkpoints.json").read_text(encoding="utf-8"))
    table = []
    for row in rows:
        screenshot = row.get("screenshot")
        evidence = f'<a href="{_html.escape(screenshot)}">Screenshot</a>' if screenshot else ""
        cells = "".join(f"<td>{_html.escape(str(row[key]))}</td>"
                        for key in ("scenario", "label", "expected", "actual"))
        table.append(f'<tr>{cells}<td class="{row["status"]}">{row["status"]}</td><td>{evidence}</td></tr>')
    passed = sum(row["status"] == "PASS" for row in rows)
    document = ("<!doctype html><html lang='en'><meta charset='utf-8'>"
                "<title>Agent-driven Browser Use checkpoints</title><style>"
                "body{font:18px system-ui;background:white;color:#171717;margin:32px}"
                "table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:10px;text-align:left}"
                ".PASS{color:#166534}.FAIL{color:#b91c1c}</style><h1>Agent-driven Browser Use CLI</h1>"
                "<p>The agent chose actions live. Browser Use supplied browser control. Python supplied assertions and this report.</p>"
                f"<p>{passed} passed, {len(rows)-passed} failed checkpoints</p><table><tr>"
                "<th>Scenario</th><th>Checkpoint</th><th>Expected</th><th>Actual</th><th>Status</th><th>Evidence</th></tr>"
                + "".join(table) + "</table></html>")
    target = folder / "report.html"
    target.write_text(document, encoding="utf-8")
    print(f"Report: {target}", flush=True)
    return str(target)
