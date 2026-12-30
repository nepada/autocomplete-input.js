Client side of Autocomplete text input for Nette forms
======================================================

[![Build Status](https://github.com/nepada/autocomplete-input.js/workflows/CI/badge.svg)](https://github.com/nepada/autocomplete-input.js/actions?query=workflow%3ACI+branch%3Amaster)
[![Latest stable](https://img.shields.io/npm/v/@nepada/autocomplete-input.svg)](https://www.npmjs.com/package/@nepada/autocomplete-input)


Installation
------------

Via npm:

```sh
$ npm install @nepada/autocomplete-input --save
```


Usage
-----

This package provides [corejs-typeahead](https://www.npmjs.com/package/corejs-typeahead) based client side for [nepada/autocomplete-input](https://packagist.org/packages/nepada/autocomplete-input).

#### Using precompiled JS bundle

Using precompiled bundles is the quick'n'dirty way of getting the autocomplete to work.

```html
<script src="https://unpkg.com/jquery@%5E3.5.0/dist/jquery.min.js"></script>
<script src="https://unpkg.com/corejs-typeahead@%5E1.3.1/dist/typeahead.bundle.min.js"></script>
<script src="https://unpkg.com/nette-forms@%5E3.0.3/src/assets/netteForms.min.js"></script>
<script src="https://unpkg.com/@nepada/autocomplete-input@%5E1.0.0/dist/js/autocomplete-input.min.js"></script>
```

#### Building your own JS bundle

It is highly recommended to install the client side package via npm and compile your own bundle.

Here is an example script for initialization of autocomplete input and Nette forms.

```js
import Nette from 'nette-forms';
import initializeAutocompleteInput from '@nepada/autocomplete-input';

initializeAutocompleteInput(Nette);
Nette.initOnLoad();
```

#### Bootstrap 5 support

- Include [_bootstrap5.scss](src/scss/_bootstrap5.scss) partial into your SCSS styles. It uses Bootstrap variables and mixins, so load it using `@import` (not `@use`) after Bootstrap:
```scss
@import "bootstrap/scss/bootstrap";
@import "@nepada/autocomplete-input/src/scss/bootstrap5";
```
- Use customized typeahead factory during JS initialization:
```js
import Nette from 'nette-forms';
import {default as initializeAutocomplete, bootstrap5TypeaheadFactory} from '@nepada/autocomplete-input';

initializeAutocomplete(Nette, bootstrap5TypeaheadFactory);
Nette.initOnLoad();
```

#### Bootstrap 4 support

- Include [_bootstrap4.scss](src/scss/_bootstrap4.scss) partial into your SCSS styles. It uses Bootstrap variables, mixins and classes, so load it using `@import` (not `@use`) after Bootstrap:
```scss
@import "bootstrap/scss/bootstrap";
@import "@nepada/autocomplete-input/src/scss/bootstrap4";
```

