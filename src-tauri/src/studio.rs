use serde_json::{json as sj, Value as StudioValue};
type StudioResult = Result<StudioValue, String>;
fn io_msg(e: std::io::Error) -> String {
    e.to_string()
}
fn mirror(from: &Path, to: &Path) -> Result<(), String> {
    if from.symlink_metadata().map_err(io_msg)?.is_symlink() {
        return Err("link".into());
    }
    fs::create_dir(to).map_err(io_msg)?;
    for entry in fs::read_dir(from).map_err(io_msg)? {
        let e = entry.map_err(io_msg)?;
        let t = e.file_type().map_err(io_msg)?;
        let dst = to.join(e.file_name());
        if t.is_dir() {
            mirror(&e.path(), &dst)?
        } else if t.is_file() {
            fs::copy(e.path(), dst).map_err(io_msg)?;
        } else {
            return Err("link".into());
        }
    }
    Ok(())
}
fn snapshot(base: &Path, store: &Path) -> Result<String, String> {
    let id = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap()
        .as_millis()
        .to_string();
    let tmp = tempfile::tempdir_in(store).map_err(io_msg)?;
    let stage = tmp.path().join("stage");
    mirror(base, &stage)?;
    fs::rename(stage, store.join(&id)).map_err(io_msg)?;
    Ok(id)
}
fn swap_tree(base: &Path, source: &Path) -> Result<(), String> {
    let tmp = tempfile::tempdir_in(base.parent().ok_or("path")?).map_err(io_msg)?;
    let stage = tmp.path().join("stage");
    mirror(source, &stage)?;
    let old = tmp.path().join("old");
    fs::rename(base, &old).map_err(io_msg)?;
    if let Err(e) = fs::rename(stage, base) {
        if fs::rename(&old, base).is_err() {
            std::mem::forget(tmp);
        }
        return Err(e.to_string());
    }
    Ok(())
}
fn studio_base(path: &str) -> Result<PathBuf, String> {
    let game = Path::new(path);
    if !has_game_exe(game) || !game.is_absolute() {
        return Err("path".into());
    }
    let base = game.join("Interface").join("AddOns");
    if base.is_symlink() || base.parent().unwrap().is_symlink() {
        return Err("link".into());
    }
    fs::create_dir_all(&base).map_err(io_msg)?;
    Ok(base)
}
#[tauri::command]
async fn studio(app: AppHandle, path: String, action: String, value: String) -> StudioResult {
    tauri::async_runtime::spawn_blocking(move || studio_disk(app, path, action, value))
        .await
        .map_err(|e| e.to_string())?
}
fn studio_disk(app: AppHandle, path: String, action: String, value: String) -> StudioResult {
    static LOCK: std::sync::Mutex<()> = std::sync::Mutex::new(());
    let _guard = LOCK.lock().map_err(|_| "lock")?;
    if action == "companion_status" {
        let base = studio_base(&path)?;
        return Ok(sj!(base.join("LotusCompanion/LotusCompanion.toc").is_file() && fs::read_to_string(base.join("LotusCompanion/LotusCompanion.lua")).map(|s| s.replace("\r\n", "\n") == include_str!("LotusCompanion.lua").replace("\r\n", "\n")).unwrap_or(false)));
    }
    if action == "characters" {
        let mut rows = std::collections::BTreeMap::<(String,String), Vec<String>>::new();
        let mut details = std::collections::BTreeMap::<(String,String,String), Vec<String>>::new();
        let root = Path::new(&path).join("WTF/Account");
        if root.is_dir() {
            for account in fs::read_dir(&root).map_err(io_msg)?.flatten() {
                let mut dirs = vec![account.path().join("SavedVariables")];
                if let Ok(realms) = fs::read_dir(account.path()) {
                    for realm in realms.flatten().filter(|e| e.file_type().map(|t|t.is_dir()).unwrap_or(false)) {
                        if let Ok(chars) = fs::read_dir(realm.path()) {
                            for character in chars.flatten() { dirs.push(character.path().join("SavedVariables")); }
                        }
                    }
                }
                for dir in dirs {
                    for name in ["LotusCompanion.lua", "LotusCompanion.lua.bak"] {
                        let file = dir.join(name);
                        if !file.metadata().map(|m|m.is_file() && m.len() <= 8_000_000).unwrap_or(false) { continue; }
                        let Ok(data) = fs::read(&file) else { continue; };
                        for row in String::from_utf8_lossy(&data).split('"').filter(|x|x.starts_with("LC2|")) {
                            let f: Vec<String> = row.split('|').map(str::to_string).collect();
                            if f.len()<5 || f[4].parse::<u64>().is_err() { continue; }
                            let k=(f[1].to_lowercase(),f[2].to_lowercase(),f[3].clone());
                            if details.get(&k).map(|old|old[4].parse::<u64>().unwrap_or(0)>=f[4].parse::<u64>().unwrap_or(0)).unwrap_or(false) {continue;}
                            details.insert(k,f);
                        }
                        for row in String::from_utf8_lossy(&data).split('"').filter(|x|x.starts_with("LC1|") || x.starts_with("LC3|")) {
                            let fields: Vec<String> = row.split('|').map(str::to_string).collect();
                            if !(fields.len()==10 || fields.len()==11 || (fields.len()==12 && fields[0]=="LC3" && fields[11].parse::<u64>().is_ok())) || fields[1].is_empty() || fields[8].parse::<u64>().is_err() { continue; }
                            let key = (fields[1].to_lowercase(), fields[2].to_lowercase());
                            if rows.get(&key).map(|old|old[8].parse::<u64>().unwrap_or(0) >= fields[8].parse::<u64>().unwrap_or(0)).unwrap_or(false) { continue; }
                            rows.insert(key, fields);
                        }
                    }
                }
            }
        }
        // A migrated full-name row identifies its previous first-name row by
        // exact capture timestamp. Ignore that legacy row from .bak only when
        // the correspondence is unambiguous (two players can share a first name).
        let mut aliases = std::collections::BTreeMap::<(String,String,u64),usize>::new();
        for ((name,realm), fields) in rows.iter() {
            if fields.len()==12 {
                if let (Some((first,_)), Ok(stamp)) = (name.split_once(' '), fields[11].parse::<u64>()) {
                    *aliases.entry((first.to_string(),realm.clone(),stamp)).or_default() += 1;
                }
            }
        }
        rows.retain(|(name,realm), fields| {
            let stamp=fields[8].parse::<u64>().unwrap_or(0);
            aliases.get(&(name.clone(),realm.clone(),stamp)) != Some(&1)
        });
        for ((name,realm), fields) in rows.iter_mut() {
            let mut extra = serde_json::Map::new();
            for kind in ["inventory","bank","reputation","currency","calendar","durability"] {
                if let Some(f)=details.get(&(name.clone(),realm.clone(),kind.to_string())) {
                    extra.insert(kind.to_string(),sj!({"time":f[4],"rows":f[5..].iter().map(|r|r.split(';').collect::<Vec<_>>()).collect::<Vec<_>>()}));
                }
            }
            let migrated_at = if fields.len() == 12 { fields.pop() } else { None };
            let faction = if fields.len() == 11 { fields.pop().unwrap_or_default() } else { String::new() };
            fields.push(StudioValue::Object(extra).to_string());
            fields.push(faction);
            if let Some(stamp) = migrated_at { fields.push(stamp); }
        }
        return Ok(sj!(rows.into_values().collect::<Vec<_>>()));
    }
    let base = studio_base(&path)?;
    if action == "companion" {
            if game_process_blocking(path.clone(), false)? { return Err("running".into()); }
            let dest = base.join("LotusCompanion");
            let disabled = base.join("LotusCompanion.disabled");
            if !dest.exists() && disabled.is_dir() && !disabled.is_symlink() { fs::rename(&disabled, &dest).map_err(io_msg)?; }
            if dest.is_symlink() { return Err("link".into()); }
            let tmp = tempfile::tempdir_in(&base).map_err(io_msg)?;
            fs::write(
                tmp.path().join("LotusCompanion.lua"),
                include_str!("LotusCompanion.lua"),
            )
            .map_err(io_msg)?;
            fs::write(tmp.path().join("LotusCompanion.toc"),"## Interface: 120000, 120001, 120005, 120007, 120100, 50500, 50503, 20505, 11508, 16000, 16001, 16002, 16003, 16004, 16005\n## Title: Lotus Companion\n## Notes: Synchronizes character data, inventory, bank, reputation and currencies with Lotus Client.\n## Notes-deDE: Synchronisiert Charakterdaten, Inventar, Bank, Ruf und Währungen mit dem Lotus Client.\n## IconTexture: Interface\\AddOns\\LotusCompanion\\Icon\n## SavedVariables: LotusRoster, LotusDetails\nLotusCompanion.lua\n").map_err(io_msg)?;
            fs::write(tmp.path().join("Icon.tga"), include_bytes!("LotusCompanionIcon.tga")).map_err(io_msg)?;
            if dest.exists() {
                swap_tree(&dest, tmp.path())?
            } else {
                let stage = tmp.path().join("LotusCompanion");
                fs::create_dir(&stage).map_err(io_msg)?;
                for name in ["LotusCompanion.lua", "LotusCompanion.toc", "Icon.tga"] { fs::rename(tmp.path().join(name), stage.join(name)).map_err(io_msg)?; }
                fs::rename(stage, &dest).map_err(io_msg)?;
            }
            return Ok(sj!(true));
    }
    let mut hash = std::collections::hash_map::DefaultHasher::new();
    path.to_lowercase().hash(&mut hash);
    let store = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("backups")
        .join(hash.finish().to_string());
    fs::create_dir_all(&store).map_err(io_msg)?;
    let valid = |id: &str| id.len() == 13 && id.bytes().all(|c| c.is_ascii_digit());
    if action == "list" {
        let mut ids = fs::read_dir(store)
            .map_err(io_msg)?
            .flatten()
            .filter_map(|x| x.file_name().into_string().ok())
            .filter(|s| valid(s))
            .collect::<Vec<_>>();
        ids.sort_unstable();
        ids.reverse();
        return Ok(sj!(ids));
    }
    if action == "backup" {
        return Ok(sj!(snapshot(&base, &store)?));
    }
    if action == "delete" && valid(&value) {
        fs::remove_dir_all(store.join(value)).map_err(io_msg)?;
        return Ok(sj!(true));
    }
    if game_process_blocking(path, false)? {
        return Err("running".into());
    }
    match action.as_str() {
        "restore" if valid(&value) && store.join(&value).is_dir() => {
            snapshot(&base, &store)?;
            swap_tree(&base, &store.join(value))?
        }
        "preset" => {
            let states: std::collections::HashMap<String, bool> =
                serde_json::from_str(&value).map_err(|_| "preset")?;
            let id = snapshot(&base, &store)?;
            for a in addon_entries(&base)? {
                if let Some(&state) = states.get(a.folder.trim_end_matches(".disabled")) {
                    if state != a.enabled {
                        if let Err(e) =
                            toggle_addon(base.to_string_lossy().into_owned(), a.folder, state)
                        {
                            swap_tree(&base, &store.join(id))?;
                            return Err(e);
                        }
                    }
                }
            }
        }
        _ => return Err("action".into()),
    }
    Ok(sj!(true))
}
#[tauri::command]
async fn github_release(repo: String, asset: Option<u64>, path: String) -> StudioResult {
    let (owner, name) = github_repo(&repo)?;
    let client = reqwest::Client::builder()
        .user_agent("Lotus-Client")
        .timeout(std::time::Duration::from_secs(90))
        .build()
        .map_err(|e| e.to_string())?;
    let url = format!("https://api.github.com/repos/{owner}/{name}/releases");
    let err = |e: reqwest::Error| e.to_string();
    if let Some(id) = asset {
        let base = studio_base(&path)?;
        let mut r = client
            .get(format!("{url}/assets/{id}"))
            .header("Accept", "application/octet-stream")
            .send()
            .await
            .map_err(err)?
            .error_for_status()
            .map_err(err)?;
        let dir=crate::lotus_temp_root()?.join("Downloads");
        std::fs::create_dir_all(&dir).map_err(io_msg)?;
        let mut tmp = tempfile::NamedTempFile::new_in(dir).map_err(io_msg)?;
        let mut size = 0;
        while let Some(c) = r.chunk().await.map_err(err)? {
            size += c.len();
            if size > 268435456 {
                return Err("size".into());
            }
            tmp.write_all(&c).map_err(io_msg)?;
        }
        if game_process(path, false).await? {
            return Err("running".into());
        }
        return import_local_zip(
            tmp.path().to_string_lossy().into_owned(),
            base.to_string_lossy().into_owned(),
        )
        .map(|v| sj!(v));
    }
    client
        .get(url)
        .send()
        .await
        .map_err(err)?
        .error_for_status()
        .map_err(err)?
        .json()
        .await
        .map_err(err)
}
#[cfg(test)]
mod snapshot_tests {
    use super::*;
    #[test]
    fn restores_addons_and_manifest_without_touching_wtf() {
        let root = tempfile::tempdir().unwrap();
        let base = root.path().join("AddOns");
        let store = root.path().join("store");
        fs::create_dir(&store).unwrap();
        fs::create_dir_all(base.join("A")).unwrap();
        fs::write(root.path().join("WTF"), "untouched").unwrap();
        fs::write(base.join("A/A.toc"), "1").unwrap();
        fs::write(base.join(".lotus-launcher-manifest.json"), "[]").unwrap();
        let id = snapshot(&base, &store).unwrap();
        fs::remove_dir_all(base.join("A")).unwrap();
        fs::write(base.join("new"), "2").unwrap();
        swap_tree(&base, &store.join(id)).unwrap();
        assert_eq!(fs::read_to_string(base.join("A/A.toc")).unwrap(), "1");
        assert!(base.join(".lotus-launcher-manifest.json").exists());
        assert!(!base.join("new").exists());
        assert_eq!(
            fs::read_to_string(root.path().join("WTF")).unwrap(),
            "untouched"
        );
        assert!(swap_tree(&base, &store.join("missing")).is_err());
        assert!(base.join("A/A.toc").exists());
    }
}

