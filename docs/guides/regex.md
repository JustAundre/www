<!--
280
Learn the syntax behind the versatile text filtering engine that powers many things in my own code; regex is the road for powerful string manipulation.
If you're looking to test your regex, try [**Regex101**](https://regex101.com)!
Written on November 28, 2026
Last edited on November 28, 2026
-->

# Regex Crash Course

## Anchors

`^` - Match the absolute start of a line

`$` - Match the absolute end of a line

## Conditioners

`|`, a vertical pipe. Conditions "OR".
  - `a|b` translates to "*a OR b*".
  - The `|` symbol usually can be typed by simultaneously pressing `[SHIFT]` + `\`.

## Basic Selectors

> [!IMPORTANT]
>
> You need to escape certain special characters that Regex usually interprets with *backslashes* `\` to interpret them literally (i.e. `\.` matches a literal period)
> such as parenthesis `()`, square brackets `[]`, curly brackets `{}`, the up caret `^`, a backslash `\`, etc.

> [!NOTE]
>
> Avoid using `[A-z]` as it it contains non-alphabetical characters between uppercase `Z` and lowercase `a`.
> Also avoid using `[a-Z]` because lowercase characters come *after* uppercase characters in the ASCII table.

`[` and `]` - Open and close a "*character set*": match a set of characters.
  - `[x1@]` - Match a character that is x, 1 or @.
  - `[^x1@]` - Match any character that is NOT x, 1 or @.
  - `[a-z]` - Match any lowercase character a through z.
  - `[A-Z]` - Match any uppercase character A through Z.
  - `[0-9]` - Match any numerical character 0 through 9.
  - `[a-z0-9]` - You can do multiple sets in a character set.

`.` - A period.
  - Match all characters with the sole exception of a newline.

`\s` - A backslashed lowercase `S`.
  - Match all *whitespace* characters. Capitalize to match all non-whitespace.

`\w` - A backslashed lowercase `W`, indifferent to `[a-zA-Z0-9_]`.
  - Match a character of the standard English alphabetic, a number or underscore `_`.
  - Capitalize to match anything that doesn't match the preceding criteria.

`\d` - A backslashed lowercase `D`.
  - Match any digit, similar to `[0-9]`.
  - Capitalize to match non-digits.

`\b` A backslashed lowercase `B`.
  - Match a word boundary; where a word starts and ends.
  - `\bTEST\b`: match the word `TEST` with no surrounding word-type characters.

`(` and `)` - Notates the start and end of a capturing group—good for isolating tokens and readability, especially when using the OR conditioner.
  - `(^[abc]|[xyz]$)`: match strings starting with a, b or c OR match any string ending in x, y or z.

## Quantifiers

`{n₁,n₂}` - `n₁` to `n₂` amounts of the preceding selector, where `n₁` and `n₂` are *non-negative integers*.
  - `a{1,3}`: match lowercase A 1 to 3 times.
  - `abc{1,3}`: match lowercase C 1 to 3 times.
  - `(abc){1,3}`: match all-lowercase "abc" 1 to 3 times.

`?` - 1 or none of the preceding selector.
  - Indifferent to `{0,1}`.
  - `ab?c`: match "a", optionally "b" and "c".

### Greedy Quantifiers

> [!TIP]
>
> Want to match everything up until the **first** forward slash `/`?
> Do **not** use `.*/`: matches everything until the last `/`.
> Use `.*?/`: matches everything until the first slash.
> TL;DR: the `?` quantifier takes the greedy out of greedy quantifiers.

`*` - None to infinite amounts of the preceding selector.

`+` - 1 to infinite amounts of the preceding selector.
