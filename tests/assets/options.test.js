import {loadDependencies} from './bootstrap.js';

describe('defaultTypeaheadFactory options', () => {
    let $, defaultTypeaheadFactory;

    beforeEach(async () => {
        ({$} = await loadDependencies());
        ({defaultTypeaheadFactory} = await import('../../src/js/index.js'));
    });

    test.each([
        ['default', '', undefined, 1],
        ['option', '', {minLength: 3}, 3],
        ['data attribute', 'data-autocomplete-min-length="2"', undefined, 2],
        ['data attribute over option', 'data-autocomplete-min-length="0"', {minLength: 3}, 0],
    ])('minimum length: %s', (name, attributes, options, expected) => {
        document.body.innerHTML = `<input type="text" name="foo" data-autocomplete-url="/" ${attributes}>`;
        defaultTypeaheadFactory(document.querySelector('input'), options);

        expect($('[name=foo]').data('ttTypeahead').minLength).toBe(expected);
    });

    test('defaults can be overridden', () => {
        document.body.innerHTML = '<input type="text" name="foo" data-autocomplete-url="/">';
        defaultTypeaheadFactory(document.querySelector('input'), {autoselect: false});

        expect($('[name=foo]').data('ttTypeahead').autoselect).toBe(false);
    });
});
