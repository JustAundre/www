#!/usr/bin/env bash
GITHUB_WORKSPACE="$(git rev-parse --show-toplevel)"
cd "${GITHUB_WORKSPACE}/static/html/cards" || exit 1
template="$(<templates/projects.html)"
declare -A metadata
while IFS=$'\n' read -r -d '~' 'metadata[title]' 'metadata[degree]' 'metadata[owner]' 'metadata[repo]'; do
	# Fetch external metadata
	echo "i: confirmed reception of project ${metadata['title']@Q}."
	response="$(curl -s -L -H 'Accept: application/vnd.github+json' "https://api.github.com/repos/${metadata[owner]}/${metadata[repo]}")"
	#
	# Parse JSON for desired metadata
	# NOT IN USE YET metadata['stargazers_count']="$(jq -r '.stargazers_count' <<<"${response}")"
	merged_description="$(jq -r '.description' <<<"${response}")"
	[[ ${merged_description} =~ ^(.*?)' // ' ]]
	metadata['description']="${BASH_REMATCH[1]}"
	[[ ${merged_description} =~ ' // '(.*?)$ ]]
	metadata['subtext']="${BASH_REMATCH[1]}"
	metadata['source_url']="$(jq -r '.html_url' <<<"${response}")"
	metadata['license_name']="$(jq -r '.license.name' <<<"${response}")"
	metadata['license_url']="$(curl -s "$(jq -r .license.url <<<"${response}")" | jq -r .html_url)"
	#
	# Construct Wiki URL
	metadata['wiki_url']="/docs/?q=projects/${metadata['repo']}/Home.md"
	#
	# Fill out template
	tmp="${template/'DEGREE'/"${metadata['degree']}"}"
	tmp="${tmp/'TITLE'/"${metadata['title']}"}"
	tmp="${tmp/'SOURCE_URL'/"${metadata['source_url']}"}"
	tmp="${tmp/'WIKI_URL'/"${metadata['wiki_url']}"}"
	tmp="${tmp/'LICENSE_NAME'/"${metadata['license_name']}"}"
	tmp="${tmp/'LICENSE_URL'/"${metadata['license_url']}"}"
	tmp="${tmp/'DESCRIPTION'/"${metadata['description']}"}"
	tmp="${tmp/'SUBTEXT'/"${metadata['subtext']}"}"
	#
	# Export to file
	echo "${tmp}" >>"projects.html"
	echo "i: reached end of card (re)generation for project ${metadata['title']@Q}."
done <metadata/projects.txt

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
	echo "i: reached end of card (re)generation for guide ${metadata['title']@Q}."
done < <(find "${GITHUB_WORKSPACE}/docs/guides" -mindepth 1 -type f -name '*.md' -print0 | sort -z)
