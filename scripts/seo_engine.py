#!/usr/bin/env python3
"""
WorkFlowora Studio — Autonomous SEO Engine (v1.0)
Zero-dependency Python 3 engine for GitHub Pages (https://www.workflowora.com)

What it does on every push / weekly schedule (100% AdSense-safe — NEVER modifies HTML, CNAME, or ads.txt):
1. Smart Git-Based sitemap.xml Generator (real per-file git commit lastmod, zero fake-date spam)
2. Full Technical SEO, Schema JSON-LD & AdSense Hygiene Auditor
3. Internal Link Graph & Orphan/Under-Linked Pillar Page Analyzer
4. Instant IndexNow Auto-Ping (Bing, Yahoo, DuckDuckGo, AI Search) for changed URLs
5. Generates a rich Markdown dashboard in GitHub Actions Job Summary ($GITHUB_STEP_SUMMARY)
"""

import os
import re
import sys
import json
import subprocess
import urllib.request
import urllib.error
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from collections import defaultdict

# --- CONFIGURATION ---
SITE_URL = "https://www.workflowora.com"
HOST = "www.workflowora.com"
GTM_ID = "GTM-TSRSH3VS"
ADSENSE_PUB_ID = "ca-pub-8731058976498303"
INDEXNOW_KEY = "wf9a4c7e2b8d1f603a5c9e2b4d8f1a3c"

LEGAL_PAGES = {
    "about-us.html",
    "contact-us.html",
    "disclaimer.html",
    "editorial-policy.html",
    "privacy-policy.html",
    "terms-and-conditions.html",
}
HUB_PAGES = {
    "workflow-pulse.html",
    "financial-glossary.html",
    "free-templates-vault.html",
}
EXCLUDED_HTML = {"404.html"}
VERIFICATION_PREFIXES = ("pinterest-", "google", "yandex_", "baidu_verify_", "nortonsw_")


def is_verification_html(filename: str) -> bool:
    low = filename.lower()
    return low.endswith(".html") and any(low.startswith(pref) for pref in VERIFICATION_PREFIXES)


class PageSEOParser(HTMLParser):
    """Lightweight stdlib HTML parser extracting SEO, schema, and link signals."""

    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title_parts = []
        self.in_h1 = False
        self.h1_count = 0
        self.h1_texts = []
        self.current_h1 = []
        self.in_jsonld = False
        self.jsonld_blocks = []
        self.current_jsonld = []
        self.meta_description = ""
        self.meta_robots = ""
        self.canonical = ""
        self.links = []

    def handle_starttag(self, tag, attrs):
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        t = tag.lower()

        if t == "title":
            self.in_title = True
        elif t == "h1":
            self.in_h1 = True
            self.h1_count += 1
            self.current_h1 = []
        elif t == "meta":
            name = attr_map.get("name", "").lower()
            if name == "description":
                self.meta_description = attr_map.get("content", "").strip()
            elif name == "robots":
                self.meta_robots = attr_map.get("content", "").strip().lower()
        elif t == "link":
            rel = attr_map.get("rel", "").lower()
            if "canonical" in rel.split():
                self.canonical = attr_map.get("href", "").strip()
        elif t == "script":
            stype = attr_map.get("type", "").lower()
            if stype == "application/ld+json":
                self.in_jsonld = True
                self.current_jsonld = []
        elif t == "a":
            href = attr_map.get("href", "").strip()
            if href:
                self.links.append(href)

    def handle_endtag(self, tag):
        t = tag.lower()
        if t == "title":
            self.in_title = False
        elif t == "h1":
            self.in_h1 = False
            self.h1_texts.append("".join(self.current_h1).strip())
        elif t == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonld_blocks.append("".join(self.current_jsonld).strip())

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)
        if self.in_h1:
            self.current_h1.append(data)
        if self.in_jsonld:
            self.current_jsonld.append(data)

    @property
    def title(self):
        return re.sub(r"\s+", " ", "".join(self.title_parts)).strip()