#[tauri::command]
async fn studio_health() -> StudioResult {
    let client = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(8))
        .redirect(reqwest::redirect::Policy::none())
        .build()
        .map_err(|_| "client")?;
    let root = LOTUS_ORIGIN;
    let response = client
        .get(root)
        .send()
        .await
        .map_err(|_| "offline")?
        .error_for_status()
        .map_err(|_| "gateway")?;
    let info = response
        .json::<StudioValue>()
        .await
        .map_err(|_| "gateway")?;
    let blizzard = match client.get(format!("{root}/health")).send().await {
        Ok(r) if r.status().is_success() => {
            r.json::<StudioValue>().await.unwrap_or_default()["oauth"] == "ok"
        }
        _ => false,
    };
    let mut state = sj!({"version":info["version"],"blizzard":blizzard,"studio":false});
    if let Ok(r) = client
        .get(format!("{root}/v1/studio/eu/status"))
        .send()
        .await
    {
        state["status"] = sj!(r.status().as_u16());
        if r.status().is_success() {
            let data = r.json::<StudioValue>().await.unwrap_or_default();
            state["studio"] = sj!(data["studio"] == true);
            state["logs"] = data["logs"].clone();
            state["battle"] = data["battle"].clone();
        }
    }
    Ok(state)
}
#[tauri::command]
async fn studio_tooltip(spell: u32, language: String) -> StudioResult {
    let locale = match language.as_str() {
        "de" => 3,
        "fr" => 2,
        "es" => 6,
        "ru" => 7,
        "pt" => 8,
        "it" => 9,
        _ => 0,
    };
    let data = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(7))
        .build()
        .map_err(|_| "client")?
        .get(format!(
            "https://nether.wowhead.com/tooltip/spell/{spell}?dataEnv=1&locale={locale}"
        ))
        .send()
        .await
        .map_err(|_| "network")?
        .error_for_status()
        .map_err(|_| "spell")?
        .json::<StudioValue>()
        .await
        .map_err(|_| "json")?;
    Ok(sj!(data["tooltip"].as_str().unwrap_or("")))
}

