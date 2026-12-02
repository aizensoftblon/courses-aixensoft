import re
import urllib.request
import urllib.error
import urllib.parse
from pathlib import Path

CONFIG_JS = Path(__file__).resolve().parent.parent / "js" / "config.js"


def extract_urls(config_text: str):
    urls = []
    # Match quoted https://... URLs in config.js
    for m in re.finditer(r'["\'](https://[^"\']+)["\']', config_text):
        u = m.group(1)
        if "digitaloceanspaces.com" in u:
            urls.append(u)
    return list(dict.fromkeys(urls))


def check_url(url: str):
    parsed = urllib.parse.urlsplit(url)
    encoded_path = urllib.parse.quote(parsed.path, safe="/")
    safe_url = urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, encoded_path, parsed.query, parsed.fragment))
    req = urllib.request.Request(safe_url, method="HEAD")
    req.add_header("Origin", "https://epoxycraft.example.com")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            cors = resp.headers.get("Access-Control-Allow-Origin", "")
            return resp.status, cors, None
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("Access-Control-Allow-Origin", ""), str(e)
    except Exception as e:
        return 0, "", str(e)


def main():
    text = CONFIG_JS.read_text(encoding="utf-8")
    urls = extract_urls(text)
    print(f"Found {len(urls)} DigitalOcean Spaces URLs (including .en.vtt/.fr.vtt) to verify.")

    ok_count = 0
    fail_list = []

    for u in urls:
        status, cors, err = check_url(u)
        if status == 200:
            ok_count += 1
        else:
            fail_list.append((u, status, cors, err))
            print(f"[FAIL] {status} | CORS={cors!r} | {u} | {err}")

    print(f"\nSummary: {ok_count}/{len(urls)} returned HTTP 200 OK.")
    if fail_list:
        print(f"Failed: {len(fail_list)}")
    else:
        print("All links verified 200 OK!")


if __name__ == "__main__":
    main()
