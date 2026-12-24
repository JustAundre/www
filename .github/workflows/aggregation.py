#!/usr/bin/env python3
import json
import re
import requests

with open("data/projects.json", "r", encoding="utf-8") as file:
	metadata = json.load(file)

for project in metadata:
	response = requests.get(
		f"https://api.github.com/repos/{project["owner"]}/{project["repository"]}",
		timeout=10
	)
	response.raise_for_status()
	volatile_metadata = response.json()

	project["description"] = None
	project["subtext"] = None
	split = re.search("^(.*?) // (.*?)$", volatile_metadata["description"])
	if split:
		project["description"] = split.group(1)
		project["subtext"] = split.group(2)

	project["license_url"] = None
	project["license_name"] = None
	if project["license"] != None:
		response = requests.get(
			volatile_metadata["license"]["url"],
			timeout=10
		)
		response.raise_for_status()
		license_metadata = response.json()
		project["license_url"] = license_metadata["html_url"]
		project["license_name"] = volatile_metadata["license"]["name"]

	project["source_url"] = volatile_metadata["html_url"]
	project["wiki_url"] = f"/docs/?q=projects/{project["repository"]}/Home.md"

with open("data/projects.json", "w", encoding="utf-8") as file:
	file.write(json.dumps(metadata, indent=None, sort_keys=True, ensure_ascii=False))
