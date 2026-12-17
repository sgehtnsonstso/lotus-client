import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";
const limiter = { limit: async () => ({ success: true }) };
const env = {
  IP_LIMIT: limiter,
  GLOBAL_LIMIT: limiter,
  BATTLENET_CLIENT_ID: "test",
  BATTLENET_CLIENT_SECRET: "fixture",
  WCL_CLIENT_ID: "test",
  WCL_CLIENT_SECRET: "fixture",
};
const request = (path, init) =>
  worker.fetch(new Request("https://example.test" + path, init), env, {});
test("Studio gateway with isolated API fixtures", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    const s = String(url);
    if (s.endsWith("/token"))
      return Response.json({ access_token: "test", expires_in: 3600 });
    if (s.includes("profile/user/wow"))
      return Response.json({
        wow_accounts: [
          {
            characters: [{ name: "Ada", realm: { slug: "realm" }, level: 90 }],
          },
        ],
      });
    if (s.includes("warcraftlogs.com/api"))
      return Response.json({
        data: {
          characterData: {
            character: { zoneRankings: { rankings: [{ rankPercent: 87 }] } },
          },
        },
      });
    if (s.includes("/realm/khadgar?"))
      return Response.json({
        connected_realm: {
          href: "https://eu.api.blizzard.com/data/wow/connected-realm/10?namespace=dynamic-eu",
        },
      });
    if (s.includes("/auctions?"))
      return Response.json({
        auctions: [
          { item: { id: 5 }, buyout: 20000, quantity: 1 },
          { item: { id: 6 }, buyout: 3000 },
        ],
      });
    if (s.includes("/journal-encounter/"))
      return Response.json({ name: "A", items: [{ item: { id: 5 } }] });
    if (s.includes("/item/")) return Response.json({ name: "A", level: 90 });
    if (s.includes("mythic-keystone-profile"))
      return Response.json({
        current_mythic_rating: { rating: 2000 },
        current_period: { best_runs: [] },
      });
    throw Error(s);
  });
  const load = async (path) => {
    const r = await request("/v1/studio/eu/" + path);
    assert.equal(r.status, 200);
    return r.json();
  };
  assert.equal((await load("keys/realm/ada")).score, 2000);
  assert.equal((await load("logs/realm/ada"))[0].rankPercent, 87);
  assert.deepEqual(await load("auction-realm/khadgar/5"), [
    { gold: 2, quantity: 1 },
  ]);
  assert.deepEqual(await load("auction/10/5"), [{ gold: 2, quantity: 1 }]);
  assert.equal((await load("loot/12")).items[0].id, 5);
  assert.equal((await load("item/5")).level, 90);
  assert.equal((await request("/v1/studio/xx/item/1")).status, 400);
  const state = "c".repeat(32);
  const login = await request("/login/eu/" + state);
  assert.equal(
    new URL(login.headers.get("location")).searchParams.get("state"),
    state,
  );
  const cb = await request("/callback?code=demo&state=" + state);
  assert.equal(new URL(cb.headers.get("location")).hostname, "127.0.0.1");
  const account = await request("/account", {
    method: "POST",
    body: JSON.stringify({ region: "eu", code: "demo" }),
  });
  assert.deepEqual(await account.json(), [
    { name: "Ada", realm: "realm", level: 90 },
  ]);
});
test("status exposes flags only", async () => {
  const status = await request("/v1/studio/eu/status");
  assert.deepEqual(await status.json(), {
    studio: true,
    battle: true,
    logs: true,
  });
  const r = await worker.fetch(
    new Request("https://example.test/v1/studio/eu/status"),
    { ...env, WCL_CLIENT_SECRET: undefined },
    {},
  );
  assert.equal((await r.json()).logs, false);
});
test('Warcraft Logs reports network and malformed response separately', async (t) => {
  let mode = 'network';
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (String(url).endsWith('/token')) return Response.json({access_token:'test'});
    if (mode === 'network') throw Error('private upstream detail');
    if (mode === 'json') return new Response('not json');
    return Response.json({data:{characterData:{character:{zoneRankings:'invalid'}}}});
  });
  for (const [m, error] of [['network','wcl_network'],['json','wcl_invalid_json'],['rankings','wcl_invalid_rankings']]) {
    mode=m;
    const r=await request('/v1/studio/eu/logs/blackmoore/lucyfair');
    assert.equal(r.status,502); assert.deepEqual(await r.json(),{error});
  }
});
test('OAuth retries transport failure and never forwards credentials on redirects', async (t) => {
  let calls = 0; let redirect = false;
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (String(url).endsWith('/token')) {
      calls++;
      assert.equal(init.redirect, 'manual');
      assert.equal(init.headers['Content-Type'], 'application/x-www-form-urlencoded');
      if (redirect) return new Response(null,{status:302,headers:{Location:'https://other.example/token'}});
      if (calls === 1) throw Error('temporary');
      return Response.json({access_token:'test'});
    }
    return Response.json({data:{characterData:{character:{zoneRankings:{rankings:[]}}}}});
  });
  assert.equal((await request('/v1/studio/eu/logs/blackmoore/lucyfair')).status,200);
  assert.equal(calls,2);
  redirect=true;
  const r=await request('/v1/studio/eu/logs/blackmoore/lucyfair');
  assert.deepEqual(await r.json(),{error:'oauth_redirect_302'});
  assert.equal(calls,3);
});
test('Mythic locale applies to current and historical runs and dungeon names', async (t) => {
  const seen=[];
  t.mock.method(globalThis,'fetch',async (url)=>{
    const s=String(url); if(s.endsWith('/token')) return Response.json({access_token:'test',expires_in:3600});
    const u=new URL(s); seen.push(u.searchParams.get('locale'));
    if(u.pathname.endsWith('/season/index')) return Response.json({current_season:{id:17},seasons:[{id:15},{id:17}]});
    if(u.pathname.includes('/mythic-keystone-profile/season/')) return Response.json({best_runs:[{dungeon:{id:1,name:'English'}}]});
    if(u.pathname.endsWith('/mythic-keystone-profile')) return Response.json({});
    if(u.pathname.endsWith('/dungeon/1')) return Response.json({name:u.searchParams.get('locale')==='de_DE'?'Die Morgenbringer':'The Dawnbreaker',dungeon:{id:2}});
    if(u.pathname.endsWith('/journal-instance/2')) return Response.json({assets:[{key:'icon',value:'https://example.test/icon.png'}]});
    throw Error(s);
  });
  for(const suffix of ['/lang/de','/15/lang/de']) {
    const r=await request('/v1/studio/eu/keys/realm/ada'+suffix); assert.equal(r.status,200); const d=await r.json(); assert.equal(d.runs[0].dungeon.name,'Die Morgenbringer'); assert.equal(d.runs[0].icon,'https://example.test/icon.png');
  }
  assert.ok(seen.length && seen.every(x=>x==='de_DE'));
});
