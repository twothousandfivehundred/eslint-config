# ESLINT CONFIG TWOTHOUSANDFIVEHUNDRED

This is our
[shareable eslint configuration](https://eslint.org/docs/developer-guide/shareable-configs)
to be used for all JavaScript and TypeScript projects.

It enforces some sensible code styling guidelines and encourages consistency
across our projects.

## How to Use

1. Add the following to your package.json under devDependencies:

```
"eslint-config-twothousandfivehundred": "git+ssh://git@github.com:twothousandfivehundred/eslint-config-twothousandfivehundred.git#v1.0.0"
```

2. Create `.eslintrc.js` with the following body:

```
module.exports = {
  extends: [ "eslint-config-twothousandfivehundred" ]
}
```
