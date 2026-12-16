const fastGlob = require('fast-glob');

function optionsForFastGlob({ cwd, dot, follow, ignore, nodir, silent }) {
  return {
    cwd,
    dot: Boolean(dot),
    followSymbolicLinks: Boolean(follow),
    ignore: typeof ignore === 'string' ? [ignore] : ignore,
    onlyFiles: Boolean(nodir),
    suppressErrors: Boolean(silent),
  };
}

function sortMatches(matches, options) {
  return options.nosort ? matches : matches.sort((left, right) => left.localeCompare(right, 'en'));
}

// Keep the subset of the glob 7 API used by Jest, test-exclude, rimraf and TypeScript ESLint.
function glob(pattern, options, callback) {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  options = options || {};
  fastGlob(pattern, optionsForFastGlob(options)).then(
    (matches) => callback(null, sortMatches(matches, options)),
    callback,
  );
}

glob.sync = function globSync(pattern, options = {}) {
  return sortMatches(fastGlob.sync(pattern, optionsForFastGlob(options)), options);
};

glob.hasMagic = function hasMagic(pattern, options = {}) {
  return fastGlob.isDynamicPattern(pattern, optionsForFastGlob(options));
};

module.exports = glob;
