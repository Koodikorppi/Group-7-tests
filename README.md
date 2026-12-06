# Software Testing Project

This repository contains the work for the COMP.SE.200 Software Testing course assignment.

## Running the tests

The project uses Vitest. You need Node.js 22.12.0 or later and npm installed.

From the repository root, install the dependencies:

```powershell
npm ci
```

Run all tests:

```powershell
npm test
```

To run tests from a specific file, pass its path after `--`. For example:

```powershell
npm test -- tests/add.test.js
```

To run the tests with coverage:

```powershell
npm run test:coverage
```


[![Coverage Status](https://coveralls.io/repos/github/Koodikorppi/Group-7-tests/badge.svg?branch=main)](https://coveralls.io/github/Koodikorppi/Group-7-tests?branch=main)