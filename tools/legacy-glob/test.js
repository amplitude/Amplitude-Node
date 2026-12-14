const assert = require('assert').strict;
const { promisify } = require('util');
const glob = require('glob');

async function test() {
  assert.equal(glob, require('./'));
  assert.equal(glob.hasMagic('index.js'), false);
  assert.equal(glob.hasMagic('*.js'), true);

  const options = { cwd: __dirname, nodir: true, ignore: 'test.js' };
  const pattern = '{index,test}.js';
  assert.deepEqual(glob.sync(pattern, options), ['index.js']);
  assert.deepEqual(await promisify(glob)(pattern, options), ['index.js']);
}

test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
