export default {
    input: 'src/js/index.js',
    external: [
        /^corejs-typeahead/u,
        'jquery',
        'nette-forms',
    ],
    output: {
        dir: 'dist/js/commonjs',
        format: 'cjs',
        exports: 'named',
        sourcemap: true,
        preserveModules: true,
    },
};
