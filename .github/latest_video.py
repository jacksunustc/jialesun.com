"""Read PigYue's public Atom feed and write only the latest video metadata."""
from datetime import datetime, timezone
import json
import re
from urllib.request import urlopen
from xml.etree import ElementTree

CHANNEL = "UCfS8K1Qn20ZwnhPGR5iKfhw"
FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def latest(xml):
    now = datetime.now(timezone.utc)
    videos = []
    for entry in ElementTree.fromstring(xml).findall("a:entry", NS):
        if entry.findtext("yt:channelId", "", NS) != CHANNEL:
            continue
        video_id = entry.findtext("yt:videoId", "", NS)
        title = entry.findtext("a:title", "", NS).strip()
        if not title or not re.fullmatch(r"[\w-]{11}", video_id, re.ASCII):
            continue
        published = datetime.fromisoformat(entry.findtext("a:published", "", NS).replace("Z", "+00:00"))
        if published <= now:
            videos.append((published, video_id, title))
    if not videos:
        raise ValueError("No published videos found for PigYue")
    _, video_id, title = max(videos)
    return {"id": video_id, "title": title}


if __name__ == "__main__":
    with urlopen(FEED, timeout=25) as response:
        video = latest(response.read(2_000_000))
    print(json.dumps(video, ensure_ascii=False))