def get_git_lastmod(repo_root: Path, filename: str) -> str:
    """Return true last-modified YYYY-MM-DD from git history; fallback to file mtime."""
    try:
        out = subprocess.check_output(
            ["git", "log", "-1", "--format=%cs", "--", filename],
            cwd=str(repo_root),
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        if re.match(r"^\d{4}-\d{2}-\d{2}$", out):
            return out
    except Exception:
        pass
    mtime = (repo_root / filename).stat().st_mtime
    return datetime.fromtimestamp(mtime, tz=timezone.utc).strftime("%Y-%m-%d")


def get_changed_html_files(repo_root: Path) -> list[str]:
    """Return root HTML files modified in the latest git commit."""
    try:
        out = subprocess.check_output(
            ["git", "diff", "--name-only", "HEAD~1", "HEAD"],
            cwd=str(repo_root),
            stderr=subprocess.DEVNULL,
            text=True,
        )
        changed = []
        for line in out.splitlines():
            line = line.strip()
            if line.endswith(".html") and "/" not in line and line not in EXCLUDED_HTML and not is_verification_html(line):
                if (repo_root / line).exists():
                    changed.append(line)
        return changed
    except Exception:
        return []


def file_to_url(filename: str) -> str:
    return f"{SITE_URL}/" if filename == "index.html" else f"{SITE_URL}/{filename}"


def get_priority_and_freq(filename: str) -> tuple[str, str]:
    if filename == "index.html":
        return "1.0", "weekly"
    if filename == "workflow-pulse.html":
        return "0.9", "weekly"
    if filename in HUB_PAGES:
        return "0.8", "monthly"
    if filename in LEGAL_PAGES:
        return "0.6", "yearly"
    return "0.9", "monthly"


def normalize_internal_target(href: str) -> str | None:
    """Resolve an internal HTML link href to a root filename, or None if external/anchor."""
    if not href or href.startswith(("#", "mailto:", "tel:", "javascript:")):
        return None
    clean = href.split("#")[0].split("?")[0].strip()
    if not clean:
        return None
    if clean.startswith(("http://", "https://")):
        if clean.startswith(SITE_URL):
            clean = clean[len(SITE_URL):]
        else:
            return None
    clean = clean.lstrip("/")
    if clean == "":
        return "index.html"
    if clean.endswith(".html"):
        return clean
    return None


def build_sitemap(repo_root: Path, indexable_files: list[str]) -> tuple[str, bool]:
    """Generate clean sitemap.xml using true git commit dates. Returns (xml, changed)."""
    ordered = ["index.html"] + sorted(f for f in indexable_files if f != "index.html")
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for fname in ordered:
        loc = file_to_url(fname)
        lastmod = get_git_lastmod(repo_root, fname)
        priority, freq = get_priority_and_freq(fname)
        lines.extend([
            "  <url>",
            f"    <loc>{loc}</loc>",
            f"    <lastmod>{lastmod}</lastmod>",
            f"    <changefreq>{freq}</changefreq>",
            f"    <priority>{priority}</priority>",
            "  </url>",
        ])
    lines.append("</urlset>")
    new_xml = "\n".join(lines) + "\n"

    sitemap_path = repo_root / "sitemap.xml"
    old_xml = sitemap_path.read_text(encoding="utf-8") if sitemap_path.exists() else ""
    changed = old_xml != new_xml
    if changed and os.environ.get("DRY_RUN", "0") != "1":
        sitemap_path.write_text(new_xml, encoding="utf-8")
    return new_xml, changed


def ping_indexnow(urls: list[str]) -> str:
    """Submit changed URLs to IndexNow (Bing, Yahoo, DuckDuckGo, Copilot)."""
    if not urls:
        return "Skipped (no HTML URLs modified in this commit)."
    if os.environ.get("SKIP_INDEXNOW", "0") == "1":
        return f"Dry-run skipped ({len(urls)} URLs ready)."

    payload = {
        "host": HOST,
        "key": INDEXNOW_KEY,
        "keyLocation": f"{SITE_URL}/{INDEXNOW_KEY}.txt",
        "urlList": urls[:100],
    }
    req = urllib.request.Request(
        "https://api.indexnow.org/IndexNow",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return f"Success (HTTP {resp.status}) — submitted {len(urls)} URL(s)."
    except urllib.error.HTTPError as e:
        return f"Warning (HTTP {e.code}) — IndexNow did not accept yet (verify {INDEXNOW_KEY}.txt is live)."
    except Exception as e:
        return f"Warning (Network) — {e}"


def audit_site(repo_root: Path):
    errors = []
    warnings = []

    # 1. Root infrastructure checks
    cname_path = repo_root / "CNAME"
    if not cname_path.exists() or HOST not in cname_path.read_text(encoding="utf-8"):
        errors.append(f"Missing or invalid `CNAME` (expected `{HOST}`).")

    ads_txt = repo_root / "ads.txt"
    if not ads_txt.exists() or ADSENSE_PUB_ID.replace("ca-", "") not in ads_txt.read_text(encoding="utf-8"):
        errors.append("Missing or invalid `ads.txt` publisher entry.")

    robots_txt = repo_root / "robots.txt"
    if not robots_txt.exists() or f"{SITE_URL}/sitemap.xml" not in robots_txt.read_text(encoding="utf-8"):
        warnings.append("`robots.txt` is missing or does not reference `sitemap.xml`.")

    if not (repo_root / "llms.txt").exists():
        warnings.append("`llms.txt` not found in root.")

    # 2. Scan all root HTML files
    all_html = sorted(p.name for p in repo_root.glob("*.html"))
    all_html_set = set(all_html)
    indexable_files = []

    titles_seen = defaultdict(list)
    descs_seen = defaultdict(list)
    inbound_links = defaultdict(set)
    outbound_links = defaultdict(set)
    broken_links = []
    schema_types_by_page = {}

    for fname in all_html:
        if is_verification_html(fname):
            continue
        raw = (repo_root / fname).read_text(encoding="utf-8", errors="replace")
        parser = PageSEOParser()
        parser.feed(raw)

        # AdSense invalid slot guardrail (global — even on 404)
        if 'data-ad-slot="auto"' in raw or "data-ad-slot='auto'" in raw:
            errors.append(f"`{fname}` contains invalid `data-ad-slot=\"auto\"` (causes AdSense issues).")

        # GTM & AdSense presence
        if GTM_ID not in raw:
            warnings.append(f"`{fname}` missing GTM container `{GTM_ID}`.")
        if ADSENSE_PUB_ID not in raw and fname not in EXCLUDED_HTML:
            errors.append(f"`{fname}` missing AdSense account `{ADSENSE_PUB_ID}`.")

        # JSON-LD validation
        types_found = []
        for idx, block in enumerate(parser.jsonld_blocks, 1):
            try:
                data = json.loads(block)
                items = data if isinstance(data, list) else [data]
                for item in items:
                    if isinstance(item, dict):
                        if "@graph" in item and isinstance(item["@graph"], list):
                            for g in item["@graph"]:
                                if isinstance(g, dict) and "@type" in g:
                                    types_found.append(str(g["@type"]))
                        elif "@type" in item:
                            types_found.append(str(item["@type"]))
            except json.JSONDecodeError as e:
                errors.append(f"`{fname}` has invalid JSON-LD block #{idx}: {e.msg}")
        schema_types_by_page[fname] = types_found

        # Internal link graph
        for href in parser.links:
            target = normalize_internal_target(href)
            if not target:
                continue
            if target not in all_html_set:
                broken_links.append((fname, href))
            elif target != fname:
                outbound_links[fname].add(target)
                inbound_links[target].add(fname)

        if fname in EXCLUDED_HTML or "noindex" in parser.meta_robots:
            continue

        indexable_files.append(fname)

        # Title checks
        if not parser.title:
            errors.append(f"`{fname}` is missing `<title>`.")
        else:
            titles_seen[parser.title].append(fname)
            if len(parser.title) < 25 or len(parser.title) > 75:
                warnings.append(f"`{fname}` title length is {len(parser.title)} chars (ideal: 30–68).")

        # Meta description checks
        if not parser.meta_description:
            errors.append(f"`{fname}` is missing `<meta name=\"description\">`.")
        else:
            descs_seen[parser.meta_description].append(fname)
            if len(parser.meta_description) < 90 or len(parser.meta_description) > 175:
                warnings.append(f"`{fname}` meta description is {len(parser.meta_description)} chars (ideal: 110–160).")

        # Canonical check
        expected_canonical = file_to_url(fname)
        if not parser.canonical:
            errors.append(f"`{fname}` missing `<link rel=\"canonical\">`.")
        elif parser.canonical != expected_canonical:
            warnings.append(f"`{fname}` canonical `{parser.canonical}` != expected `{expected_canonical}`.")

        # H1 check
        if parser.h1_count == 0:
            errors.append(f"`{fname}` has no `<h1>` tag.")
        elif parser.h1_count > 1:
            warnings.append(f"`{fname}` has {parser.h1_count} `<h1>` tags (prefer 1).")

        # Pillar guide schema check
        if fname not in LEGAL_PAGES and fname != "index.html" and not types_found:
            warnings.append(f"`{fname}` has no JSON-LD structured data.")

    # Duplicate titles/descriptions
    for t, files in titles_seen.items():
        if len(files) > 1:
            errors.append(f"Duplicate `<title>` across {', '.join(files)}.")
    for d, files in descs_seen.items():
        if len(files) > 1:
            errors.append(f"Duplicate meta description across {', '.join(files)}.")

    for src, href in broken_links:
        errors.append(f"Broken internal link in `{src}` -> `{href}`.")

    # 3. Build smart git-based sitemap
    _, sitemap_changed = build_sitemap(repo_root, indexable_files)

    # 4. Internal Link Graph Analysis (Layer 3)
    pillar_pages = [f for f in indexable_files if f not in LEGAL_PAGES and f != "index.html"]
    orphan_pages = [f for f in pillar_pages if len(inbound_links[f]) == 0]
    underlinked_pages = sorted(
        [(f, len(inbound_links[f])) for f in pillar_pages if 0 < len(inbound_links[f]) < 3],
        key=lambda x: x[1],
    )
    top_linked = sorted(
        [(f, len(inbound_links[f])) for f in pillar_pages],
        key=lambda x: -x[1],
    )[:5]

    # 5. IndexNow Ping
    force_all = os.environ.get("PING_ALL_URLS", "0") == "1"
    if force_all:
        urls_to_ping = [file_to_url(f) for f in indexable_files]
    else:
        changed_files = get_changed_html_files(repo_root)
        urls_to_ping = [file_to_url(f) for f in changed_files]
    indexnow_status = ping_indexnow(urls_to_ping)

    # 6. Render Markdown Summary Report
    report_lines = [
        "# WorkFlowora Autonomous SEO Engine — Audit Report",
        "",
        f"- **Site:** {SITE_URL}",
        f"- **Indexable Pages:** `{len(indexable_files)}` (Total HTML files: `{len(all_html)}`)",
        f"- **Sitemap (`sitemap.xml`):** {'Updated (git-verified dates)' if sitemap_changed else 'Up to date'}",
        f"- **IndexNow Ping:** {indexnow_status}",
        f"- **Critical Errors:** `{len(errors)}` | **Warnings:** `{len(warnings)}`",
        "",
    ]

    if errors:
        report_lines.append("## Critical Errors (Fix Immediately)")
        for e in errors:
            report_lines.append(f"- ❌ {e}")
        report_lines.append("")
    else:
        report_lines.append("## Technical & AdSense Guardrail")
        report_lines.append("- ✅ **0 Critical Errors** — All canonicals, JSON-LD schemas, internal links, GTM, and AdSense tags passed!")
        report_lines.append("")

    if warnings:
        report_lines.append("## Optimization Warnings")
        for w in warnings[:25]:
            report_lines.append(f"- ⚠️ {w}")
        if len(warnings) > 25:
            report_lines.append(f"- ... and {len(warnings) - 25} more warnings.")
        report_lines.append("")

    report_lines.append("## Internal Link Graph (Topical Authority Layer 3)")
    if orphan_pages:
        report_lines.append(f"- 🚨 **Orphan Pages (0 inbound links):** {', '.join(f'`{p}`' for p in orphan_pages)}")
    else:
        report_lines.append("- ✅ **0 Orphan Pages** — Every pillar guide/hub has at least 1 internal link.")

    if underlinked_pages:
        report_lines.append("- 🔗 **Under-Linked Pillar Pages (<3 inbound links — add contextual links from related guides):**")
        for page, count in underlinked_pages[:12]:
            report_lines.append(f"  - `{page}` — **{count}** inbound link(s)")
    else:
        report_lines.append("- ✅ **Strong Internal Link Mesh** — All pillar pages have 3+ inbound links.")

    if top_linked:
        report_lines.append("- 🏆 **Most Linked Pillar Pages:** " + ", ".join(f"`{p}` ({c})" for p, c in top_linked))
    report_lines.append("")

    report_md = "\n".join(report_lines)
    print(report_md)

    summary_file = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_file:
        with open(summary_file, "a", encoding="utf-8") as sf:
            sf.write(report_md + "\n")

    if errors and os.environ.get("FAIL_ON_ERROR", "1") == "1":
        sys.exit(1)


if __name__ == "__main__":
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(".").resolve()
    audit_site(root)