#[tauri::command]
async fn portrait_png(url: String) -> Result<tauri::ipc::Response, String> {
    if !url.starts_with("https://render.worldofwarcraft.com/") || !url.ends_with("-raw.png") {
        return Err("url".into());
    }
    let mut response = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .timeout(std::time::Duration::from_secs(12))
        .build()
        .map_err(|_| "client")?
        .get(url)
        .send()
        .await
        .map_err(|_| "network")?
        .error_for_status()
        .map_err(|_| "image")?;
    let mut bytes = Vec::new();
    while let Some(c) = response.chunk().await.map_err(|_| "read")? {
        if bytes.len() + c.len() > 12 * 1024 * 1024 {
            return Err("size".into());
        }
        bytes.extend_from_slice(&c)
    }
    Ok(tauri::ipc::Response::new(bytes))
}
#[tauri::command]
async fn classic_talent_icon(spell: u32) -> Result<String, String> {
    let r = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(8))
        .build()
        .map_err(|_| "client")?
        .get(format!(
            "https://nether.wowhead.com/tooltip/spell/{spell}?dataEnv=4&locale=3"
        ))
        .send()
        .await
        .map_err(|_| "network")?
        .json::<StudioValue>()
        .await
        .map_err(|_| "json")?;
    let icon = r["icon"].as_str().ok_or("icon")?;
    if icon.is_empty()
        || !icon
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | '-'))
    {
        return Err("icon".into());
    }
    Ok(format!(
        "https://wow.zamimg.com/images/wow/icons/medium/{icon}.jpg"
    ))
}

#[tauri::command]
async fn snapshot_icon(id: u32, currency: bool) -> Result<String, String> {
    let client = reqwest::Client::builder().timeout(std::time::Duration::from_secs(5)).build().map_err(|_| "client")?;
    let kind = if currency { "currency" } else { "item" };
    for env in [4, 1] {
        let url = format!("https://nether.wowhead.com/tooltip/{kind}/{id}?dataEnv={env}&locale=0");
        if let Ok(response) = client.get(url).send().await {
            if let Ok(data) = response.json::<StudioValue>().await {
                if let Some(icon) = data["icon"].as_str() {
                    if !icon.is_empty() && icon.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-') {
                        return Ok(format!("https://wow.zamimg.com/images/wow/icons/large/{icon}.jpg"));
                    }
                }
            }
        }
    }
    Err("icon".into())
}
