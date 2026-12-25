# Every Line Backwards

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounties/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

Byte-golf Node.js solution for the make.fun bounty `u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9`.

Reads UTF-8 text from stdin and reverses every line by Unicode code point, preserving line breaks and the exact final newline (or lack of one).

## Run

```sh
printf 'abc\nde\n' | node main.js
```

Output:

```text
cba
ed
```

## Size

`main.js` is 94 bytes.

## License

MIT — see [LICENSE](LICENSE).
