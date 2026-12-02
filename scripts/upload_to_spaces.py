import os
import re
import json
import zipfile
from pathlib import Path
from dotenv import load_dotenv
import boto3
from botocore.config import Config
from botocore.exceptions import ClientError

BASE_DIR = Path(__file__).resolve().parent.parent
COURSE_DIR = BASE_DIR / "Curso de Resina Epoxica"
CONFIG_JS_PATH = BASE_DIR / "js" / "config.js"
TEMP_ZIP_PATH = BASE_DIR / "scripts" / "3D-Floors-HD-Design-Bank.zip"

EXCLUDED_IMAGE_DIRS = {"Personajes", "Superhéroes", "LG"}


def get_spaces_client():
    load_dotenv(BASE_DIR / ".env")
    key = os.getenv("DO_SPACES_KEY")
    secret = os.getenv("DO_SPACES_SECRET")
    region = os.getenv("DO_SPACES_REGION")
    endpoint = os.getenv("DO_SPACES_ENDPOINT")
    bucket = os.getenv("DO_SPACES_BUCKET")

    if not all([key, secret, region, endpoint, bucket]):
        raise RuntimeError("Missing DigitalOcean Spaces credentials in .env")

    if not endpoint.startswith("http"):
        endpoint = f"https://{endpoint}"

    # Ensure endpoint includes the region (e.g. https://nyc3.digitaloceanspaces.com)
    if region not in endpoint:
        endpoint = f"https://{region}.digitaloceanspaces.com"
    else:
        endpoint = endpoint.replace(f"https://{bucket}.", "https://").replace(f"http://{bucket}.", "http://")

    session = boto3.session.Session()
    client = session.client(
        "s3",
        region_name=region,
        endpoint_url=endpoint,
        aws_access_key_id=key,
        aws_secret_access_key=secret,
        config=Config(s3={"addressing_style": "virtual"}),
    )
    return client, bucket, endpoint


def configure_cors(client, bucket):
    cors_config = {
        "CORSRules": [
            {
                "AllowedHeaders": ["*"],
                "AllowedMethods": ["GET", "HEAD"],
                "AllowedOrigins": ["*"],
                "MaxAgeSeconds": 3600,
            }
        ]
    }
    client.put_bucket_cors(Bucket=bucket, CORSConfiguration=cors_config)
    print(f"[CORS] Configured GET/HEAD from * on bucket '{bucket}'")


def upload_file_resumable(client, bucket, local_path: Path, s3_key: str, content_type: str):
    local_size = local_path.stat().st_size
    try:
        head = client.head_object(Bucket=bucket, Key=s3_key)
        if head.get("ContentLength") == local_size:
            print(f"[SKIP] {s3_key} (already uploaded, {local_size} bytes)")
            return
    except ClientError as e:
        if e.response["Error"]["Code"] != "404":
            raise

    print(f"[UPLOAD] {local_path.name} -> s3://{bucket}/{s3_key} ({local_size / (1024*1024):.2f} MB)")
    client.upload_file(
        str(local_path),
        bucket,
        s3_key,
        ExtraArgs={
            "ACL": "public-read",
            "ContentType": content_type,
        },
    )


def collect_and_upload_videos(client, bucket, endpoint, source_dirs, s3_prefix, id_prefix):
    base_url = f"https://{bucket}.{endpoint.replace('https://', '').replace('http://', '')}"
    video_entries = []
    idx = 1

    for src_dir in source_dirs:
        if not src_dir.exists():
            print(f"[WARN] Directory not found: {src_dir}")
            continue

        all_files = sorted(src_dir.rglob("*"))
        for f in all_files:
            if not f.is_file():
                continue
            name_lower = f.name.lower()
            rel_path = f.relative_to(src_dir).as_posix()
            s3_key = f"{s3_prefix}{rel_path}"

            if name_lower.endswith(".mp4"):
                upload_file_resumable(client, bucket, f, s3_key, "video/mp4")
                video_url = f"{base_url}/{s3_key}"
                video_entries.append({
                    "id": f"{id_prefix}-{idx}",
                    "title": f.stem,
                    "duration": "HD",
                    "url": video_url,
                })
                idx += 1
            elif name_lower.endswith(".en.vtt") or name_lower.endswith(".fr.vtt"):
                upload_file_resumable(client, bucket, f, s3_key, "text/vtt")

    return video_entries


