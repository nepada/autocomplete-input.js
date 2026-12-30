(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(require('nette-forms'), require('jquery'), require('corejs-typeahead/dist/typeahead.jquery.js'), require('corejs-typeahead/dist/bloodhound.js')) :
    typeof define === 'function' && define.amd ? define(['nette-forms', 'jquery', 'corejs-typeahead/dist/typeahead.jquery.js', 'corejs-typeahead/dist/bloodhound.js'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.Nette, global.jQuery, null, global.Bloodhound));
})(this, (function (Nette, $, typeahead_jquery_js, Bloodhound) { 'use strict';

    function defaultTypeaheadFactory(input) {
      let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      const $input = $(input);
      const autocompleteUrl = $input.data('autocompleteUrl');
      const autocompleteQueryPlaceholder = $input.data('autocompleteQueryPlaceholder') || '__QUERY_PLACEHOLDER__';
      const autocompleteMinLength = $input.data('autocompleteMinLength');
      $input.typeahead({
        highlight: true,
        autoselect: true,
        minLength: 1,
        ...options,
        ...(autocompleteMinLength === undefined ? {} : {
          minLength: autocompleteMinLength
        })
      }, {
        source: new Bloodhound({
          queryTokenizer: Bloodhound.tokenizers.whitespace,
          datumTokenizer: Bloodhound.tokenizers.whitespace,
          remote: {
            url: autocompleteUrl,
            wildcard: autocompleteQueryPlaceholder
          }
        })
      });
      const $hint = $input.parent().find($input.data('ttTypeahead').selectors.hint);
      // Remove marker data attribute to avoid re-initialization on hint input
      $hint.removeAttr('data-autocomplete-url');
      // Remove validation rules from the hint fake input
      $hint.removeAttr('data-nette-rules');
    }
    function initializeForm(form, typeaheadFactory) {
      // Use form.elements to include inputs associated via the form attribute
      $(Array.from(form.elements)).filter('input[data-autocomplete-url]').each((idx, input) => {
        if (!$(input).data('ttTypeahead')) {
          typeaheadFactory(input);
        }
      });
    }
    function initializeAutocomplete(Nette) {
      let typeaheadFactory = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      typeaheadFactory = typeaheadFactory || defaultTypeaheadFactory;
      // Initialize all forms on document ready
      $(() => {
        $('form').each((idx, form) => {
          initializeForm(form, typeaheadFactory);
        });
      });

      // Tap into Nette.initForm() to provide AJAX snippet support via e.g. Naja
      const originalInitForm = Nette.initForm;
      Nette.initForm = form => {
        originalInitForm.call(Nette, form);
        initializeForm(form, typeaheadFactory);
      };
    }

    initializeAutocomplete(Nette);

}));
//# sourceMappingURL=autocomplete-input.js.map
