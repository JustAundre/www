#!/usr/bin/env bash
template="$(<templates/guides.html)"
declare -A metadata
while IFS='' read -r -d '' document; do
	# Parse metadata
	mapfile -t lines < <(head -n 9 "${document}")
	metadata['degree']="${lines[1]}"
	metadata['description']="${lines[2]}"
	metadata['subtext']="${lines[3]}"
	metadata['release_date']="${lines[4]}"
	metadata['revision_date']="${lines[5]}"
	metadata['title']="${lines[8]:2}"
	metadata['url']="/docs/?q=${document/"${GITHUB_WORKSPACE}/docs/"/''}"
	echo "i: confirmed reception of guide ${metadata['title']@Q}."
	#
	# Fill out template
	tmp="${template/'DEGREE'/"${metadata['degree']}"}"
	tmp="${tmp/'TITLE'/"${metadata['title']}"}"
	tmp="${tmp/'URL'/"${metadata['url']}"}"
	tmp="${tmp/'RELEASE_DATE'/"${metadata['release_date']}"}"
	tmp="${tmp/'REVISION_DATE'/"${metadata['revision_date']}"}"
	tmp="${tmp/'DESCRIPTION'/"${metadata['description']}"}"
	tmp="${tmp/'SUBTEXT'/"${metadata['subtext']}"}"
	#
	# Export to file
	echo "${tmp}" >>"guides.html"
	echo "i: reached end of card generation for guide ${metadata['title']@Q}."
done < <(find "${GITHUB_WORKSPACE}/docs/guides" -mindepth 1 -type f -name '*.md' -print0 | sort -z)
