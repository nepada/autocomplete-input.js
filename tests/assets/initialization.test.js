import {testInstances} from './bootstrap.js';

const INPUT = `<input
    type="text"
    name="foo"
    data-autocomplete-url="/?query=__QUERY_PLACEHOLDER__"
    data-autocomplete-query-placeholder="__QUERY_PLACEHOLDER__"
    data-autocomplete-min-length="2"
    data-nette-rules='[{"op":":filled","msg":"Required"}]'
>`;

describe.each(testInstances)('%s', (name, load) => {
    afterEach(() => {
        jest.useRealTimers();
        document.body.innerHTML = '';
    });

    test('initializes forms on document ready', async () => {
        document.body.innerHTML = `<form>${INPUT}</form>`;
        const {$} = await load();
        await new Promise((resolve) => {
            $(resolve);
        });

        expect($('[name=foo]').data('ttTypeahead')).toBeDefined();
    });

    test('initializes a form via Nette.initForm() only once', async () => {
        const {$, Nette} = await load();
        document.body.innerHTML = `<form>${INPUT}<input type="text" name="plain"></form>`;
        Nette.initForm(document.forms[0]);
        Nette.initForm(document.forms[0]);

        expect($('[name=foo]').data('ttTypeahead')).toBeDefined();
        expect($('[name=plain]').data('ttTypeahead')).toBeUndefined();
        expect($('.twitter-typeahead')).toHaveLength(1);
    });

    test('initializes inputs associated via the form attribute', async () => {
        const {$, Nette} = await load();
        document.body.innerHTML = `<form id="form"></form>${INPUT.replace('<input', '<input form="form"')}`;
        Nette.initForm(document.forms[0]);

        expect($('[name=foo]').data('ttTypeahead')).toBeDefined();
    });

    test('hint input has no autocomplete URL and no validation rules', async () => {
        const {$, Nette} = await load();
        document.body.innerHTML = `<form>${INPUT}</form>`;
        Nette.initForm(document.forms[0]);

        const $hint = $('.tt-hint');
        expect($hint).toHaveLength(1);
        expect($hint.attr('data-autocomplete-url')).toBeUndefined();
        expect($hint.attr('data-nette-rules')).toBeUndefined();
        expect($('[name=foo]').attr('data-nette-rules')).toBeDefined();
    });

    test('requests suggestions and respects the minimum length', async () => {
        const {$, Nette} = await load();
        const ajax = jest.spyOn($, 'ajax').mockImplementation(() => {
            return $.Deferred().resolve(['foo & bar']);
        });
        document.body.innerHTML = `<form>${INPUT}</form>`;
        Nette.initForm(document.forms[0]);
        jest.useFakeTimers();

        const $input = $('[name=foo]');
        $input.trigger('focus');
        $input.val('f').trigger('input');
        jest.advanceTimersByTime(1000);
        expect(ajax).not.toHaveBeenCalled();

        $input.val('f&').trigger('input');
        jest.advanceTimersByTime(1000);
        expect(ajax).toHaveBeenCalledTimes(1);
        expect(ajax.mock.calls[0][0].url).toBe('/?query=f%26');
        expect($('.tt-suggestion').text()).toBe('foo & bar');
    });
});
