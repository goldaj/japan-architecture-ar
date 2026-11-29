"""Headless Chromium + fake webcam. Real browser transport, no AI/GPU or physical device."""
import json
import os
import socket
import subprocess
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]

def main():
    port = free_port()
    scope_port = free_port()
    while port == scope_port:
        scope_port = free_port()
    base = f"http://127.0.0.1:{port}"
    env = dict(os.environ, JAPAN_AR_PORT=str(port), JAPAN_AR_SCOPE_PORT=str(scope_port))
    server = subprocess.Popen(["node", "live/server.mjs"], cwd=ROOT, env=env)
    try:
        for _ in range(60):
            try:
                with urllib.request.urlopen(base+"/healthz", timeout=1) as r:
                    assert json.load(r)["scopeModelValidated"] is False
                break
            except OSError:
                time.sleep(.15)
        else:
            raise RuntimeError("local server not ready")
        with sync_playwright() as p:
            executable = os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE")
            options = {"executable_path": executable} if executable else {}
            browser = p.chromium.launch(headless=True, args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--no-sandbox"], **options)
            context = browser.new_context(permissions=["camera"], accept_downloads=True)
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.goto(base)
            page.locator("#camera").click()
            page.wait_for_function("document.querySelector('#stage').dataset.source === 'original'")
            page.locator("#connect").click()
            page.locator("#japan").click()
            page.wait_for_function("document.querySelector('#stage').dataset.source === 'output'", timeout=25000)
            assert "sans IA" in page.locator("#source-label").inner_text()
            page.wait_for_timeout(500)
            page.locator("#reveal").click()
            page.wait_for_function("document.querySelector('#stage').dataset.source === 'original'")
            with page.expect_download() as downloaded:
                page.locator("#report").click()
            report = json.loads(Path(downloaded.value.path()).read_text())
            assert report["engineKind"] == "control"
            assert report["metrics"]["output"]["presentedCallbacks"] > 0
            assert report["metrics"]["raw"]["presentedCallbacks"] > 0
            assert report["metrics"]["revealRequestToRawDrawMs"]["count"] == 1
            page.locator("#disconnect").click()
            page.locator("#engine").select_option("scope")
            page.locator("#connect").click()
            page.wait_for_function("document.querySelector('#status').textContent.includes('Échec connexion')", timeout=20000)
            assert page.locator("#connect").is_enabled()
            assert page.locator("#stage").get_attribute("data-source") == "original"
            page.locator("#stop-camera").click()
            page.wait_for_function("document.querySelector('#stage').dataset.source === 'none'")
            assert page.evaluate("document.querySelector('#input').srcObject === null && document.querySelector('#generated').srcObject === null")
            assert not errors, errors
            context.close()
            browser.close()
        print("OK: fake camera, WebRTC loopback, reveal, metrics, missing Scope fallback, stop")
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()
            server.wait()

if __name__ == "__main__":
    main()
