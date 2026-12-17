import { market } from "./market.mjs";
const reply = (x, status = 200) =>
  Response.json(x, { status, headers: { "Cache-Control": "no-store" } });
async function token(url, id, secret, params) {
  if (!id || !secret) throw Error("credentials_missing");
  const wcl = url === "https://www.warcraftlogs.com/oauth/token";
  let r;
  let authorization;
  try { authorization = "Basic " + btoa(id.trim() + ":" + secret.trim()); }
  catch { throw Error("oauth_credentials_encoding"); }
  for (let attempt = 0; attempt < (wcl ? 2 : 1); attempt++) {
    try {
      r = await fetch(url, {
        method: "POST",
        redirect: "manual",
        headers: { Authorization: authorization, "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
        body: new URLSearchParams(params).toString(),
        signal: AbortSignal.timeout(12000),
      });
    } catch (e) {
      if (wcl && attempt === 0) continue;
      throw Error(e?.name === "TimeoutError" || e?.name === "AbortError" ? "oauth_timeout" : "oauth_network");
    }
    if ([301,302,303,307,308].includes(r.status)) {
      // Never forward client credentials to an unverified redirect destination.
      throw Error("oauth_redirect_" + r.status);
    }
    if (wcl && attempt === 0 && [502,503,504].includes(r.status)) continue;
    break;
  }
  if (!r.ok) throw Error("oauth_http_" + r.status);
  const data = await r.json().catch(() => { throw Error("oauth_invalid_json"); });
  if (!data.access_token) throw Error("oauth_token_missing");
  return { Authorization: "Bearer " + data.access_token };
}
export async function studio(req, env, u, blizzard) {
  try {
    const callback = u.origin + "/callback";
    if (u.pathname === "/callback") {
      const target = new URL("http://127.0.0.1:49382/callback");
      for (const k of ["state", "code"])
        target.searchParams.set(k, u.searchParams.get(k) || "");
      return new Response(null, {
        status: 302,
        headers: {
          Location: target.href,
          "Referrer-Policy": "no-referrer",
          "Cache-Control": "no-store",
        },
      });
    }
    if (
      !(
        await env.IP_LIMIT.limit({
          key: req.headers.get("CF-Connecting-IP") || "unknown",
        })
      ).success ||
      !(await env.GLOBAL_LIMIT.limit({ key: "all" })).success
    )
      return reply({}, 429);
    const login = u.pathname.match(/^\/login\/(eu|us|kr|tw)\/([a-f0-9]{32})$/);
    if (login)
      return Response.redirect(
        "https://oauth.battle.net/authorize?" +
          new URLSearchParams({
            client_id: env.BATTLENET_CLIENT_ID,
            redirect_uri: callback,
            response_type: "code",
            scope: "wow.profile",
            state: login[2],
          }),
      );
    if (u.pathname === "/account" && req.method === "POST") {
      const { region, code } = await req.json();
      if (
        !["eu", "us", "kr", "tw"].includes(region) ||
        typeof code !== "string" ||
        !code ||
        code.length > 1024
      )
        return reply({}, 400);
      const headers = await token(
        "https://oauth.battle.net/token",
        env.BATTLENET_CLIENT_ID,
        env.BATTLENET_CLIENT_SECRET,
        { grant_type: "authorization_code", code, redirect_uri: callback },
      );
      const r = await fetch(
        "https://" +
          region +
          ".api.blizzard.com/profile/user/wow?namespace=profile-" +
          region,
        { headers, redirect: "error" },
      );
      if (!r.ok) return reply({error:"profile_http_"+r.status}, 502);
      return reply(
        ((await r.json()).wow_accounts || [])
          .flatMap((a) => a.characters || [])
          .map((c) => ({ name: c.name, realm: c.realm?.slug || c.realm?.name || "", level: c.level })),
      );
    }
    const [, v, part, region, kind, a, b, ...rest] = u.pathname.split("/");
    const langMatch = kind === "keys" && rest.length >= 2 && rest.at(-2) === "lang" && /^(de|en|fr|es|it|pt|pl|ru)$/.test(rest.at(-1));
    const itemLang = kind === "item-detail" && rest.length === 1 && /^(de|en|fr|es|it|pt|pl|ru)$/.test(rest[0]) ? rest.pop() : undefined;
    const lang = langMatch ? rest.pop() : itemLang || (kind === "item-classes" ? b : undefined);
    if (langMatch) rest.pop();
    if (
      v !== "v1" ||
      part !== "studio" ||
      !["eu", "us", "kr", "tw"].includes(region) ||
      (rest.length && !(kind === "logs-profile" && rest.length === 1 && /^(3|4|5)$/.test(rest[0])) && !(kind === "logs-zone" && rest.length === 2 && /^\d+$/.test(rest[0]) && /^(3|4|5)$/.test(rest[1])) && !(["logs-fight","logs-casts"].includes(kind) && rest.length === 2 && /^[a-zA-Z0-9]{1,32}$/.test(rest[0]) && /^\d+$/.test(rest[1])) && !(kind === "logs-detail" && (rest.length === 3 || (rest.length === 4 && /^(3|4|5)$/.test(rest[3]))) && /^\d+$/.test(rest[0]) && /^(dps|hps|speed)$/.test(rest[1]) && /^\d+$/.test(rest[2])) && !(["keys","logs-detail","logs-zone"].includes(kind) && rest.length === 1 && /^\d+$/.test(rest[0]))) ||
      req.method !== "GET"
    )
      return reply({}, 400);
    if (kind === "status" && !a && !b) {
      return reply({
        studio: true,
        logs: !!(env.WCL_CLIENT_ID && env.WCL_CLIENT_SECRET),
        battle: !!(env.BATTLENET_CLIENT_ID && env.BATTLENET_CLIENT_SECRET),
      });
    }
    if (kind?.startsWith("market-")) return await market(region,kind,a,b,env,blizzard);
    const base = "https://" + region + ".api.blizzard.com/";
    const defaultLocale = { eu: "en_GB", us: "en_US", kr: "ko_KR", tw: "zh_TW" }[region];
    const locale = ({de:"de_DE",en:region === "us" ? "en_US" : "en_GB",fr:"fr_FR",es:"es_ES",it:"it_IT",pt:"pt_BR",pl:"en_GB",ru:"ru_RU"})[lang] || defaultLocale;
    const get = async (path, ns) => {
      const fetchLocale = (locale) => blizzard(
        base +
          path +
          "?namespace=" +
          ns +
          "-" +
          region +
          "&locale=" +
          locale,
        env,
      );
      let r = await fetchLocale(locale);
      if ([400,404].includes(r.status) && locale !== defaultLocale) r = await fetchLocale(defaultLocale);
      if (!r.ok) throw Error();
      return r.json();
    };
    const id = (x) => /^[1-9]\d{0,8}$/.test(x || "");
    if (kind === "loot" && id(a)) {
      const data = await get("data/wow/journal-encounter/" + a, "static");
      return reply({
        name: data.name,
        items: (data.items || []).map((i) => i.item || i),
      });
    }
    if (kind === "item-classes" && ["forever","retail"].includes(a) && /^(de|en|fr|es|it|pt|pl|ru)$/.test(b||"")) {
      return reply(await get("data/wow/item-class/index", a === "forever" ? "static-forever" : "static"));
    }
    if (kind === "item-detail" && id(a) && ["forever","retail"].includes(b) && itemLang) {
      return reply(await get("data/wow/item/" + a, b === "forever" ? "static-forever" : "static"));
    }
    if (kind === "item" && id(a)) {
      const item = await get("data/wow/item/" + a, "static");
      return reply({
        name: item.name,
        level: item.level,
        slot: item.inventory_type?.name,
      });
    }
    if ((kind === "auction-realm" || kind === "auction") && id(b)) {
      let connected = a;
      if (kind === "auction-realm") {
        if (!/^[a-z0-9-]{1,80}$/.test(a || "")) return reply({}, 400);
        const detail = await get("data/wow/realm/" + a, "dynamic");
        connected = detail.connected_realm?.href?.match(
          /connected-realm\/(\d+)(?:[?\/]|$)/,
        )?.[1];
      }
      if (!id(connected)) return reply({}, 400);
      const data = await get(
        "data/wow/connected-realm/" + connected + "/auctions",
        "dynamic",
      );
      return reply(
        data.auctions
          .filter((x) => x.item.id === Number(b) && x.buyout)
          .map((x) => ({ gold: x.buyout / 10000, quantity: x.quantity }))
          .sort((x, y) => x.gold - y.gold)
          .slice(0, 50),
      );
    }
    const [realm, name] = [a, b].map((x) =>
      decodeURIComponent(x || "").toLowerCase(),
    );
    if (!/^[\p{L}\p{N}-]{1,60}$/u.test(realm) || !(kind === "logs-guild" ? /^[\p{L}\p{N}  -]{1,60}$/u : /^[\p{L}\p{N}-]{1,60}$/u).test(name))
      return reply({}, 400);
    if (kind === "logs-guild") {
      const headers = await token("https://www.warcraftlogs.com/oauth/token",env.WCL_CLIENT_ID,env.WCL_CLIENT_SECRET,{grant_type:"client_credentials"});
      const query = `query($name:String!,$realm:String!,$region:String!){reportData{reports(guildName:$name,guildServerSlug:$realm,guildServerRegion:$region,limit:20){data{code title startTime endTime visibility}}}}`;
      const r=await fetch("https://www.warcraftlogs.com/api/v2/client",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables:{name,realm,region:region.toUpperCase()}}),signal:AbortSignal.timeout(12000)});
      const payload=await r.json();if(!r.ok||payload.errors?.length)return reply({error:"wcl_guild_unavailable"},502);
      return reply({reports:(payload.data?.reportData?.reports?.data||[]).filter(x=>x.visibility==="public")});
    }
    if (kind === "logs-casts") {
      const headers=await token("https://www.warcraftlogs.com/oauth/token",env.WCL_CLIENT_ID,env.WCL_CLIENT_SECRET,{grant_type:"client_credentials"});
      const [code,fight]=rest;
      const gql=async(query,variables)=>{const r=await fetch("https://www.warcraftlogs.com/api/v2/client",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables}),signal:AbortSignal.timeout(12000)});const p=await r.json();if(!r.ok||p.errors?.length)throw Error("wcl_casts_unavailable");return p.data?.reportData?.report;};
      const meta=await gql(`query($code:String!,$fight:Int!){reportData{report(code:$code){visibility fights(fightIDs:[$fight]){id startTime endTime} masterData{actors{id name type} abilities{gameID name}}}}}`,{code,fight:Number(fight)});
      if(meta?.visibility!=="public")return reply({},404);
      const actors=(meta.masterData?.actors||[]).filter(x=>x.type==="Player"&&x.name?.toLowerCase()===name);const f=meta.fights?.[0];if(actors.length!==1||!f)return reply({},404);
      const report=await gql(`query($code:String!,$fight:Int!,$source:Int!){reportData{report(code:$code){events(dataType:Casts,fightIDs:[$fight],sourceID:$source,limit:10000){data nextPageTimestamp}}}}`,{code,fight:Number(fight),source:actors[0].id});
      const events=report?.events;let data=events?.data;if(typeof data==="string")data=JSON.parse(data);if(!Array.isArray(data))return reply({},502);
      const abilities=new Map((meta.masterData?.abilities||[]).map(x=>[x.gameID,x.name]));
      return reply({duration:f.endTime-f.startTime,partial:events.nextPageTimestamp!=null,casts:data.filter(x=>x.type==="cast"&&Number.isFinite(x.timestamp)&&Number.isFinite(x.abilityGameID)).map(x=>({time:x.timestamp-f.startTime,id:x.abilityGameID,name:abilities.get(x.abilityGameID)||String(x.abilityGameID)}))});
    }
    if (kind === "logs-fight") {
      const headers = await token("https://www.warcraftlogs.com/oauth/token",env.WCL_CLIENT_ID,env.WCL_CLIENT_SECRET,{grant_type:"client_credentials"});
      const [code,fight] = rest;
      const query = `query($code:String!,$fight:Int!){reportData{report(code:$code){table(dataType:Summary,fightIDs:[$fight])}}}`;
      const r=await fetch("https://www.warcraftlogs.com/api/v2/client",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables:{code,fight:Number(fight)}}),signal:AbortSignal.timeout(12000)});
      const payload=await r.json(); if(!r.ok||payload.errors?.length)return reply({error:"wcl_report_unavailable"},502);
      let table=payload.data?.reportData?.report?.table; if(typeof table==="string")table=JSON.parse(table);
      const players=Object.values(table?.data?.playerDetails||table?.playerDetails||{}).flat();
      const matches=players.filter(x=>x?.name?.toLowerCase()===name); if(matches.length!==1)return reply({error:"wcl_player_unavailable"},404);
      const info=matches[0].combatantInfo||{};
      const talents=info.talentTree||[]; const gear=info.gear||[];
      const trinkets=gear.filter((x,i)=>[12,13].includes(Number(x.slot??i))).map(x=>({...x,id:Number(x.id??x.itemID??x.itemId??x.item?.id),icon:x.icon??x.item?.icon})).filter(x=>Number.isInteger(x.id)&&x.id>0);
      await Promise.all(trinkets.map(async x=>{if(typeof x.icon==="string" && /^(https:\/\/|[a-z][a-z0-9_]*(?:\.jpg)?$)/i.test(x.icon))return;try{const m=await get("data/wow/media/item/"+x.id,"static");x.iconUrl=m.assets?.find(a=>a.key==="icon")?.value;}catch{}}));
      return reply({talents,trinkets,spec:matches[0].specs?.[0]?.spec||matches[0].spec});
    }
    if (["logs-detail","logs-zone","logs-profile"].includes(kind)) {
      const headers = await token("https://www.warcraftlogs.com/oauth/token",env.WCL_CLIENT_ID,env.WCL_CLIENT_SECRET,{grant_type:"client_credentials"});
      const id = Number(rest[0]);
      if(kind !== "logs-profile" && (!Number.isSafeInteger(id)||id<1)) return reply({},400);
      const field = kind === "logs-detail" ? `encounterRankings(encounterID:$id${rest[1]?",metric:"+rest[1]:""}${Number(rest[2])?",partition:"+Number(rest[2]):""}${rest[3]?",difficulty:"+Number(rest[3]):""})` : kind === "logs-zone" ? `zoneRankings(zoneID:$id${rest[1]?",difficulty:"+Number(rest[1]):""})` : `name classID zoneRankings${rest[0]?"(difficulty:"+Number(rest[0])+")":""}`;
      const query = `query($name:String!,$realm:String!,$region:String!${kind === "logs-profile" ? "" : ",$id:Int!"}){characterData{character(name:$name,serverSlug:$realm,serverRegion:$region){${field}}}${kind === "logs-profile" ? "worldData{expansions{id name zones{id name}}}" : ""}}`;
      const r=await fetch("https://www.warcraftlogs.com/api/v2/client",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables:{name,realm,region:region.toUpperCase(),id}}),signal:AbortSignal.timeout(12000)});
      const payload=await r.json().catch(()=>null);
      if(!r.ok||!payload||payload.errors?.length)return reply({error:"wcl_detail_unavailable"},502);
      const c=payload.data?.characterData?.character;
      if(!c)return reply({error:"wcl_character_not_found"},404);
      for(const key of ["zoneRankings","encounterRankings"])if(typeof c[key]==="string")try{c[key]=JSON.parse(c[key])}catch{return reply({error:"wcl_invalid_rankings"},502)}
      if(kind === "logs-profile") {
        const path=`profile/wow/character/${encodeURIComponent(realm)}/${encodeURIComponent(name)}`;
        const [media,keys]=await Promise.all([get(path+"/character-media","profile").catch(()=>null),get(path+"/mythic-keystone-profile","profile").catch(()=>null)]);
        c.portrait=media?.assets?.find(x=>x.key==="avatar")?.value;
        c.mythicScore=keys?.current_mythic_rating?.rating;
      }
      return reply({...c,expansions:payload.data?.worldData?.expansions});
    }
    if (kind === "logs") {
      const headers = await token(
        "https://www.warcraftlogs.com/oauth/token",
        env.WCL_CLIENT_ID,
        env.WCL_CLIENT_SECRET,
        { grant_type: "client_credentials" },
      );
      let r;
      try { r = await fetch("https://www.warcraftlogs.com/api/v2/client", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          query:
            "query($name:String!,$realm:String!,$region:String!){characterData{character(name:$name,serverSlug:$realm,serverRegion:$region){zoneRankings}}}",
          variables: { realm, name, region: region.toUpperCase() },
        }),
      });
      } catch { return reply({error:"wcl_network"},502); }
      if (!r.ok) return reply({error:"wcl_http_"+r.status},502);
      const payload = await r.json().catch(()=>null);
      if (!payload) return reply({error:"wcl_invalid_json"},502);
      if (payload.errors?.length) return reply({error:"wcl_graphql"},502);
      const character = payload.data?.characterData?.character;
      if (!character) return reply({error:"wcl_character_not_found"},404);
      let rankings = character.zoneRankings;
      if (typeof rankings === "string") { try { rankings = JSON.parse(rankings); } catch { return reply({error:"wcl_invalid_rankings"},502); } }
      const rows = Array.isArray(rankings?.rankings) ? rankings.rankings : [];
      // Warcraft Logs IDs are not Blizzard journal IDs: match English encounter names.
      const normalize = value => String(value || "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g, "");
      const wanted = new Set(rows.map(row => normalize(row.encounter?.name || row.name)).filter(Boolean));
      const matched = new Map();
      if (wanted.size) {
        try {
          const index = await get("data/wow/journal-instance/index", "static");
          const instances = (index.instances || []).filter(x => Number.isInteger(x.id)).sort((a,b)=>b.id-a.id);
          for (let i=0; i<instances.length && wanted.size; i+=6) {
            await Promise.all(instances.slice(i,i+6).map(async instance => {
              try {
                const detail = await get("data/wow/journal-instance/"+instance.id,"static");
                for (const encounter of detail.encounters || []) {
                  const key = normalize(encounter.name);
                  if (wanted.has(key) && Number.isInteger(encounter.id)) {
                    matched.set(key,{id:encounter.id,instance:instance.id}); wanted.delete(key);
                  }
                }
              } catch {}
            }));
          }
        } catch {}
      }
      const icons = new Map();
      const entries = [...matched.entries()];
      for(let i=0;i<entries.length;i+=6) await Promise.all(entries.slice(i,i+6).map(async ([key,match])=>{
        for (const [kind,id] of [["journal-encounter",match.id],["journal-instance",match.instance]]) {
          try {
            const media=await get("data/wow/media/"+kind+"/"+id,"static");
            const url=(media.assets||[]).find(x=>["icon","tile","portrait"].includes(x.key))?.value || media.assets?.[0]?.value;
            if(typeof url==="string" && url.startsWith("https://")){icons.set(key,url);break;}
          } catch {}
        }
      }));
      return reply(rows.map(row=>({...row, encounterIcon:icons.get(normalize(row.encounter?.name || row.name))})));
    }
    if (kind === "keys") {
      const path =
        "profile/wow/character/" +
        encodeURIComponent(realm) +
        "/" +
        encodeURIComponent(name) +
        "/mythic-keystone-profile";
      const d = await get(path, "profile");
      const index = await get("data/wow/mythic-keystone/season/index", "dynamic").catch(()=>null);
      const current = index?.current_season?.id ?? d.current_season?.id;
      const seasons = [...new Set([...(Array.isArray(d.seasons) ? d.seasons : []), ...(Array.isArray(index?.seasons) ? index.seasons : [])].map(s=>typeof s === "number" ? s : s?.id).filter(Number.isInteger))].sort((a,b)=>b-a);
      const selected = rest.length ? Number(rest[0]) : current;
      const season = selected ? await get(path + "/season/" + selected, "profile").catch(()=>null) : null;
      if (rest.length && !season) return reply({}, 404);
      const runs = season?.best_runs || (!rest.length ? d.current_period?.best_runs : []) || [];
      const icons = new Map();
      const names = new Map();
      await Promise.all([...new Set(runs.map(x=>x.dungeon?.id).filter(Number.isInteger))].map(async id=>{try {const dungeon=await get("data/wow/mythic-keystone/dungeon/"+id,"dynamic");const localizedName=dungeon?.name || dungeon?.dungeon?.name; if(localizedName) names.set(id,localizedName); const encounter=dungeon?.dungeon?.id; if(!encounter)return; const media=await get("data/wow/media/journal-instance/"+encounter,"static");const icon=media.assets?.find(x=>x.key==="icon"||x.key==="tile")?.value;if(icon)icons.set(id,icon);}catch{}}));
      return reply({score: season?.mythic_rating?.rating ?? (!rest.length ? d.current_mythic_rating?.rating : undefined), runs:runs.map(x=>({...x,dungeon:{...x.dungeon,name:names.get(x.dungeon?.id) || x.dungeon?.name},icon:icons.get(x.dungeon?.id)})), seasons,current,selected});
    }
    return reply({}, 404);
  } catch (e) {
    const code = String(e?.message || "");
    return reply({error:/^(credentials_missing|oauth_http_\d+|oauth_token_missing|oauth_network|oauth_timeout|oauth_credentials_encoding|oauth_redirect_\d+|oauth_invalid_json)$/.test(code)?code:"upstream_error"}, 502);
  }
}
