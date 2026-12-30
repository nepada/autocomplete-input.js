import {babel} from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';

const output = {
    format: 'umd',
    sourcemap: true,
    globals: {
        'corejs-typeahead/dist/bloodhound.js': 'Bloodhound',
        'jquery': 'jQuery',
        'nette-forms': 'Nette',
    },
};

export default {
    input: 'src/js/autocomplete-input.js',
    external: [
        /^corejs-typeahead/u,
        'jquery',
        'nette-forms',
    ],
    output: [
        {
            ...output,
            file: 'dist/js/autocomplete-input.js',
        },
        {
            ...output,
            file: 'dist/js/autocomplete-input.min.js',
            plugins: [terser()],
        },
    ],
    plugins: [
        babel({
            babelrc: false,
            babelHelpers: 'bundled',
            presets: [['@babel/preset-env', {targets: '> 1%, cover 95%, not dead'}]],
        }),
    ],
};
