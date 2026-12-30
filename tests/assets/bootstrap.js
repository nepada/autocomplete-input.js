async function loadDependencies() {
    jest.resetModules();
    const {default: $} = await import('jquery');
    const {default: Nette} = await import('nette-forms');

    return {$, Nette};
}

async function loadEsm() {
    const dependencies = await loadDependencies();
    const {default: initializeAutocomplete} = await import('../../src/js/index.js');
    initializeAutocomplete(dependencies.Nette);

    return dependencies;
}

async function loadUmd() {
    const dependencies = await loadDependencies();
    await import('../../dist/js/autocomplete-input.js');

    return dependencies;
}

async function loadMinifiedUmd() {
    const dependencies = await loadDependencies();
    await import('../../dist/js/autocomplete-input.min.js');

    return dependencies;
}

const testInstances = [
    ['src/js/index.js', loadEsm],
    ['dist/js/autocomplete-input.js', loadUmd],
    ['dist/js/autocomplete-input.min.js', loadMinifiedUmd],
];

export {loadDependencies, testInstances};
