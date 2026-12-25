#!/usr/bin/env python3
import json
import os
import re





#
# Aggregate Metadata for Guides
#
# Helper function to print a warning
def formatWarn(path, line):
	print(f"W: {path}: Metadata formatting error on line {line}")
#
# Loop over each filepath
blogs = []
dir = "docs/guides"
for filename in os.listdir("docs/guides"):
	# Open each filepath
	path = f"{dir}/{filename}"
	with open(path, "r", encoding="utf-8") as file:
		# (Re)set line count & per-blog metadata
		lineCount = 0
		blog = {}
		reading = False
		for line in file:
			# Increment line count
			lineCount+=1
			#
			# Strip trailing whitespace
			line = line.rstrip()
			#
			# Check for title
			if line[0:2] == "# ":
				if blog.get("title"):
					formatWarn(path, lineCount)
					continue
				blog["title"] = line[2:]
			#
			# Check for opening tag
			if line == "<!--METADATA":
				if reading:
					formatWarn(path, lineCount)
					continue
				reading = True
				continue
			#
			# Check for closing tag
			if line == "METADATA-->":
				if not reading:
					formatWarn(path, lineCount)
					continue
				reading = False
				break
			#
			# Check for key/value pair
			if reading:
				keyValuePair = re.search("^(.+?): (.+?)$", line)
				if not keyValuePair:
					formatWarn(path, lineCount)
					continue
				blog[keyValuePair[1]] = keyValuePair[2]
			else:
				continue
		blogs.append(blog)
#
# Write data
with open("data/guides.json", "w+", encoding="utf-8") as file:
	file.write(json.dumps(blogs, indent=None, sort_keys=True, ensure_ascii=False))
