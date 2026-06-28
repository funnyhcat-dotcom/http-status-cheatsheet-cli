# http-status-cheatsheet-cli

Search and explain HTTP status codes from the terminal.

This tiny zero-dependency CLI helps you quickly choose the right API response code without opening a browser.

## Quick start

```bash
npx http-status-cheatsheet-cli 404
```

The installed commands are:

```bash
http-status 404
http-status validation
http-status redirect --format markdown
http-status --compare 400,422,409
```

## Useful examples

```bash
# should this be 400 or 422?
npx http-status-cheatsheet-cli --compare 400,422

# find rate-limit related codes
npx http-status-cheatsheet-cli rate

# generate a Markdown table
npx http-status-cheatsheet-cli server-error --format markdown
```

## Output formats

- `text`
- `json`
- `markdown`

## License

MIT
