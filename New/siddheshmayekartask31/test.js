const http = require('http');
const assert = require('node:assert/strict');
const handler = require('./server');
const server = http.createServer(handler);
server.listen(0, async () => {
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const [route, status, expected] of [['/',200,'Fresh clothes'],['/home',200,'Fresh clothes'],['/about',200,'About us'],['/contact',200,'Contact'],['/services',200,'Our services'],['/style.css',200,'box-sizing'],['/missing',404,'Wrong turn']]) {
      const response = await fetch(base + route);
      assert.equal(response.status, status);
      assert.ok((await response.text()).includes(expected));
      console.log(`PASS ${route}: ${status}`);
    }
    assert.equal((await fetch(base + '/home', {method:'POST'})).status, 405);
    assert.equal((await fetch(base + '/home', {method:'HEAD'})).status, 200);
    console.log('All route tests passed.');
  } catch (error) { console.error(error); process.exitCode = 1; }
  finally { server.close(); }
});