def build_and_upload_hd_bank(client, bucket, endpoint):
    img_root = COURSE_DIR / "IMÁGENES DE ALTA RESOLUCIÓN"
    if not img_root.exists():
        raise RuntimeError(f"HD Image Bank directory not found: {img_root}")

    print(f"[ZIP] Building clean commercial ZIP at {TEMP_ZIP_PATH} ...")
    with zipfile.ZipFile(TEMP_ZIP_PATH, "w", zipfile.ZIP_DEFLATED) as zf:
        for item in sorted(img_root.rglob("*")):
            if item.is_file():
                rel = item.relative_to(img_root)
                top_folder = rel.parts[0] if len(rel.parts) > 1 else ""
                if top_folder in EXCLUDED_IMAGE_DIRS:
                    continue
                zf.write(item, arcname=rel.as_posix())

    s3_key = "epoxycraft/tier-3-hd-bank/3D-Floors-HD-Design-Bank.zip"
    upload_file_resumable(client, bucket, TEMP_ZIP_PATH, s3_key, "application/zip")

    if TEMP_ZIP_PATH.exists():
        TEMP_ZIP_PATH.unlink()

    base_url = f"https://{bucket}.{endpoint.replace('https://', '').replace('http://', '')}"
    return f"{base_url}/{s3_key}"


def update_config_js(ideas_videos, jewelry_videos, floors_videos, hd_bank_url):
    content = CONFIG_JS_PATH.read_text(encoding="utf-8")

    content = re.sub(
        r"ideasVideos:\s*\[.*?\],",
        f"ideasVideos: {json.dumps(ideas_videos, indent=4, ensure_ascii=False)},",
        content,
        flags=re.DOTALL,
    )
    content = re.sub(
        r"jewelryVideos:\s*\[.*?\],",
        f"jewelryVideos: {json.dumps(jewelry_videos, indent=4, ensure_ascii=False)},",
        content,
        flags=re.DOTALL,
    )
    content = re.sub(
        r"floorsVideos:\s*\[.*?\],",
        f"floorsVideos: {json.dumps(floors_videos, indent=4, ensure_ascii=False)},",
        content,
        flags=re.DOTALL,
    )
    content = re.sub(
        r'(imageBank:\s*\{[^}]*?url:\s*")[^"]*(")',
        rf'\g<1>{hd_bank_url}\g<2>',
        content,
        flags=re.DOTALL,
    )

    CONFIG_JS_PATH.write_text(content, encoding="utf-8")
    print(f"[CONFIG] Updated {CONFIG_JS_PATH} with {len(ideas_videos)} ideas, {len(jewelry_videos)} jewelry, {len(floors_videos)} floors videos, and HD Bank URL.")


def main():
    client, bucket, endpoint = get_spaces_client()
    configure_cors(client, bucket)

    ideas_videos = collect_and_upload_videos(
        client, bucket, endpoint,
        [COURSE_DIR / "Ideas De Trabajos"],
        "epoxycraft/tier-1-ideas/",
        "idea",
    )

    jewelry_videos = collect_and_upload_videos(
        client, bucket, endpoint,
        [COURSE_DIR / "Curso completo Bisutería"],
        "epoxycraft/tier-2-jewelry/",
        "jewel",
    )

    floors_videos = collect_and_upload_videos(
        client, bucket, endpoint,
        [COURSE_DIR / "Curso completo Pisos", COURSE_DIR / "Tutorial_Resina_Mesa_y_Pisos"],
        "epoxycraft/tier-2-floors/",
        "floor",
    )

    hd_bank_url = build_and_upload_hd_bank(client, bucket, endpoint)
    update_config_js(ideas_videos, jewelry_videos, floors_videos, hd_bank_url)
    print("[DONE] All uploads and config.js update completed successfully.")


if __name__ == "__main__":
    main()
