import {loadDependencies} from './bootstrap.js';

const INPUT = '<input type="text" name="foo" class="form-control" placeholder="Foo" data-autocomplete-url="/">';

describe('bootstrap5TypeaheadFactory', () => {
    let $, Nette;

    beforeEach(async () => {
        ({$, Nette} = await loadDependencies());
        const {default: initializeAutocomplete, bootstrap5TypeaheadFactory} = await import('../../src/js/index.js');
        initializeAutocomplete(Nette, bootstrap5TypeaheadFactory);
    });

    test('uses Bootstrap class names', () => {
        document.body.innerHTML = `<form>${INPUT}</form>`;
        Nette.initForm(document.forms[0]);

        expect($('.twitter-typeahead > .dropdown-menu')).toHaveLength(1);
        expect($('[name=foo]').data('ttTypeahead').classes).toMatchObject({suggestion: 'dropdown-item', cursor: 'active'});
        expect($('.tt-hint').attr('placeholder')).toBe('');
    });

    test('merges the wrapper with form-floating', () => {
        document.body.innerHTML = `<form><div class="form-floating mb-3" id="wrapper">${INPUT}<label>Foo</label></div></form>`;
        Nette.initForm(document.forms[0]);

        const $wrapper = $('#wrapper');
        expect($('.form-floating')).toHaveLength(1);
        expect($wrapper.is('.twitter-typeahead.form-floating.mb-3')).toBe(true);
        expect($wrapper.children('[name=foo]')).toHaveLength(1);
        expect($wrapper.children().last().is('label')).toBe(true);
    });
});
