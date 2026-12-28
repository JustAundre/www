#!/usr/bin/env python3
import json
import os
import re
import sys

import requests





#
# Aggregate Metadata for Projects
#
# Open filepath for I/O
path = "data/projects.json"
with open(path, "r", encoding="utf-8") as file:
	# Load data into memory
	try:
		metadata = json.load(file)
	except json.decoder.JSONDecodeError:
		print(f"E: JSON file {path} is not formatted correctly.")
		sys.exit(False)
	#
	# Aggregate additional data
	for project in metadata:

		response = requests.get(
			f"https://api.github.com/repos/{project['owner']}/{project['repository']}",
			timeout=10,
			headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}"},
		)
		response.raise_for_status()
		volatile_metadata = response.json()

		project["description"] = None
		project["subtext"] = None
		split = re.search("^(.*?) // (.*?)$", volatile_metadata["description"])
		if split:
			project["description"] = split.group(1)
			project["subtext"] = split.group(2)

		project["licenseUrl"] = None
		project["licenseName"] = None
		if volatile_metadata["license"] != None:
			response = requests.get(volatile_metadata["license"]["url"], timeout=10)
			response.raise_for_status()
			license_metadata = response.json()
			project["licenseUrl"] = license_metadata["html_url"]
			project["licenseName"] = volatile_metadata["license"]["name"]

		project["sourceUrl"] = volatile_metadata["html_url"]
		project["wikiUrl"] = f"/docs/?q=projects/{project['repository']}/Home.md"
#
# Write data
with open("data/projects.json", "w+", encoding="utf-8") as file:
	file.write(json.dumps(metadata, indent=None, sort_keys=True, ensure_ascii=False))
