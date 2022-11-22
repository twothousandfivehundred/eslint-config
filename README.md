# eslint config

This is our
[shareable eslint configuration](https://eslint.org/docs/developer-guide/shareable-configs)
to be used for all JavaScript and TypeScript projects.

It enforces some sensible code styling guidelines and encourages consistency
across our projects.

## How to use

install using npm

```sh
npm i github:twothousandfivehundred/eslint-config-twothousandfivehundred --save-dev
```

2. Create `.eslintrc.js` with the following body:

```
module.exports = {
  extends: ["@twothousandfivehundred/eslint-config"],
};
```

3. lint project using eslint `npx eslint ./src/`