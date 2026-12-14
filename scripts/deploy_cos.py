# -*- coding: utf-8 -*-
"""Deploy the site to Tencent COS (run in GitHub Actions).

Reads COS_SECRET_ID / COS_SECRET_KEY / COS_BUCKET / COS_REGION from env.
Uploads every site file with the correct key and public-read ACL, and removes
remote objects that no longer exist locally.
"""
import hashlib
import hmac
import os
import sys
import time
import urllib.parse
import urllib.request
import re
import html as htmllib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECRET_ID = os.environ.get("COS_SECRET_ID", "")
SECRET_KEY = os.environ.get("COS_SECRET_KEY", "")
BUCKET = os.environ.get("COS_BUCKET", "atsu-web-1540916600")
REGION = os.environ.get("COS_REGION", "ap-hongkong")
HOST = f"{BUCKET}.cos.{REGION}.myqcloud.com"

TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".pdf": "application/pdf",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".ico": "image/x-icon",
}


def sign(method, path, params, key_time):
    param_str = "&".join(f"{k}={v}" for k, v in sorted(params))
    header_str = "host=" + urllib.parse.quote(HOST, safe="-_.~")
    http_string = f"{method.lower()}\n{path}\n{param_str}\n{header_str}\n"
    sts = "sha1\n" + key_time + "\n" + hashlib.sha1(http_string.encode()).hexdigest() + "\n"
    sk = hmac.new(SECRET_KEY.encode(), key_time.encode(), hashlib.sha1).hexdigest()
    sig = hmac.new(sk.encode(), sts.encode(), hashlib.sha1).hexdigest()
    return (
        "q-sign-algorithm=sha1"
        f"&q-ak={SECRET_ID}&q-sign-time={key_time}&q-key-time={key_time}"
        "&q-header-list=host"
        f"&q-url-param-list={';'.join(k for k, _ in sorted(params))}"
        f"&q-signature={sig}"
    )


def request(method, key="", params=None, body=None, content_type=None):
    params = params or []
    path = "/" + urllib.parse.quote(key, safe="/")
    enc = [(k, urllib.parse.quote(str(v), safe="-_.~")) for k, v in params]
    now = int(time.time())
    key_time = f"{now};{now + 3600}"
    url = f"https://{HOST}{path}" + ("?" + "&".join(f"{k}={v}" for k, v in enc) if enc else "")
    req = urllib.request.Request(url, method=method, data=body)
    req.add_header("Authorization", sign(method, path, enc, key_time))
    req.add_header("Host", HOST)
    if content_type:
        req.add_header("Content-Type", content_type)
    if method == "PUT":
        req.add_header("x-cos-acl", "public-read")
    with urllib.request.urlopen(req, timeout=120) as resp:
        return resp.status, resp.read()


def list_objects():
    keys, marker = [], ""
    while True:
        params = [("max-keys", 1000)]
        if marker:
            params.append(("marker", marker))
        _, data = request("GET", "", params)
        xml = data.decode("utf-8", "replace")
        for block in re.findall(r"<Contents>(.*?)</Contents>", xml, re.S):
            m = re.search(r"<Key>(.*?)</Key>", block, re.S)
            if m:
                keys.append(htmllib.unescape(m.group(1)))
        if "<IsTruncated>true</IsTruncated>" not in xml:
            break
        m = re.search(r"<NextMarker>(.*?)</NextMarker>", xml, re.S)
        if not m:
            break
        marker = htmllib.unescape(m.group(1))
    return keys


def main():
    if not SECRET_ID or not SECRET_KEY:
        print("COS secrets are not configured; skip deployment.")
        return 0

    desired = {}
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in (".git", ".github", "scripts")]
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, ROOT).replace("\\", "/")
            desired[rel] = full

    print(f"uploading {len(desired)} files ...")
    for rel, full in sorted(desired.items()):
        ext = os.path.splitext(rel)[1].lower()
        with open(full, "rb") as f:
            body = f.read()
        status, _ = request("PUT", rel, body=body, content_type=TYPES.get(ext, "application/octet-stream"))
        if status not in (200, 204):
            print(f"FAIL {rel}: {status}")
            return 1

    remote = list_objects()
    stale = [k for k in remote if k not in desired]
    print(f"removing {len(stale)} stale objects ...")
    for k in stale:
        request("DELETE", k)
        print("  -", k)

    print("deploy done")
    return 0


if __name__ == "__main__":
    sys.exit(main())
