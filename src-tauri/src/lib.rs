include!("studio.rs");
use serde::{Deserialize, Serialize};
use std::{fs, io::{Read, Write}, path::{Path, PathBuf}, hash::{Hash, Hasher}};
use tauri::{AppHandle, Manager, Emitter};
use std::process::Command;
#[cfg(windows)]
use std::os::windows::process::CommandExt;

const CF_BASE: &str = "https://api.curseforge.com/v1";
const LOTUS_ORIGIN: &str = env!("LOTUS_ORIGIN");
const CF_GATEWAY: &str = concat!(env!("LOTUS_ORIGIN"),"/v1/curseforge");
const CF_SHARED: &str = "lotus-shared-gateway";
fn cf_base(key: &str) -> &'static str { if key == CF_SHARED { CF_GATEWAY } else { CF_BASE } }
const WOW_GAME_ID: u32 = 1;
const WOW_ADDON_CLASS_ID: u32 = 1;
const MAX_ARCHIVE_BYTES: u64 = 2 * 1024 * 1024 * 1024;
const MAX_EXPANDED_BYTES: u64 = 8 * 1024 * 1024 * 1024;
const ARCHIVE_LIMIT_ERROR: &str = "ZIP-Datei überschreitet das 2-GiB-Limit.";
struct DownloadArchive { file: tempfile::NamedTempFile, size: u64 }
impl DownloadArchive {
    fn len(&self) -> u64 { self.size }
    fn path(&self) -> &Path { self.file.path() }
    fn sha1(&self) -> Result<String,String> {
        use sha1::{Digest,Sha1};
            let mut reader=fs::File::open(self.path()).map_err(|e|e.to_string())?;
        let mut hash=Sha1::new(); let mut buf=[0u8;65536];
        loop { let n=reader.read(&mut buf).map_err(|e|e.to_string())?; if n==0 {break;} hash.update(&buf[..n]); }
        Ok(format!("{:x}",hash.finalize()))
    }
}
fn open_archive(path: &Path) -> Result<zip::ZipArchive<fs::File>,String> {
    zip::ZipArchive::new(fs::File::open(path).map_err(|e|e.to_string())?).map_err(|e|e.to_string())
}

#[derive(Serialize, Deserialize, Clone)]
struct GameInstall { id: String, name: String, path: String, addon_path: String, version: String }
#[derive(Serialize, Clone)]
struct AddonInfo { curseforge_id: Option<u32>, name: String, folder: String, version: String, title: String, enabled: bool, parent: Option<String> }
#[derive(Serialize, Clone)]
struct CurseAddon { id: u32, name: String, summary: String, authors: Vec<CfAuthor>, download_count: u64, logo: Option<String>, website_url: Option<String>, github_url: Option<String>, latest_file_id: Option<u32>, categories: Vec<CfCategory>, latest_files: Vec<CfFile> }
#[derive(Serialize, Deserialize, Clone)]
struct ManagedAddon { mod_id: u32, file_id: u32, name: String, folders: Vec<String>, #[serde(default)] source: Option<String> }
#[derive(Serialize, Clone)]
struct AddonUpdate { mod_id: u32, current_file_id: u32, latest_file_id: u32, name: String, latest_version: String }
#[derive(Serialize)]
struct SearchPage { addons: Vec<CurseAddon>, next_index: u32, has_more: bool }
#[derive(Deserialize)]
struct CfResponse<T> { data: T }
#[derive(Deserialize)]
struct CfMod { id: u32, name: String, summary: Option<String>, authors: Option<Vec<CfAuthor>>, downloadCount: Option<u64>, logo: Option<CfLogo>, links: Option<CfLinks>, latestFiles: Option<Vec<CfFile>>, latestFilesIndexes: Option<Vec<CfFileIndex>>, categories: Option<Vec<CfCategory>> }
#[derive(Deserialize, Serialize, Clone)]
struct CfAuthor { id: Option<u32>, name: String, url: Option<String> }
#[derive(Deserialize)]
struct CfLogo { url: Option<String>, thumbnailUrl: Option<String> }
#[derive(serde::Deserialize)]
#[allow(non_snake_case)]
struct CfFileIndex { fileId: u32, gameVersionTypeId: Option<u32> }
#[derive(Deserialize)]
struct CfLinks { websiteUrl: Option<String>, sourceUrl: Option<String> }
#[derive(Debug, Clone, Deserialize, Serialize)]
struct CfHash { value: String, algo: u32 }
#[derive(Deserialize, Serialize, Clone)]
struct CfDependency { modId:u32, relationType:u32 }
#[derive(Deserialize, Serialize, Clone)]
struct CfFile { releaseType: Option<u32>, dependencies: Option<Vec<CfDependency>>, hashes: Option<Vec<CfHash>>, id: u32, displayName: Option<String>, fileName: Option<String>, fileDate: Option<String>, gameVersions: Option<Vec<String>>, downloadUrl: Option<String> }
#[derive(Deserialize)]
#[derive(Serialize)]
struct CfGameVersionType { id: u32, name: String, slug: Option<String> }
#[derive(Deserialize, Serialize, Clone)]
struct CfCategory { id: u32, name: String, #[serde(rename = "classId")] class_id: Option<u32>, #[serde(rename = "parentCategoryId")] parent_category_id: Option<u32> }

fn candidate_roots() -> Vec<PathBuf> {
    let mut roots = Vec::new();
    #[cfg(target_os = "windows")]
    {
        for var in ["ProgramFiles(x86)", "ProgramFiles"] {
            if let Ok(base) = std::env::var(var) {
                let base = PathBuf::from(base);
                roots.push(base.join("World of Warcraft"));
                roots.push(base.join("WorldOfWarcraft"));
                roots.push(base.join("WoW Forever"));
                roots.push(base.join("Games"));
                roots.push(base.join("Battle.net"));
            }
        }
        for drive in b'C'..=b'Z' {
            let root = PathBuf::from(format!("{}:\\", drive as char));
            if root.exists() {
                roots.push(root.clone());
                roots.push(root.join("Games"));
                roots.push(root.join("Game"));
                roots.push(root.join("World of Warcraft"));
                roots.push(root.join("WorldOfWarcraft"));
                roots.push(root.join("WoW Forever"));
                roots.push(root.join("Blizzard"));
            }
        }
        if let Ok(local) = std::env::var("LOCALAPPDATA") {
            let user = PathBuf::from(local).parent().unwrap_or(Path::new(".")).to_path_buf();
            for folder in ["Games", "Game", "World of Warcraft", "WoW Forever", "Downloads", "Desktop"] {
                roots.push(user.join(folder));
            }
        }
        if let Ok(profile) = std::env::var("USERPROFILE") {
            let user = PathBuf::from(profile);
            for folder in ["Games", "Game", "World of Warcraft", "WoW Forever", "Downloads", "Desktop", "Documents"] {
                roots.push(user.join(folder));
            }
        }
    }
    roots.sort();
    roots.dedup();
    roots
}

fn make_install(game: &Path, name: String, version: String, id_prefix: &str) -> GameInstall {
    let path_string = game.to_string_lossy().to_string();
    let mut hasher = std::collections::hash_map::DefaultHasher::new();
    path_string.to_lowercase().hash(&mut hasher);
    GameInstall {
        id: format!("{}-{:x}", id_prefix, hasher.finish()),
        name,
        path: path_string.clone(),
        addon_path: game.join("Interface").join("AddOns").to_string_lossy().to_string(),
        version,
    }
}

fn has_game_exe(root: &Path) -> bool {
    ["Wow.exe", "WowClassic.exe", "WowClassicT.exe", "WowT.exe", "WowB.exe"].iter().any(|name| root.join(name).is_file())
}

fn inspect_install(root: &Path) -> Vec<GameInstall> {
    let mut found = Vec::new();
    let versions = [
        ("_retail_", "Retail", "Retail"),
        ("_classic_", "Classic", "Classic"),
        ("_classic_era_", "Classic Era", "Classic Era"),
        ("_anniversary_", "Anniversary", "Anniversary"),
        ("_forever_", "Forever", "Forever"),
    ];
    for (folder, name, version) in versions {
        let game = root.join(folder);
        if game.is_dir() && has_game_exe(&game) {
            found.push(make_install(&game, name.into(), version.into(), folder.trim_matches('_')));
        }
    }
    // Standalone clients such as WoW Forever do not use Battle.net's _retail_ layout.
    if has_game_exe(root) {
        let folder_name = root.file_name().and_then(|x| x.to_str()).unwrap_or("");
        let is_version_dir = folder_name.starts_with('_') && folder_name.ends_with('_');
        let is_forever = folder_name.to_ascii_lowercase().contains("forever") || root.to_string_lossy().to_ascii_lowercase().contains("wow forever");
        if is_version_dir { return found; }
        let label = if is_forever { "Forever" } else { "Eigene WoW-Installation" };
        let version = if is_forever { "Forever" } else { "Benutzerdefiniert" };
        found.push(make_install(root, label.into(), version.into(), if is_forever { "wow-forever" } else { "custom" }));
    }
    found
}

fn scan_tree(base: &Path, depth: usize, found: &mut Vec<GameInstall>) {
    if depth > 3 || !base.is_dir() { return; }
    let direct = inspect_install(base);
    found.extend(direct);
    if depth == 3 { return; }
    let Ok(entries) = fs::read_dir(base) else { return; };
    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_dir() { continue; }
        let name = entry.file_name().to_string_lossy().to_ascii_lowercase();
        let base_text = base.to_string_lossy();
        let is_drive_root = base_text.len() <= 3 && base_text.contains(':');
        if depth == 0 && is_drive_root && !["games", "game", "world of warcraft", "worldofwarcraft", "wow forever", "blizzard", "steamlibrary", "mmorpg"].contains(&name.as_str()) { continue; }
        if depth == 0 && base.file_name().and_then(|x| x.to_str()).map(|x| x.to_ascii_lowercase().starts_with("program files")).unwrap_or(false) && !["world of warcraft", "worldofwarcraft", "wow forever", "games", "game", "blizzard", "battle.net"].contains(&name.as_str()) { continue; }
        if name.starts_with('$') || name == "windows" || name == "programdata" || name == "system volume information" || name == "$recycle.bin" || name == "recycler" || name == "appdata" || name == "node_modules" { continue; }
        scan_tree(&path, depth + 1, found);
    }
}

#[tauri::command]
fn detect_wow_installs() -> Vec<GameInstall> {
    let mut found = Vec::new();
    for root in candidate_roots() { scan_tree(&root, 0, &mut found); }
    found.sort_by(|a, b| a.path.to_lowercase().cmp(&b.path.to_lowercase()));
    found.dedup_by(|a, b| a.path.eq_ignore_ascii_case(&b.path));
    found
}

#[tauri::command]
fn choose_install_folder() -> Option<String> {
    rfd::FileDialog::new().set_title("WoW-Installationsordner auswählen").pick_folder().map(|p| p.to_string_lossy().to_string())
}


#[tauri::command]
fn choose_download_folder() -> Option<String> {
    rfd::FileDialog::new().set_title("Downloadordner auswählen").pick_folder().map(|p| p.to_string_lossy().to_string())
}

#[tauri::command]
fn choose_zip_file() -> Option<String> {
    rfd::FileDialog::new().set_title("WoW-Addon-ZIP auswählen").add_filter("ZIP-Archive", &["zip"]).pick_file().map(|p| p.to_string_lossy().to_string())
}

#[tauri::command]
fn open_profile_folder(path: String) -> Result<(), String> {
    let folder = PathBuf::from(path);
    if !folder.is_dir() {
        let is_addons = folder.file_name().and_then(|x| x.to_str()).map(|x| x.eq_ignore_ascii_case("AddOns")).unwrap_or(false);
        let game_root_exists = folder.parent().and_then(Path::parent).map(Path::is_dir).unwrap_or(false);
        if is_addons && game_root_exists { fs::create_dir_all(&folder).map_err(|e| e.to_string())?; }
        else { return Err("Der Profilordner existiert nicht.".into()); }
    }
    #[cfg(target_os = "windows")]
    { Command::new("explorer.exe").arg(folder).spawn().map_err(|e| e.to_string())?; }
    #[cfg(not(target_os = "windows"))]
    { return Err("Das Öffnen im Explorer ist nur unter Windows verfügbar.".into()); }
    Ok(())
}
#[tauri::command]
fn add_install_path(path: String) -> Result<Vec<GameInstall>, String> {
    let mut p = PathBuf::from(path);
    if !p.is_dir() { return Err("Der angegebene Ordner existiert nicht.".into()); }
    let leaf = |p: &Path| p.file_name().and_then(|x| x.to_str()).unwrap_or("").to_ascii_lowercase();
    if leaf(&p) == "addons" && p.parent().map(|x| leaf(x) == "interface").unwrap_or(false) {
        p = p.parent().and_then(Path::parent).unwrap_or(&p).to_path_buf();
    } else if leaf(&p) == "interface" { p = p.parent().unwrap_or(&p).to_path_buf(); }
    let folder = leaf(&p);
    let versions = [("_retail_", "Retail"), ("_classic_", "Classic"), ("_classic_era_", "Classic Era"), ("_anniversary_", "Anniversary"), ("_forever_", "Forever")];
    let found = if let Some((_, label)) = versions.iter().find(|(name, _)| *name == folder.as_str()) {
        if has_game_exe(&p) { vec![make_install(&p, (*label).into(), (*label).into(), folder.trim_matches('_'))] } else { Vec::new() }
    } else {
        inspect_install(&p).into_iter().filter(|x| x.version != "Benutzerdefiniert").collect()
    };
    if found.is_empty() { return Err("Ungültiger WoW-Ordner. Bitte einen unterstützten Spielordner mit WoW-Programmdatei auswählen (Retail, Classic, Classic Era, Anniversary oder Forever).".into()); }
    Ok(found)
}
fn migrate_legacy_config(dir: &std::path::Path) -> Result<(), String> {
    if let Some(parent) = dir.parent() {
        let old = parent.join("de.azeroth.manager");
        for name in ["profiles.json", "curseforge-key.txt"] {
            let target = dir.join(name);
            if name == "curseforge-key.txt" && dir.join("curseforge-key-deleted").exists() { continue; }
            if !target.exists() && old.join(name).is_file() { fs::copy(old.join(name), target).map_err(|e| e.to_string())?; }
        }
    }
    Ok(())
}
fn profiles_file(app: &AppHandle) -> Result<PathBuf, String> { let dir = app.path().app_config_dir().map_err(|e| e.to_string())?; fs::create_dir_all(&dir).map_err(|e| e.to_string())?; migrate_legacy_config(&dir)?; Ok(dir.join("profiles.json")) }
#[tauri::command]
fn load_saved_profiles(app: AppHandle) -> Result<Vec<GameInstall>, String> { let p = profiles_file(&app)?; if !p.exists() { return Ok(Vec::new()); } let mut profiles: Vec<GameInstall> = serde_json::from_slice(&fs::read(p).map_err(|e|e.to_string())?).map_err(|e|e.to_string())?; profiles.retain(|profile| has_game_exe(Path::new(&profile.path))); Ok(profiles) }
#[tauri::command]
fn save_profiles(app: AppHandle, profiles: Vec<GameInstall>) -> Result<(), String> { let p = profiles_file(&app)?; let bytes = serde_json::to_vec_pretty(&profiles).map_err(|e|e.to_string())?; fs::write(p,bytes).map_err(|e|e.to_string()) }
fn addon_entries(path: &Path) -> Result<Vec<AddonInfo>, String> {
    if !path.exists() { return Ok(Vec::new()); }
    let mut addons = Vec::new();
    for entry in fs::read_dir(path).map_err(|e| e.to_string())?.flatten() {
        let p = entry.path(); if !p.is_dir() { continue; }
        let folder = entry.file_name().to_string_lossy().to_string();
        let enabled = !folder.ends_with(".disabled");
        let mut has_toc = false; let mut title = folder.trim_end_matches(".disabled").to_string(); let mut version = "Unbekannt".to_string(); let mut curseforge_id = None; let mut parent = None;
        if let Ok(files) = fs::read_dir(&p) {
            for f in files.flatten() { if f.path().extension().and_then(|x| x.to_str()).map(|x| x.eq_ignore_ascii_case("toc")).unwrap_or(false) {
                has_toc = true; if let Ok(contents) = fs::read_to_string(f.path()) { for line in contents.lines().take(80) {
                    if let Some(v) = line.strip_prefix("## X-Part-Of:") { parent = Some(v.trim().to_string()); }
                    if let Some(v) = line.strip_prefix("## Title:") { title = v.trim().to_string(); }
                    if let Some(v) = line.strip_prefix("## Version:") { version = v.trim().to_string(); }
                    if let Some(v) = line.strip_prefix("## X-Curse-Project-ID:") { curseforge_id = v.trim().parse::<u32>().ok(); }
                }} break;
            }}
        }
        if !has_toc { continue; }
        addons.push(AddonInfo { curseforge_id, name: title.clone(), folder: folder.clone(), version, title, enabled, parent });
    }
    addons.sort_by(|a,b| a.name.to_lowercase().cmp(&b.name.to_lowercase())); Ok(addons)
}
#[tauri::command]
fn list_addons(addon_path: String) -> Result<Vec<AddonInfo>, String> { addon_entries(Path::new(&addon_path)) }
#[tauri::command]
fn toggle_addon(addon_path: String, folder: String, enabled: bool) -> Result<(), String> {
    if folder.contains('/') || folder.contains('\\') || folder == "." || folder == ".." { return Err("Ungültiger Addon-Ordner.".into()); }
    let base = PathBuf::from(addon_path); let current = base.join(&folder);
    if !current.is_dir() { return Err("Addon-Ordner nicht gefunden.".into()); }
    let new_name = if enabled { folder.strip_suffix(".disabled").unwrap_or(&folder).to_string() } else if folder.ends_with(".disabled") { folder.clone() } else { format!("{folder}.disabled") };
    fs::rename(current, base.join(new_name)).map_err(|e| e.to_string())
}
#[tauri::command]
fn remove_duplicate_folders(addon_path: String, folders: Vec<String>) -> Result<(), String> {
    let base = fs::canonicalize(&addon_path).map_err(|e| e.to_string())?;
    if !base.file_name().and_then(|n| n.to_str()).map_or(false, |n| n.eq_ignore_ascii_case("AddOns")) { return Err("Invalid AddOns path".into()); }
    let manifest = manifest_path(&addon_path);
    let managed: Vec<ManagedAddon> = if manifest.exists() { serde_json::from_slice(&fs::read(manifest).map_err(|e| e.to_string())?).map_err(|e| e.to_string())? } else { Vec::new() };
    let entries = addon_entries(&base)?;
    let mut targets = Vec::new();
    for name in &folders {
        if name.is_empty() || name.contains(':') || name.contains('/') || name.contains('\\') || name.ends_with('.') || name.ends_with(' ') || !matches!(Path::new(name).components().next(), Some(std::path::Component::Normal(_))) || Path::new(name).components().count()!=1 { return Err("Invalid folder".into()); }
        let a = entries.iter().find(|a| &a.folder==name).ok_or("Missing addon")?;
        let is_managed = |folder: &str| managed.iter().any(|m| m.folders.iter().any(|f| f.eq_ignore_ascii_case(folder.trim_end_matches(".disabled"))));
        if a.parent.is_some() || a.curseforge_id.is_none() || is_managed(name) || !entries.iter().any(|b| b.folder!=a.folder && !folders.contains(&b.folder) && b.parent.is_none() && b.curseforge_id==a.curseforge_id && b.title.eq_ignore_ascii_case(&a.title) && b.version!=a.version && !is_managed(&b.folder)) { return Err("No safe duplicate match".into()); }
        let target=base.join(name); let meta=fs::symlink_metadata(&target).map_err(|e| e.to_string())?;
        if !meta.is_dir() || meta.file_type().is_symlink() || fs::canonicalize(&target).map_err(|e| e.to_string())?.parent()!=Some(base.as_path()) { return Err("Unsafe addon folder".into()); }
        #[cfg(windows)] { use std::os::windows::fs::MetadataExt; if meta.file_attributes() & 0x400 != 0 { return Err("Unsafe reparse point".into()); } }
        if !targets.contains(&target) { targets.push(target); }
    }
    for target in targets { fs::remove_dir_all(target).map_err(|e| e.to_string())?; }
    Ok(())
}
#[tauri::command]
fn remove_addon(addon_path: String, folder: String) -> Result<(), String> {
    if folder.contains('/') || folder.contains('\\') || folder == "." || folder == ".." { return Err("Ungültiger Addon-Ordner.".into()); }
    let base = PathBuf::from(&addon_path);
    if !base.is_dir() { return Err("Der AddOns-Ordner existiert nicht.".into()); }
    let manifest = manifest_path(&addon_path);
    let mut managed: Vec<ManagedAddon> = if manifest.exists() { serde_json::from_slice(&fs::read(&manifest).map_err(|e| e.to_string())?).unwrap_or_default() } else { Vec::new() };
    let lookup_folder = folder.strip_suffix(".disabled").unwrap_or(&folder);
    let related: Vec<ManagedAddon> = managed.iter().filter(|item| item.folders.iter().any(|name| name.eq_ignore_ascii_case(lookup_folder))).cloned().collect();
    let mut targets = if related.is_empty() { vec![folder.clone()] } else { related.iter().flat_map(|item| item.folders.clone()).collect() };
    targets.sort(); targets.dedup();
    // Only delete direct AddOns children; never touch WTF/SavedVariables.
    let base = fs::canonicalize(&base).map_err(|e| e.to_string())?;
    if !base.file_name().and_then(|n| n.to_str()).map_or(false, |n| n.eq_ignore_ascii_case("AddOns")) {
        return Err("Ungültiger AddOns-Pfad.".into());
    }
    let mut deletion_paths = Vec::new();
    for name in &targets {
        if name.is_empty() || name.contains(':') || name.ends_with('.') || name.ends_with(' ') || !matches!(Path::new(name).components().next(), Some(std::path::Component::Normal(_))) || Path::new(name).components().count() != 1 || name.contains('/') || name.contains('\\') {
            return Err("Ungültiger Addon-Ordner.".into());
        }
        let target = base.join(name);
        let disabled_target = base.join(format!("{name}.disabled"));
        for actual in [target, disabled_target] {
            let meta = match fs::symlink_metadata(&actual) {
                Ok(meta) => meta,
                Err(e) if e.kind() == std::io::ErrorKind::NotFound => continue,
                Err(e) => return Err(e.to_string()),
            };
            if !meta.is_dir() || meta.file_type().is_symlink() || fs::canonicalize(&actual).map_err(|e| e.to_string())?.parent() != Some(base.as_path()) {
                return Err(format!("Unsicherer Addon-Ordner: {}", actual.display()));
            }
            #[cfg(windows)]
            {
                use std::os::windows::fs::MetadataExt;
                if meta.file_attributes() & 0x400 != 0 { return Err("Addon-Ordner ist ein Verknüpfungspunkt.".into()); }
            }
            if !deletion_paths.contains(&actual) { deletion_paths.push(actual); }
        }
    }
    for actual in deletion_paths {
        fs::remove_dir_all(&actual).map_err(|e| format!("Konnte '{}' nicht endgültig löschen: {e}", actual.display()))?;
    }
    if !related.is_empty() {
        let ids: Vec<u32> = related.iter().map(|item| item.mod_id).collect();
        managed.retain(|item| !ids.contains(&item.mod_id));
        fs::write(manifest, serde_json::to_vec_pretty(&managed).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
fn uninstall_curseforge_addon(addon_path: String, mod_id: u32, addon_name: String) -> Result<(), String> {
    let p = manifest_path(&addon_path);
    if p.exists() {
        let items: Vec<ManagedAddon> = serde_json::from_slice(&fs::read(&p).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
        if let Some(item) = items.iter().find(|item| item.mod_id == mod_id) {
            let folder = item.folders.first().ok_or("Für dieses Addon wurden keine Installationsordner gespeichert.")?.clone();
            return remove_addon(addon_path, folder);
        }
    }
    // Fallback for manually installed projects whose .toc title matches the CurseForge project name.
    let local = addon_entries(Path::new(&addon_path))?;
    let matching = local.into_iter().find(|addon| addon.name.eq_ignore_ascii_case(&addon_name)).ok_or("Addon wurde lokal nicht eindeutig gefunden. Nur über den Launcher verwaltete Installationen können sicher zugeordnet werden.")?;
    remove_addon(addon_path, matching.folder)
}

#[tauri::command]
fn list_managed_mod_ids(addon_path: String) -> Result<Vec<u32>, String> {
    let p = manifest_path(&addon_path);
    if !p.exists() { return Ok(Vec::new()); }
    let items: Vec<ManagedAddon> = serde_json::from_slice(&fs::read(p).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    Ok(items.into_iter().map(|item| item.mod_id).collect())
}
fn key_file(app: &AppHandle) -> Result<PathBuf, String> { let dir = app.path().app_config_dir().map_err(|e| e.to_string())?; fs::create_dir_all(&dir).map_err(|e| e.to_string())?; migrate_legacy_config(&dir)?; Ok(dir.join("curseforge-key.txt")) }
#[tauri::command]
async fn save_curseforge_key(app: AppHandle, key: String) -> Result<(), String> {
    let key = key.trim(); if key.len() < 20 || key.contains('\n') { return Err("Der API-Key sieht ungültig aus.".into()); }
    let response = cf_client(key)?.get(format!("{}/mods/search", cf_base(&key))).query(&[("gameId", WOW_GAME_ID.to_string()), ("classId", WOW_ADDON_CLASS_ID.to_string()), ("pageSize", "1".into())]).header("x-api-key", key).header("accept", "application/json").send().await.map_err(|e| e.to_string())?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    fs::write(key_file(&app)?, key).map_err(|e| e.to_string())
}
#[tauri::command]
fn delete_curseforge_key(app: AppHandle) -> Result<(), String> {
    let path = key_file(&app)?;
    let marker = path.with_file_name("curseforge-key-deleted");
    fs::write(marker, b"1").map_err(|e| e.to_string())?;
    match fs::remove_file(path) {
        Ok(()) => Ok(()),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(()),
        Err(e) => Err(e.to_string()),
    }
}
#[tauri::command]
fn curseforge_key_status(_app: AppHandle) -> bool { true }
fn api_key(app: &AppHandle) -> Result<String, String> { Ok(fs::read_to_string(key_file(app)?).ok().map(|s| s.trim().to_string()).filter(|s| s.len() >= 20).unwrap_or_else(|| CF_SHARED.to_string())) }
fn cf_client(_key: &str) -> Result<reqwest::Client, String> {
    static CLIENT: std::sync::OnceLock<Result<reqwest::Client,String>> = std::sync::OnceLock::new();
    CLIENT.get_or_init(|| reqwest::Client::builder().user_agent("LotusClient/1.6.156").timeout(std::time::Duration::from_secs(30)).build().map_err(|e|e.to_string())).clone()
}

// Shared request gate: bounded concurrency, transient retries and endpoint cooldown.
async fn cf_send(request: reqwest::RequestBuilder) -> Result<reqwest::Response, String> {
    use std::{sync::OnceLock, time::{Duration, Instant}, collections::HashMap};
    static GATE: OnceLock<tokio::sync::Semaphore> = OnceLock::new();
    static BLOCKED: OnceLock<std::sync::Mutex<HashMap<String, Instant>>> = OnceLock::new();
    let blocked = BLOCKED.get_or_init(|| std::sync::Mutex::new(HashMap::new()));
    let probe = request.try_clone().ok_or("API request cannot be cloned")?.build().map_err(|e|e.to_string())?;
    let mut hasher=std::collections::hash_map::DefaultHasher::new();
    probe.headers().get("x-api-key").map(|v|v.as_bytes()).hash(&mut hasher);
    let scope=format!("{:x}",hasher.finish());
    let global=format!("{scope}:*");
    let endpoint = format!("{scope}:{}",probe.url().path());
    let _permit = GATE.get_or_init(||tokio::sync::Semaphore::new(3)).acquire().await.map_err(|e|e.to_string())?;
    for attempt in 0..3 {
        { let mut b=blocked.lock().map_err(|e|e.to_string())?; b.retain(|_,until|*until>Instant::now()); if let Some(until)=b.get(&global).or_else(||b.get(&endpoint)){let seconds=until.saturating_duration_since(Instant::now()).as_secs().saturating_add(1);return Err(format!("CurseForge API-Wartezeit aktiv. Bitte in {seconds} Sekunden erneut versuchen."));} }
        let response=request.try_clone().ok_or("API request cannot be cloned")?.send().await;
        match response {
            Ok(r) => { let code=r.status().as_u16();
                if code==429 {
                    let seconds=r.headers().get("retry-after").and_then(|v|v.to_str().ok()).and_then(|v|v.parse::<u64>().ok()).unwrap_or(60).max(1);
                    blocked.lock().map_err(|e|e.to_string())?.insert(global.clone(),Instant::now()+Duration::from_secs(seconds.min(86400)));
                    return Ok(r);
                }
                if !matches!(code,500|502|503|504)||attempt==2{return Ok(r);}
            },
            Err(e) if attempt==2 => return Err(e.to_string()),
            Err(_) => {}
        }
        tokio::time::sleep(Duration::from_millis(350*(1<<attempt))).await;
    }
    Err("CurseForge request failed".into())
}

type FileCache = std::collections::HashMap<(String,u32,u32),(std::time::Instant,CfFile)>;
fn file_cache() -> &'static std::sync::Mutex<FileCache> {
    static CACHE: std::sync::OnceLock<std::sync::Mutex<FileCache>>=std::sync::OnceLock::new();
    CACHE.get_or_init(||std::sync::Mutex::new(FileCache::new()))
}
fn remember_files(key:&str, project:u32, files:&[CfFile]) {
    if let Ok(mut c)=file_cache().lock(){c.retain(|_,(t,_)|t.elapsed().as_secs()<600); if c.len().saturating_add(files.len())>1500{c.clear();} for f in files.iter().take(1500){c.insert((key.to_owned(),project,f.id),(std::time::Instant::now(),f.clone()));}}
}
fn remembered_file(key:&str,project:u32,id:u32)->Option<CfFile>{file_cache().lock().ok()?.get(&(key.to_owned(),project,id)).filter(|(t,_)|t.elapsed().as_secs()<600).map(|(_,f)|f.clone())}

fn is_forever(profile: Option<&str>) -> bool {
    profile.map(|p| p.eq_ignore_ascii_case("forever") || p.eq_ignore_ascii_case("wow forever")).unwrap_or(false)
}
async fn forever_versions(client: &reqwest::Client, key: &str) -> Result<Vec<String>, String> {
    let response = cf_send(client.get(format!("{}/games/{WOW_GAME_ID}/version-types", cf_base(&key))).header("x-api-key", key)).await.map_err(|e| e.to_string())?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let types = response.json::<CfResponse<Vec<CfGameVersionType>>>().await.map_err(|e| e.to_string())?.data;
    Ok(types.into_iter().filter(|t| t.name.to_ascii_lowercase().contains("forever") || t.slug.as_deref().unwrap_or("").to_ascii_lowercase().contains("forever")).map(|t| t.id.to_string()).collect())
}

// Match explicit game-version numbers, never another profile's newest file.
fn clean_wow_text(value: &str) -> String {
    let mut chars = value.chars().peekable(); let mut out = String::new();
    while let Some(c) = chars.next() {
        if c == '|' { if matches!(chars.peek(), Some('r' | 'R')) { chars.next(); continue; }
            if matches!(chars.peek(), Some('c' | 'C')) { let mut probe = chars.clone(); probe.next(); if (0..8).all(|_| probe.next().map(|x| x.is_ascii_hexdigit()).unwrap_or(false)) { chars = probe; continue; } }
        } out.push(c);
    } out
}

fn profile_file_matches(file: &CfFile, profile: &str) -> bool {
    file.gameVersions.as_ref().map(|versions| versions.iter().any(|v| {
        let v = v.trim().to_ascii_lowercase();
        let major = v.split('.').next().and_then(|n| n.parse::<u32>().ok());
        match profile.to_ascii_lowercase().as_str() {
            "retail" => major.map(|n| n >= 10).unwrap_or(false),
            "classic" | "classic (mop)" => major == Some(5),
            "classic era" => major == Some(1) && !v.starts_with("1.60."),
            "anniversary" | "tbc" => major == Some(2),
            "forever" | "wow forever" => v.contains("forever") || v.starts_with("1.60."),
            _ => false,
        }
    })).unwrap_or(false)
}

async fn cf_error(response: reqwest::Response) -> String {
    let status = response.status();
    let endpoint = response.url().path().to_owned();
    let body = response.text().await.unwrap_or_default();
    let detail = serde_json::from_str::<serde_json::Value>(&body).ok()
        .and_then(|v| v.get("error").and_then(|e| e.get("message")).and_then(|m| m.as_str()).map(str::to_owned))
        .or_else(|| if body.trim().is_empty() { None } else if body.trim_start().starts_with('<') { None } else { Some(body.chars().take(400).collect()) });
    match (status.as_u16(), detail) {
        (401, Some(message)) => format!("CurseForge lehnt den API-Key ab (HTTP 401): {message}. Prüfe, ob es ein offizieller Platform-API-Key ist und nicht ein Upload-Token."),
        (401, None) => "CurseForge lehnt den API-Key ab (HTTP 401). Prüfe, ob der Schlüssel aktiv und korrekt gespeichert ist.".into(),
        (403, Some(message)) => format!("CurseForge HTTP 403 bei {endpoint}: {message}. Ursache anhand der Serverantwort prüfen."),
        (403, None) => format!("CurseForge HTTP 403 bei {endpoint}: Zugriff blockiert; keine eindeutige JSON-Fehlerursache. API-Key, Berechtigung oder Netzwerkfilter prüfen. Bei /download-url kann auch die Drittanbieter-Distribution des Projekts eingeschränkt sein. Offizielle Dateiseite öffnen und ZIP manuell importieren."),
        (429, _) => "CurseForge begrenzt gerade die Anfragen (HTTP 429). Bitte kurz warten und erneut versuchen.".into(),
        (_, Some(message)) => format!("CurseForge API: HTTP {status}: {message}"),
        _ => format!("CurseForge API: HTTP {status}"),
    }
}

#[tauri::command]
async fn get_curseforge_categories(app: AppHandle) -> Result<Vec<CfCategory>, String> {
    let key = api_key(&app)?;
    let client = cf_client(&key)?;
    let response = cf_send(client.get(format!("{}/categories", cf_base(&key)))
        .header("x-api-key", &key).header("accept", "application/json")
        .query(&[("gameId", WOW_GAME_ID.to_string()), ("classId", WOW_ADDON_CLASS_ID.to_string())])
        ).await.map_err(|e| format!("CurseForge-Kategorien konnten nicht geladen werden: {e}"))?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let body: CfResponse<Vec<CfCategory>> = response.json().await.map_err(|e| format!("Ungültige CurseForge-Kategorien: {e}"))?;
    Ok(body.data)
}

#[tauri::command]
async fn get_curseforge_versions(app: AppHandle) -> Result<serde_json::Value, String> {
    let key = api_key(&app)?;
    let client = cf_client(&key)?;
    let mut result = serde_json::Map::new();
    for (name, endpoint) in [("flavors", "version-types"), ("versions", "versions")] {
        let response = cf_send(client.get(format!("{}/games/{WOW_GAME_ID}/{endpoint}", cf_base(&key))).header("x-api-key", &key)).await.map_err(|e| e.to_string())?;
        if !response.status().is_success() { return Err(cf_error(response).await); }
        let body: serde_json::Value = response.json().await.map_err(|e| e.to_string())?;
        result.insert(name.into(), body["data"].clone());
    }
    Ok(serde_json::Value::Object(result))
}

#[tauri::command]
async fn search_curseforge(app: AppHandle, query: String, profile_version: Option<String>, category_id: Option<u32>, category_ids: Option<Vec<u32>>, sort_field: Option<u32>, flavor_id: Option<u32>, game_version: Option<String>, index: Option<u32>, page_size: Option<u32>, slug: Option<String>) -> Result<SearchPage, String> {
    let key = api_key(&app)?;
    if key.trim().is_empty() { return Err("Der gespeicherte CurseForge API-Key ist leer. Bitte erneut speichern.".into()); }
    let client = cf_client(&key)?;
    let requested = page_size.unwrap_or(40).clamp(1, 100);
    let mut offset = index.unwrap_or(0);
    let mut remaining = requested;
    let mut mods = Vec::new();
    let mut has_more = true;
    let mut params = vec![("gameId", WOW_GAME_ID.to_string()), ("classId", WOW_ADDON_CLASS_ID.to_string()), ("index", index.unwrap_or(0).to_string()), ("pageSize", remaining.min(50).to_string()), ("sortField", sort_field.unwrap_or(if query.trim().is_empty() { 6 } else { 2 }).to_string()), ("sortOrder", "desc".to_string())];
    if let Some(ref slug) = slug { params.push(("slug", slug.clone())); }
    if !query.trim().is_empty() { params.push(("searchFilter", query.trim().to_string())); }
    if let Some(category) = category_id { params.push(("categoryId", category.to_string())); }
    if let Some(ids) = category_ids { if !ids.is_empty() { params.push(("categoryIds", format!("[{}]", ids.iter().map(|id| id.to_string()).collect::<Vec<_>>().join(",")))); } }
    if let Some(id) = flavor_id { params.push(("gameVersionTypeId", id.to_string())); }
    if let Some(ref version) = game_version { params.push(("gameVersion", version.clone())); } else if slug.is_none() && is_forever(profile_version.as_deref()) { params.push(("gameVersion", "1.60.1".to_string())); }
    while remaining > 0 && offset < 10000 {
    let batch = remaining.min(50).min(10000-offset);
    params[2].1 = offset.to_string();
    params[3].1 = batch.to_string();
    let response = cf_send(client.get(format!("{}/mods/search", cf_base(&key)))
        .header("x-api-key", &key).header("accept", "application/json")
        .query(&params)).await.map_err(|e| e)?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let body: CfResponse<Vec<CfMod>> = response.json().await.map_err(|e| format!("CurseForge hat eine unerwartete Antwort geliefert: {e}"))?;
    let count = body.data.len() as u32;
    mods.extend(body.data);
    offset += count;
    remaining = remaining.saturating_sub(count);
    if count < batch { has_more = false; break; }
    }
    let forever_types = if is_forever(profile_version.as_deref()) { forever_versions(&client, &key).await.unwrap_or_default() } else { Vec::new() };
    let mut results = Vec::new();
    for m in mods {
        remember_source(m.id,m.links.as_ref());
        let mut files = m.latestFiles.unwrap_or_default();
        if let Some(profile) = profile_version.as_deref() {
            files.retain(|f| profile_file_matches(f, profile) || (is_forever(Some(profile)) && m.latestFilesIndexes.as_ref().map(|indexes| indexes.iter().any(|i| i.fileId == f.id && i.gameVersionTypeId.map(|id| forever_types.contains(&id.to_string())).unwrap_or(false))).unwrap_or(false)));
        }
        files.sort_by(|a,b| b.fileDate.cmp(&a.fileDate).then(b.id.cmp(&a.id)));
        // Search uses supplied metadata only; avoid one extra request per result.
        if flavor_id.is_some() || game_version.is_some() {
            files.retain(|f| game_version.as_ref().map(|v| f.gameVersions.as_ref().map(|vs| vs.contains(v)).unwrap_or(false)).unwrap_or(true) && flavor_id.map(|id| m.latestFilesIndexes.as_ref().map(|ix| ix.iter().any(|i| i.fileId == f.id && i.gameVersionTypeId == Some(id))).unwrap_or(false)).unwrap_or(true));
        }
        if files.is_empty() && slug.is_none() { continue; }
        remember_files(&key,m.id,&files);
        results.push(CurseAddon {
        id: m.id, name: clean_wow_text(&m.name), summary: clean_wow_text(&m.summary.unwrap_or_default()),
        authors: m.authors.unwrap_or_default(),
        download_count: m.downloadCount.unwrap_or(0), logo: m.logo.and_then(|l| l.url.or(l.thumbnailUrl)),
        github_url: m.links.as_ref().and_then(|l| l.sourceUrl.as_deref()).and_then(github_project_url),
        website_url: m.links.and_then(|l| l.websiteUrl),
        latest_file_id: files.iter().find(|f| f.releaseType == Some(1)).map(|x| x.id), categories: m.categories.unwrap_or_default(), latest_files: files,
    }); }
    Ok(SearchPage { addons: results, next_index: offset, has_more: has_more && offset < 10000 })
}

#[tauri::command]
fn open_description_link(url: String) -> Result<(), String> {
    let parsed = reqwest::Url::parse(&url).map_err(|_| "Ungültiger Link".to_string())?;
    if !matches!(parsed.scheme(), "http" | "https") || parsed.host_str().is_none() { return Err("Nicht erlaubter Link".into()); }
    open::that(parsed.as_str()).map_err(|e| e.to_string())
}

#[tauri::command]
async fn get_curseforge_icon(app: AppHandle, mod_id: u32) -> Result<Vec<String>, String> {
    let key = api_key(&app)?;
    let client = cf_client(&key)?;
    let response = cf_send(client.get(format!("{}/mods/{mod_id}", cf_base(&key))).header("x-api-key", &key)).await.map_err(|e| e.to_string())?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let body: CfResponse<CfMod> = response.json().await.map_err(|e| e.to_string())?;
    Ok(body.data.logo.map(|l| [l.url, l.thumbnailUrl].into_iter().flatten().filter(|u| u.starts_with("https://")).collect()).unwrap_or_default())
}

#[tauri::command]
async fn get_curseforge_description(app: AppHandle, mod_id: u32) -> Result<String, String> {
    let key = api_key(&app)?;
    let client = cf_client(&key)?;
    let response = cf_send(client.get(format!("{}/mods/{mod_id}/description", cf_base(&key)))
        .header("x-api-key", &key).header("accept", "application/json")
        ).await.map_err(|e| format!("Addon-Beschreibung konnte nicht geladen werden: {e}"))?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let body: CfResponse<String> = response.json().await.map_err(|e| format!("Ungültige Addon-Beschreibung: {e}"))?;
    Ok(body.data)
}

// One transfer at a time; the UI serializes installation jobs.
static DOWNLOAD_CONTROL: std::sync::Mutex<Option<(u32,u8)>> = std::sync::Mutex::new(None);
struct DownloadGuard;
impl Drop for DownloadGuard { fn drop(&mut self) { *DOWNLOAD_CONTROL.lock().unwrap()=None; } }
#[tauri::command]
fn control_download(mod_id:u32, action:String)->Result<(),String>{
    let mut state=DOWNLOAD_CONTROL.lock().map_err(|e|e.to_string())?;
    let (_,phase)=state.as_mut().filter(|(id,_)|*id==mod_id).ok_or("Download nicht aktiv")?;
    if *phase>=2 {return Err("Download beendet oder Installation läuft".into());}
    *phase=match action.as_str(){"pause"=>1,"resume"=>0,"cancel"=>2,_=>return Err("Unbekannte Aktion".into())}; Ok(())
}
async fn download_checkpoint()->Result<(),String>{loop {let phase=DOWNLOAD_CONTROL.lock().unwrap().as_ref().map(|x|x.1).unwrap_or(0);match phase {2=>return Err("LOTUS_DOWNLOAD_CANCELLED".into()),1=>tokio::time::sleep(std::time::Duration::from_millis(100)).await,_=>return Ok(())}}}
async fn begin_install_commit()->Result<(),String>{loop {download_checkpoint().await?; {let mut state=DOWNLOAD_CONTROL.lock().unwrap();if let Some((_,phase))=state.as_mut(){if *phase==0 {*phase=3;return Ok(())}} else {return Ok(())}}}}
fn disk_error(e:&std::io::Error,path:&Path)->String { format!("{} | {}",e,path.display()) }
fn check_space(path:&Path, needed:u64)->Result<(),String>{
    #[cfg(windows)] {
        use std::os::windows::ffi::OsStrExt;
        #[link(name="kernel32")]
        extern "system" { fn GetDiskFreeSpaceExW(directory:*const u16, available:*mut u64,total:*mut u64,free:*mut u64)->i32; }
        let wide:Vec<u16>=path.as_os_str().encode_wide().chain(std::iter::once(0)).collect();
        let mut available=0u64;
        if unsafe { GetDiskFreeSpaceExW(wide.as_ptr(),&mut available,std::ptr::null_mut(),std::ptr::null_mut()) }==0 {return Err(disk_error(&std::io::Error::last_os_error(),path));}
        if available<needed {return Err(format!("LOTUS_DISK_FULL (os error 112) | {} | {} / {} B (required / available)",path.display(),needed,available));}
    }
    #[cfg(not(windows))] let _=(path,needed);
    Ok(())
}
fn is_disk_full(e:&str)->bool { e.contains("LOTUS_DISK_FULL") || e.contains("os error 112") || e.contains("os error 28") }
async fn fetch_bytes(app: &AppHandle, mod_id: u32, client: &reqwest::Client, url: &str, download_dir: &Path) -> Result<DownloadArchive, String> {
    // The download URL is a CDN URL; never forward the private API key to it.
    download_checkpoint().await?;
    let mut response = client.get(url).timeout(std::time::Duration::from_secs(600)).send().await.map_err(|e| format!("Download: {}", e.without_url()))?; if !response.status().is_success() { return Err(format!("Download fehlgeschlagen: HTTP {}", response.status())); }
    let total = response.content_length();
    check_space(download_dir,total.unwrap_or(1))?;
    let _ = app.emit("addon-download-progress", serde_json::json!({"mod_id":mod_id,"received":0,"total":total,"phase":"Download"}));
    if total.is_some_and(|n| n > MAX_ARCHIVE_BYTES) { return Err(ARCHIVE_LIMIT_ERROR.into()); }
    let mut file=tempfile::Builder::new().prefix(".lotus-download-").suffix(".zip").tempfile_in(download_dir).map_err(|e|e.to_string())?;
    let mut received=0u64;
    loop {
        download_checkpoint().await?;
        let Some(chunk)=response.chunk().await.map_err(|e|e.to_string())? else {break};
        download_checkpoint().await?;
        if received.saturating_add(chunk.len() as u64) > MAX_ARCHIVE_BYTES { return Err(ARCHIVE_LIMIT_ERROR.into()); }
        file.write_all(&chunk).map_err(|e|disk_error(&e,download_dir))?;
        received += chunk.len() as u64;
        let _ = app.emit("addon-download-progress", serde_json::json!({"mod_id":mod_id,"received":received,"total":total,"phase":"Download"}));
    }
    download_checkpoint().await?;
    file.flush().map_err(|e|disk_error(&e,download_dir))?;
    Ok(DownloadArchive { file, size: received })
}
fn extract_addon_zip(bytes: &Path, target: &Path) -> Result<Vec<String>, String> {
    fs::create_dir_all(target).map_err(|e| e.to_string())?;
    let mut archive = open_archive(bytes).map_err(|e| format!("Ungültiges ZIP-Archiv: {e}"))?;
    let mut required=0u64;
    for i in 0..archive.len(){required=required.saturating_add(archive.by_index(i).map_err(|e|e.to_string())?.size());}
    check_space(target,required)?;
    let mut installed = Vec::new();
    let mut expanded: u64 = 0;
    for i in 0..archive.len() {
        let mut file = archive.by_index(i).map_err(|e| e.to_string())?;
        expanded=expanded.saturating_add(file.size());
        if expanded> MAX_EXPANDED_BYTES {return Err("Entpacktes Archiv überschreitet 8 GiB.".into());}
        let Some(rel) = file.enclosed_name().map(|p| p.to_path_buf()) else { continue; };
        if rel.components().any(|c| matches!(c, std::path::Component::ParentDir | std::path::Component::RootDir | std::path::Component::Prefix(_))) { continue; }
        let out = target.join(&rel);
        if file.is_dir() { fs::create_dir_all(&out).map_err(|e| e.to_string())?; continue; }
        if let Some(parent) = out.parent() { fs::create_dir_all(parent).map_err(|e| e.to_string())?; }
        let declared=file.size();
        let mut output=fs::File::create(&out).map_err(|e|e.to_string())?;
        let written=std::io::copy(&mut file.by_ref().take(declared.saturating_add(1)), &mut output).map_err(|e|disk_error(&e,&out))?;
        if written != declared { return Err("ZIP-Eintrag hat eine ungültige Größe.".into()); }
        if rel.components().count()==2 && rel.extension().and_then(|x|x.to_str()).map(|x|x.eq_ignore_ascii_case("toc")).unwrap_or(false) {
            if let Some(parent) = rel.parent().and_then(|p|p.components().next()) { installed.push(parent.as_os_str().to_string_lossy().to_string()); }
        }
    }
    installed.sort(); installed.dedup(); if installed.is_empty() { return Err("Im Archiv wurde keine .toc-Datei gefunden. Es scheint kein WoW-Addon-ZIP zu sein.".into()); } Ok(installed)
}
fn manifest_path(addon_path: &str) -> PathBuf { { let root = PathBuf::from(addon_path); let new = root.join(".lotus-launcher-manifest.json"); let old = root.join(".azeroth-manager-manifest.json"); if !new.exists() && old.exists() { if fs::rename(&old, &new).is_err() { return old; } } new } }
fn save_managed_addon(addon_path: &str, item: ManagedAddon) -> Result<(), String> {
    let p = manifest_path(addon_path); let mut items: Vec<ManagedAddon> = if p.exists() { serde_json::from_slice(&fs::read(&p).map_err(|e|e.to_string())?).unwrap_or_default() } else { Vec::new() };
    items.retain(|x|x.mod_id != item.mod_id); items.push(item); { let mut temp=tempfile::NamedTempFile::new_in(p.parent().ok_or("Invalid manifest path")?).map_err(|e|disk_error(&e,&p))?; temp.write_all(&serde_json::to_vec_pretty(&items).map_err(|e|e.to_string())?).map_err(|e|disk_error(&e,&p))?; temp.as_file().sync_all().map_err(|e|disk_error(&e,&p))?; temp.persist(&p).map_err(|e|disk_error(&e.error,&p))?; Ok(()) }
}
// Use official project metadata as a fallback when file listing is unavailable.
async fn project_files(client: &reqwest::Client, key: &str, mod_id: u32, version: Option<&str>) -> Result<Vec<CfFile>, String> {
    let profile = version.ok_or("Kein Spielprofil ausgewählt.")?;
    let response = cf_send(client.get(format!("{}/mods/{mod_id}", cf_base(&key))).header("x-api-key", key)).await.map_err(|e| e.to_string())?;
    if !response.status().is_success() { return Err(cf_error(response).await); }
    let project = response.json::<CfResponse<CfMod>>().await.map_err(|e| e.to_string())?.data;
    let mut files = project.latestFiles.unwrap_or_default();
    files.retain(|f| profile_file_matches(f, profile));
    files.sort_by(|a,b| b.fileDate.cmp(&a.fileDate).then(b.id.cmp(&a.id)));
    Ok(files)
}
async fn compatible_files(client: &reqwest::Client, key: &str, mod_id: u32, version: Option<&str>) -> Result<Vec<CfFile>, String> {
    match list_compatible_files(client,key,mod_id,version).await {
        Ok(files) if !files.is_empty() => Ok(files),
        original => match project_files(client,key,mod_id,version).await {
            Ok(files) if !files.is_empty() => Ok(files),
            _ => original,
        },
    }
}
async fn list_compatible_files(client: &reqwest::Client, key: &str, mod_id: u32, version: Option<&str>) -> Result<Vec<CfFile>, String> {
    let mut files = Vec::new();
    if is_forever(version) {
        for id in forever_versions(client, key).await.unwrap_or_default() {
            for page in 0..4 {
                let params = [("gameVersionTypeId", id.clone()), ("pageSize", "50".to_string()), ("index", (page * 50).to_string())];
                let response = cf_send(client.get(format!("{}/mods/{mod_id}/files", cf_base(&key))).header("x-api-key", key).query(&params)).await.map_err(|e| e.to_string())?;
                if !response.status().is_success() { return Err(cf_error(response).await); }
                let batch = response.json::<CfResponse<Vec<CfFile>>>().await.map_err(|e| e.to_string())?.data;
                let count = batch.len(); files.extend(batch);
                if count < 50 { break; }
            }
        }
        if !files.is_empty() { files.sort_by(|a,b| b.fileDate.cmp(&a.fileDate).then(b.id.cmp(&a.id))); files.dedup_by_key(|f| f.id); return Ok(files); }
    }
    // Scan recent pages; do not rely on provider channel names.
    for page in 0..4 {
        let params = [("pageSize", "50".to_string()), ("index", (page * 50).to_string())];
        let response = cf_send(client.get(format!("{}/mods/{mod_id}/files", cf_base(&key))).header("x-api-key", key).query(&params)).await.map_err(|e|e.to_string())?;
        if !response.status().is_success() { return Err(cf_error(response).await); }
        let mut batch = response.json::<CfResponse<Vec<CfFile>>>().await.map_err(|e|e.to_string())?.data;
        let count = batch.len();
        if let Some(profile) = version { batch.retain(|f| profile_file_matches(f, profile)); } else { batch.clear(); }
        files.extend(batch);
        if count < 50 { break; }
    }
    files.sort_by(|a,b| b.fileDate.cmp(&a.fileDate).then(b.id.cmp(&a.id)));
    Ok(files)
}
#[tauri::command]
async fn list_curseforge_files(app: AppHandle, mod_id: u32, profile_version: Option<String>) -> Result<Vec<CfFile>, String> {
    let key=api_key(&app)?; let client=cf_client(&key)?;
    // The detail view needs both compatible and incompatible files.
    let mut files = Vec::new();
    for page in 0..4 {
        let params = [("pageSize", "50".to_string()), ("index", (page * 50).to_string())];
        let response = cf_send(client.get(format!("{}/mods/{mod_id}/files", cf_base(&key))).header("x-api-key", &key).query(&params)).await.map_err(|e| e.to_string())?;
        if !response.status().is_success() { return Err(cf_error(response).await); }
        let batch = response.json::<CfResponse<Vec<CfFile>>>().await.map_err(|e| e.to_string())?.data;
        let count = batch.len(); files.extend(batch);
        if count < 50 { break; }
    }
    files.sort_by(|a,b| b.fileDate.cmp(&a.fileDate).then(b.id.cmp(&a.id)));
    let mut seen = std::collections::HashSet::new(); files.retain(|f| seen.insert(f.id));
    let _ = profile_version;
    Ok(files)
}
#[cfg(windows)]
fn launch_via_battlenet(root: &Path) -> Result<(), String> {
    let folder = root.file_name().and_then(|v| v.to_str()).unwrap_or("").to_ascii_lowercase();
    let product = match folder.as_str() {
        "_retail_" => "wow",
        "_classic_" => "wow_classic",
        "_classic_era_" => "wow_classic_era",
        "_anniversary_" => "wow_anniversary",
        _ => return Err("Für dieses Profil ist kein bestätigter Battle.net-Produktcode vorhanden. Bitte das Spiel in Battle.net starten oder den Battle.net-Modus deaktivieren.".into()),
    };
    let script = r#"
$ErrorActionPreference = 'Stop'
$registered = @((Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\Battle.net' -ErrorAction SilentlyContinue).InstallLocation, (Get-ItemProperty 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\Battle.net' -ErrorAction SilentlyContinue).InstallLocation) | Where-Object { $_ } | ForEach-Object { Join-Path $_ 'Battle.net.exe'; Join-Path $_ 'Battle.net Launcher.exe' }
$candidates = @(${env:ProgramFiles(x86)}, $env:ProgramFiles) | Where-Object { $_ } | ForEach-Object { Join-Path $_ 'Battle.net\Battle.net.exe'; Join-Path $_ 'Battle.net\Battle.net Launcher.exe' }
$launcher = @($registered) + @($candidates) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $launcher) { throw 'Battle.net nicht gefunden.' }
if (-not (Get-Process -Name 'Battle.net' -ErrorAction SilentlyContinue)) {
    Start-Process -FilePath $launcher -WindowStyle Minimized
    for ($i=0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 1
        if (Get-Process -Name 'Battle.net' -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero }) { break }
    }
}
Start-Process -FilePath $launcher -ArgumentList ('--exec="launch ' + $env:LOTUS_BNET_PRODUCT + '"')
"#;
    let output = Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", script])
        .env("LOTUS_BNET_PRODUCT", product)
        .creation_flags(0x08000000).output().map_err(|e| e.to_string())?;
    if !output.status.success() { return Err(format!("Battle.net-Start fehlgeschlagen: {}", String::from_utf8_lossy(&output.stderr))); }
    Ok(())
}
#[tauri::command]
async fn launch_game(path: String, background_battlenet: Option<bool>, profile_version: Option<String>) -> Result<(), String> {
    let root=PathBuf::from(path);
    let exe = ["Wow.exe", "WowClassic.exe", "WowClassicT.exe", "WowT.exe", "WowB.exe"].iter().map(|name|root.join(name)).find(|p|p.is_file()).ok_or("Keine WoW-Programmdatei im ausgewählten Profil gefunden.")?;
    tauri::async_runtime::spawn_blocking(move || {
        if background_battlenet.unwrap_or(false) && !is_forever(profile_version.as_deref()) && !root.to_string_lossy().to_ascii_lowercase().contains("forever") {
            #[cfg(windows)]
            return launch_via_battlenet(&root);
            #[cfg(not(windows))]
            return Err("Battle.net-Start wird nur unter Windows unterstützt.".into());
        }
        Command::new(&exe).current_dir(&root).spawn().map_err(|e|format!("WoW konnte nicht gestartet werden: {e}"))?;
        Ok(())
    }).await.map_err(|e|e.to_string())?
}
#[tauri::command]
fn installed_files(addon_path: String) -> Result<Vec<ManagedAddon>, String> {
    let p=manifest_path(&addon_path); if !p.exists(){return Ok(vec![])}
    serde_json::from_slice(&fs::read(p).map_err(|e|e.to_string())?).map_err(|e|e.to_string())
}
#[derive(Serialize)]
struct UpdateScan { updates: Vec<AddonUpdate>, metadata: std::collections::HashMap<String, CurseAddon>, unchecked: usize }
fn normalize_version(v: &str) -> String { v.trim().trim_start_matches('v').trim_start_matches('V').to_ascii_lowercase() }
fn file_version_matches(f: &CfFile, version: &str) -> bool {
    let v = normalize_version(version);
    if v.is_empty() || v == "unbekannt" { return false; }
    [f.displayName.as_deref(), f.fileName.as_deref()].into_iter().flatten().any(|n| {
        let n = n.trim_end_matches(".zip");
        normalize_version(n) == v || n.split(|c: char| c.is_whitespace() || c == '-' || c == '_' || c == '(' || c == ')').any(|part| normalize_version(part) == v)
    })
}
fn normalize_name(v: &str) -> String { v.trim_end_matches(".disabled").chars().filter(|c|c.is_ascii_alphanumeric()).map(|c|c.to_ascii_lowercase()).collect() }
#[tauri::command]
async fn scan_addon_updates(app: AppHandle, addon_path: String, profile_version: Option<String>) -> Result<UpdateScan,String> {
    let key=api_key(&app)?; let client=cf_client(&key)?;
    let locals=addon_entries(Path::new(&addon_path))?; let managed=installed_files(addon_path.clone())?;
    let mut result=UpdateScan{updates:vec![],metadata:std::collections::HashMap::new(),unchecked:0};
    let mut seen=std::collections::HashSet::new();
    let mut projects: std::collections::HashMap<u32, CurseAddon> = std::collections::HashMap::new();
    for a in locals {
        let m=managed.iter().find(|m|m.folders.iter().any(|f|normalize_name(f)==normalize_name(&a.folder)));
        let id=m.map(|m|m.mod_id).or(a.curseforge_id);
        if let Some(cached)=id.and_then(|id|projects.get(&id)) { result.metadata.insert(a.folder.clone(),cached.clone()); if id.is_some_and(|id|seen.contains(&id)){continue;} }
        let candidates=if let Some(cached)=id.and_then(|id|projects.get(&id)) { vec![cached.clone()] } else if let Some(id)=id {
            let response=match cf_send(client.get(format!("{}/mods/{id}", cf_base(&key))).header("x-api-key",&key)).await { Ok(r)=>r, Err(_)=>{result.unchecked+=1;continue;} };
            if !response.status().is_success(){result.unchecked+=1;continue;}
            let m=match response.json::<CfResponse<CfMod>>().await {Ok(r)=>r.data,Err(_)=>{result.unchecked+=1;continue;}};
            remember_source(m.id,m.links.as_ref());
            vec![CurseAddon{id:m.id,name:m.name,summary:m.summary.unwrap_or_default(),authors:m.authors.unwrap_or_default(),download_count:m.downloadCount.unwrap_or(0),logo:m.logo.and_then(|l|l.url.or(l.thumbnailUrl)),github_url:m.links.as_ref().and_then(|l|l.sourceUrl.as_deref()).and_then(github_project_url),website_url:m.links.and_then(|l|l.websiteUrl),latest_file_id:None,categories:m.categories.unwrap_or_default(),latest_files:m.latestFiles.unwrap_or_default()}]
        } else { match search_curseforge(app.clone(),a.folder.trim_end_matches(".disabled").to_string(),profile_version.clone(),None,None,Some(2),None,None,None,None,None).await {Ok(v)=>v.addons,Err(_)=>{result.unchecked+=1;continue;}} };
        let matches:Vec<_>=candidates.into_iter().filter(|b|id==Some(b.id)||normalize_name(&b.name)==normalize_name(&a.folder)||normalize_name(&b.name)==normalize_name(&a.name)).collect();
        if matches.len()!=1 {result.unchecked+=1;continue;}
        let b=matches.into_iter().next().unwrap(); let mod_id=b.id; let name=b.name.clone(); remember_files(&key,mod_id,&b.latest_files); projects.insert(mod_id,b.clone());result.metadata.insert(a.folder.clone(),b);
        if seen.contains(&mod_id){continue;}
        let files=match compatible_files(&client,&key,mod_id,profile_version.as_deref()).await {Ok(f)=>f,Err(_)=>{result.unchecked+=1;continue;}};
        remember_files(&key,mod_id,&files);
        let Some(latest)=files.iter().find(|f| f.releaseType == Some(1)) else {result.unchecked+=1;continue;};
        let current=m.map(|m|m.file_id).or_else(|| {let v=normalize_version(&a.version);if v.is_empty()||v=="unbekannt"{return None;} let found:Vec<_>=files.iter().filter(|f|file_version_matches(f,&v)).collect();if found.len()==1{Some(found[0].id)}else{None}});
        if let Some(current)=current {seen.insert(mod_id);if current<latest.id {result.updates.push(AddonUpdate{mod_id,current_file_id:current,latest_file_id:latest.id,name, latest_version: latest.displayName.clone().or(latest.fileName.clone()).unwrap_or_else(||latest.id.to_string())});}} else {result.unchecked+=1;}
    }
    Ok(result)
}
// Provider fallback: use author-linked releases, not guessed CDN URLs.
// A multi-flavor archive may contain optional modules for other clients.
// Require at least one top-level TOC explicitly supporting the selected client.
fn archive_profile_matches(bytes: &Path, profile: &str) -> bool {
    let Ok(mut zip) = open_archive(bytes) else { return false; };
    for i in 0..zip.len() {
        let Ok(mut entry) = zip.by_index(i) else { continue; };
        let Some(path) = entry.enclosed_name() else { continue; };
        if path.components().count()!=2 || !path.extension().and_then(|v|v.to_str()).is_some_and(|v|v.eq_ignore_ascii_case("toc")) || entry.size()>256*1024 { continue; }
        let mut data=Vec::new(); if entry.read_to_end(&mut data).is_err(){continue;}
        let toc=String::from_utf8_lossy(&data);
        for line in toc.lines() {
            let Some((k,v))=line.trim_start_matches('\u{feff}').trim().strip_prefix("##").and_then(|l|l.split_once(':')) else {continue;};
            let key=k.trim().to_ascii_lowercase();
            if key!="interface" && !key.starts_with("interface-"){continue;}
            if v.split(',').filter_map(|n|n.trim().parse::<u32>().ok()).any(|n|match profile.to_ascii_lowercase().as_str(){
                "retail"=>n>=100000,"classic"|"classic (mop)"=>n/10000==5,"classic era"=>n/10000==1 && n/100!=160,"anniversary"|"tbc"=>n/10000==2,"forever"|"wow forever"=>n/100==160,_=>false
            }) {return true;}
        }
    }
    false
}
fn archive_matches(bytes: &Path, mod_id: u32, profile: &str, version: &str) -> bool {
    let Ok(mut zip) = open_archive(bytes) else { return false; };
    for i in 0..zip.len() {
        let Ok(mut entry) = zip.by_index(i) else { continue; };
        let Some(path) = entry.enclosed_name() else { continue; };
        if path.components().count()!=2 || path.extension().and_then(|v|v.to_str())!=Some("toc") || entry.size()>256*1024 { continue; }
        let mut toc=String::new(); if entry.read_to_string(&mut toc).is_err(){continue;}
        let mut identity=false; let mut compatible=false; let mut same_version=false;
        for line in toc.lines() {
            let Some((k,v))=line.trim().strip_prefix("##").and_then(|l|l.split_once(':')) else {continue;};
            let v=v.trim();
            match k.trim().to_ascii_lowercase().as_str() {
                "x-curse-project-id" | "x-curseforge-project-id" => identity=v.parse::<u32>().ok()==Some(mod_id),
                "version" => same_version=version_token(v,version),
                "interface" | "interface-retail" | "interface-classic" | "interface-bcc" | "interface-mists" => compatible |= v.split(',').any(|n| {let Ok(n)=n.trim().parse::<u32>() else{return false;}; match profile.to_ascii_lowercase().as_str(){"retail"=>n>=100000,"classic"|"classic (mop)"=>n/10000==5,"classic era"=>n/10000==1 && n/100!=160,"anniversary"|"tbc"=>n/10000==2,"forever"|"wow forever"=>n/100==160,_=>false}}),
                _=>{}
            }
        }
        if identity && compatible && same_version {return true;}
    }
    false
}
// Keep official source links from search results, even if a later API call fails.
fn source_cache() -> &'static std::sync::Mutex<std::collections::HashMap<u32,String>> {
    static SOURCES: std::sync::OnceLock<std::sync::Mutex<std::collections::HashMap<u32,String>>> = std::sync::OnceLock::new();
    SOURCES.get_or_init(|| std::sync::Mutex::new(std::collections::HashMap::new()))
}
fn remember_source(id:u32, links:Option<&CfLinks>) {
    if let Some(source)=links.and_then(|l|l.sourceUrl.as_ref()).filter(|s|!s.trim().is_empty()) {
        if let Ok(mut cache)=source_cache().lock(){cache.insert(id,source.clone());}
    }
}
fn github_repo(source:&str)->Result<(String,String),String>{
    let source=source.trim();
    let source=source.strip_prefix("git+").unwrap_or(source);
    let normalized=if let Some(path)=source.strip_prefix("git@github.com:"){format!("https://github.com/{path}")}else if let Some(path)=source.strip_prefix("git://github.com/"){format!("https://github.com/{path}")}else if source.starts_with("//"){format!("https:{source}")}else if source.to_ascii_lowercase().starts_with("github.com/"){format!("https://{source}")}else{source.to_owned()};
    let url=reqwest::Url::parse(&normalized).map_err(|_|"Ungültige offizielle GitHub-Quell-URL.")?;
    if !matches!(url.scheme(),"http"|"https") || !matches!(url.host_str(),Some("github.com"|"www.github.com")) || !url.username().is_empty() || url.password().is_some(){return Err("Kein offizielles GitHub-Repository verlinkt.".into());}
    let mut parts=url.path_segments().ok_or("Ungültiger Repository-Pfad.")?;
    let owner=parts.next().unwrap_or("");let repo=parts.next().unwrap_or("").trim_end_matches(".git");
    if [owner,repo].iter().any(|v|v.is_empty()||*v=="."||*v==".."||!v.chars().all(|c|c.is_ascii_alphanumeric()||matches!(c,'-'|'_'|'.'))){return Err("Ungültiges Repository.".into());}
    Ok((owner.into(),repo.into()))
}
fn github_project_url(source: &str) -> Option<String> {
    github_repo(source).ok().map(|(owner, repo)| format!("https://github.com/{owner}/{repo}"))
}
fn version_token(value:&str, tag:&str)->bool {
    let v=normalize_version(value);let t=normalize_version(tag);
    if t.is_empty() || !t.chars().any(|c|c.is_ascii_digit()){return false;}
    v.match_indices(&t).any(|(i,_)| {
        let before=v[..i].chars().next_back();let after=v[i+t.len()..].chars().next();
        !before.is_some_and(|c|c.is_ascii_digit()||c=='.') && !after.is_some_and(|c|c.is_ascii_alphanumeric()||c=='.')
    })
}
async fn github_fallback(app: &AppHandle, client: &reqwest::Client, key: &str, mod_id: u32, file: &CfFile, profile: &str, download_dir: &Path) -> Result<DownloadArchive, String> {
    let hash = file.hashes.as_ref().and_then(|h|h.iter().find(|h|h.algo==1));
    let cached=source_cache().lock().ok().and_then(|c|c.get(&mod_id).cloned());
    let source=if let Some(source)=cached {source} else {
        let response=cf_send(client.get(format!("{}/mods/{mod_id}", cf_base(&key))).header("x-api-key",key)).await?;
        if !response.status().is_success(){return Err(cf_error(response).await);}
        let project=response.json::<CfResponse<CfMod>>().await.map_err(|e|e.to_string())?.data;
        remember_source(mod_id,project.links.as_ref());
        project.links.and_then(|l|l.sourceUrl).unwrap_or_default()
    };
    let mut candidates=vec![source];
    candidates.extend(official_description_sources(client,key,mod_id).await);
    let mut selected=None;
    for (owner,repo) in candidates.iter().filter_map(|s|github_repo(s).ok()).take(6) {
        let response=client.get(format!("https://api.github.com/repos/{owner}/{repo}/releases?per_page=30")).header("accept","application/vnd.github+json").send().await;
        if let Ok(response)=response { if response.status().is_success() { selected=Some((owner,repo,response));break; } }
    }
    let (owner,repo,response)=selected.ok_or("GitHub: Keine erreichbare offizielle Release-Quelle gefunden")?;
    // GitHub follows repository renames; use the canonical API response path.
    let canonical=response.url().path().split('/').filter(|p|!p.is_empty()).map(str::to_owned).collect::<Vec<_>>();
    let (_owner,_repo)=if canonical.len()>=4 && canonical[0]=="repos" {(canonical[1].clone(),canonical[2].clone())}else{(owner,repo)};
    let releases=response.json::<Vec<serde_json::Value>>().await.map_err(|e|e.to_string())?;
    let mut attempts=0;
    let mut rejected=Vec::new();
    let mut stable_count=0; let mut zip_count=0; let mut invalid_links=0;
    // Exact candidates first, then inspect other official stable ZIPs.
    for strict in [true,false] {
    for release in &releases {
        if release["draft"].as_bool()==Some(true) || release["prerelease"].as_bool()==Some(true) { continue; }
        if strict {stable_count+=1;}
        let tag=release["tag_name"].as_str().unwrap_or("");
        if let Some(assets)=release["assets"].as_array() { for asset in assets {
            let name=asset["name"].as_str().unwrap_or("");
            if !name.to_ascii_lowercase().ends_with(".zip") {continue;}
            if strict {zip_count+=1;}
            let exact=file.fileName.as_deref().is_some_and(|n|n.eq_ignore_ascii_case(name));
            let version_match=!tag.is_empty() && [file.displayName.as_deref(),file.fileName.as_deref().map(|v|v.trim_end_matches(".zip"))].into_iter().flatten().any(|v|version_token(v,tag));
            if strict != (exact || version_match) {continue;}
            if let Some(link)=asset["browser_download_url"].as_str() {
                // Asset URL is supplied by the official release API. Renamed repositories
                // can return a different owner/name than the original API request.
                let valid=reqwest::Url::parse(link).ok().is_some_and(|u| {
                    let parts=u.path().split('/').filter(|p|!p.is_empty()).collect::<Vec<_>>();
                    u.scheme()=="https" && u.host_str()==Some("github.com") && u.username().is_empty() && u.password().is_none() && parts.len()>=6 && parts[2]=="releases" && parts[3]=="download"
                });
                if !valid { invalid_links+=1; continue; }
                if attempts>=12 {return Err(format!("GitHub: Versuchslimit erreicht; {}",rejected.join("; ")));} attempts+=1;
                let bytes=match fetch_bytes(app,mod_id,client,link,download_dir).await {Ok(b)=>b,Err(e)=>{rejected.push(format!("{name}: {e}"));continue;}};
                if !archive_profile_matches(bytes.path(),profile) {rejected.push(format!("{name}: Spielprofil nicht im ZIP bestätigt"));continue;}
                if hash.map(|h|bytes.sha1().is_ok_and(|v|v.eq_ignore_ascii_case(&h.value))).unwrap_or(false) {return Ok(bytes);}
                if [file.displayName.as_deref(),file.fileName.as_deref().map(|n|n.trim_end_matches(".zip"))].into_iter().flatten().any(|v|archive_matches(bytes.path(),mod_id,profile,v)) || (version_match && archive_matches(bytes.path(),mod_id,profile,tag)) {return Ok(bytes);}
                rejected.push(format!("{name}: Projekt-ID, Interface oder Zielversion nicht bestätigt"));
            }
        }}
    }
    }
    Err(format!("Keine eindeutig kompatible, offiziell veröffentlichte ZIP gefunden ({} Releases insgesamt, {} stabile Releases, {} ZIP-Assets, {} ungültige Links, {} geprüft): {}",releases.len(),stable_count,zip_count,invalid_links,attempts,rejected.join("; ")))
}
// Use only links explicitly published in the project's existing CurseForge description.
async fn official_description_sources(client:&reqwest::Client,key:&str,mod_id:u32)->Vec<String>{
    let Ok(response)=cf_send(client.get(format!("{}/mods/{mod_id}/description",cf_base(key))).header("x-api-key",key)).await else{return Vec::new()};
    if !response.status().is_success(){return Vec::new();}
    let Ok(body)=response.json::<CfResponse<String>>().await else{return Vec::new()};
    let doc=scraper::Html::parse_fragment(&body.data);
    let selector=scraper::Selector::parse("a[href]").unwrap();
    let mut links=Vec::new();
    for a in doc.select(&selector){
        let Some(href)=a.value().attr("href") else{continue};
        let Ok(url)=reqwest::Url::parse(href) else{continue};
        if url.scheme()!="https" || !url.username().is_empty() || url.password().is_some(){continue;}
        let path=url.path();
        let valid=match url.host_str(){
            Some("github.com"|"www.github.com")=>github_repo(href).is_ok(),
            Some("addons.wago.io")=>path.starts_with("/addons/") && path.trim_end_matches('/')!="/addons",
            Some("www.wowinterface.com"|"wowinterface.com")=>path.starts_with("/downloads/info"),
            _=>false
        };
        if valid && !links.iter().any(|v: &String|v.as_str()==href){links.push(href.to_owned());}
        if links.len()>=24{break;}
    }
    links
}
// Only associate provider IDs from a TOC that explicitly identifies the same project.
fn discover_provider_ids(addon_path:&str, mod_id:u32)->(Option<String>,Option<u32>){
    let mut wago=None; let mut wowi=None;
    if let Ok(dirs)=fs::read_dir(addon_path){for dir in dirs.flatten(){
        if !dir.file_type().map(|t|t.is_dir()).unwrap_or(false){continue;}
        if let Ok(files)=fs::read_dir(dir.path()){for f in files.flatten(){
            if !f.path().extension().and_then(|v|v.to_str()).is_some_and(|v|v.eq_ignore_ascii_case("toc")) || f.metadata().map(|m|m.len()>262144).unwrap_or(true){continue;}
            let Ok(toc)=fs::read_to_string(f.path()) else {continue;};
            let mut cf=None; let mut w=None; let mut i=None;
            for line in toc.lines(){if let Some((k,v))=line.trim().strip_prefix("##").and_then(|l|l.split_once(':')){
                let v=v.trim();match k.trim().to_ascii_lowercase().as_str(){
                    "x-curse-project-id"|"x-curseforge-project-id"=>cf=v.parse::<u32>().ok(),
                    "x-wago-id" if !v.is_empty() && v.len()<=64 && v.chars().all(|c|c.is_ascii_alphanumeric()||c=='-'||c=='_')=>w=Some(v.to_owned()),
                    "x-wowi-id"|"x-wowinterface-id"=>i=v.parse::<u32>().ok(),_=>{}
                }
            }}
            if cf==Some(mod_id){if w.is_some(){wago=w;}if i.is_some(){wowi=i;}}
        }}
    }}
    if mod_id==6124 && wago.is_none(){wago=Some("rN4k3xGD".into());}
    if mod_id==61284 && wago.is_none(){wago=Some("qv63A7Gb".into());}
    if mod_id==1361299 && wago.is_none(){wago=Some("kGryvrKy".into());}
    (wago,wowi)
}
fn local_project_pages(addon_path:String,mod_id:u32)->Vec<String>{
    let (wago,wowi)=discover_provider_ids(&addon_path,mod_id);let mut pages=Vec::new();
    if mod_id==6124{pages.push("https://addons.wago.io/addons/auctionator/versions?stability=stable".into());}
    else if mod_id==61284{pages.push("https://addons.wago.io/addons/details-damage-meter-standalone/versions?stability=stable".into());}
    else if mod_id==1361299{pages.push("https://addons.wago.io/addons/platynator/versions?stability=stable".into());}
    else if wago.is_some(){pages.push("https://addons.wago.io/".into());}
    if let Some(id)=wowi{pages.push(format!("https://www.wowinterface.com/downloads/info{id}.html"));}
    pages
}
#[tauri::command]
async fn alternative_project_pages(app:AppHandle,addon_path:String,mod_id:u32)->Vec<String>{
    let mut pages=local_project_pages(addon_path,mod_id);
    if let Ok(key)=api_key(&app){if let Ok(client)=cf_client(&key){
        let mut discovered=official_description_sources(&client,&key,mod_id).await;
        discovered.retain(|url|github_repo(url).is_err());
        for url in discovered{if !pages.contains(&url){pages.push(url);}}
    }}
    pages.retain(|url|url!="https://addons.wago.io/");
    pages
}
// Explicit provider mappings are local, never inferred from similar addon names.
#[derive(Deserialize)]
struct AlternateSource { mod_id:u32, file_id:Option<u32>, provider:String, url:Option<String>, wowinterface_id:Option<u32> }
async fn alternate_fallback(app:&AppHandle, client:&reqwest::Client, mod_id:u32, file:&CfFile, profile:&str, addon_path:&str, download_dir:&Path)->Result<(DownloadArchive, &'static str),String>{
    let path=app.path().app_config_dir().map_err(|e|e.to_string())?.join("alternate-sources.json");
    let mut mappings:Vec<AlternateSource>=if path.exists(){serde_json::from_slice(&fs::read(path).map_err(|e|e.to_string())?).map_err(|e|format!("Quellen-Konfiguration: {e}"))?}else{Vec::new()};
    let discovered = discover_provider_ids(addon_path, mod_id);
    if let Some(id)=discovered.1 { mappings.push(AlternateSource{mod_id,file_id:None,provider:"WoWInterface".into(),url:None,wowinterface_id:Some(id)}); }
    let mut errors=Vec::new();
    for mapping in mappings.into_iter().filter(|m|m.mod_id==mod_id && m.file_id.map_or(true,|id|id==file.id)).take(6){
        let source=match mapping.provider.as_str(){"Wago"=>"Wago","WoWInterface"=>"WoWInterface","WowUp"=>"WowUp",_=>continue};
        let result:Result<DownloadArchive,String>=async {
            let url=if source=="WoWInterface" && mapping.url.is_none(){
                let id=mapping.wowinterface_id.ok_or("WoWInterface-ID fehlt")?;
                let response=client.get(format!("https://api.mmoui.com/v3/game/WOW/filedetails/{id}.json")).send().await.map_err(|e|e.to_string())?.error_for_status().map_err(|e|e.to_string())?;
                let data=response.json::<Vec<serde_json::Value>>().await.map_err(|e|e.to_string())?;
                let item=data.iter().find(|v|v["UID"].as_str().and_then(|s|s.parse::<u32>().ok()).or_else(||v["UID"].as_u64().and_then(|n|u32::try_from(n).ok()))==Some(id)).ok_or("WoWInterface-Projekt nicht gefunden")?;
                item["UIDownload"].as_str().ok_or("Kein offizieller Download")?.to_owned()
            }else{mapping.url.ok_or("Offizieller Release-Link fehlt")?};
            let parsed=reqwest::Url::parse(&url).map_err(|_|"Ungültige Quellen-URL")?;
            let host=parsed.host_str().unwrap_or("");
            let allowed=match source{"Wago"=>host=="wago.io"||host.ends_with(".wago.io"),"WoWInterface"=>host=="wowinterface.com"||host.ends_with(".wowinterface.com")||host.ends_with(".mmoui.com"),"WowUp"=>matches!(host,"github.com"|"gitlab.com"|"wowup.io")||host.ends_with(".wowup.io"),_=>false};
            if parsed.scheme()!="https"||!allowed||!parsed.username().is_empty()||parsed.password().is_some(){return Err("Nicht erlaubte Quellen-URL".into());}
            let bytes=fetch_bytes(app,mod_id,client,&url,download_dir).await?;
            let hash_matches=file.hashes.as_ref().and_then(|h|h.iter().find(|h|h.algo==1)).is_some_and(|h|bytes.sha1().is_ok_and(|v|v.eq_ignore_ascii_case(&h.value)));
            let version_matches=[file.displayName.as_deref(),file.fileName.as_deref().map(|n|n.trim_end_matches(".zip"))].into_iter().flatten().any(|v|archive_matches(bytes.path(),mod_id,profile,v));
            if !archive_profile_matches(bytes.path(),profile) {return Err("ZIP passt nicht zum Spielprofil".into());}
            if !hash_matches && !version_matches{return Err("Identität, Version oder Profil nicht verifiziert".into());}
            open_archive(bytes.path()).map_err(|e|e.to_string())?;
            Ok(bytes)
        }.await;
        match result{Ok(bytes)=>return Ok((bytes,source)),Err(e)=>errors.push(format!("{source}: {e}"))}
    }
    Err(if errors.is_empty(){if discovered.0.is_some(){format!("Wago project {} identified; authorized download API not configured. Official project page: {}", discovered.0.as_deref().unwrap_or_default(), local_project_pages(addon_path.to_owned(),mod_id).first().map(String::as_str).unwrap_or("https://addons.wago.io/"))}else{"Keine konfigurierte alternative Quelle für diese Datei".into()}}else{errors.join("; ")})
}
#[tauri::command]
async fn install_curseforge_addon(app: AppHandle, addon_path: String, mod_id: u32, addon_name: String, file_id: Option<u32>, profile_version: Option<String>, download_path: Option<String>) -> Result<serde_json::Value, String> {
    {let mut state=DOWNLOAD_CONTROL.lock().unwrap();if state.is_some(){return Err("Download bereits aktiv".into())} *state=Some((mod_id,0));}
    let _guard=DownloadGuard;
    let key = api_key(&app)?; let client = cf_client(&key)?;
    // Prefer the exact compatible file already selected by the UI or update scan.
    let file = if let Some(id) = file_id {
        let cached = remembered_file(&key,mod_id,id);
        let file = if let Some(file)=cached {file} else {
        let response = cf_send(client.get(format!("{}/mods/{mod_id}/files/{id}", cf_base(&key))).header("x-api-key", &key).header("accept", "application/json")).await.map_err(|e|e.to_string())?;
        let file = if response.status().is_success() {
            response.json::<CfResponse<CfFile>>().await.map_err(|e|e.to_string())?.data
        } else {
            let error = cf_error(response).await;
            project_files(&client,&key,mod_id,profile_version.as_deref()).await
                .ok().and_then(|files| files.into_iter().find(|f| f.id == id)).ok_or(error)?
        };
        file };
        let profile = profile_version.as_deref().ok_or("Kein Spielprofil ausgewählt.")?;
        if !profile_file_matches(&file, profile) {
            let compatible = if is_forever(Some(profile)) { compatible_files(&client,&key,mod_id,Some(profile)).await?.iter().any(|f| f.id == id) } else { false };
            if !compatible { return Err("Datei passt nicht zum aktiven Spielprofil.".into()); }
        }
        file
    } else {
        compatible_files(&client,&key,mod_id,profile_version.as_deref()).await?.into_iter().find(|f| f.releaseType == Some(1)).ok_or("Keine passende Addon-Datei gefunden.")?
    };
    let chosen_file = file.id;
    let _ = download_path; // Temporary archives always follow the installation drive.
    let download_dir = lotus_temp_root()?.join("Downloads");
    fs::create_dir_all(&download_dir).map_err(|e|e.to_string())?;
    let direct: Result<DownloadArchive, String> = async {
        if key == CF_SHARED {
            let url = format!("{}/mods/{mod_id}/files/{chosen_file}/download", cf_base(&key));
            return fetch_bytes(&app,mod_id,&client,&url,&download_dir).await;
        }
        let url = match file.downloadUrl.as_ref().filter(|u| !u.is_empty()) {
            Some(url) => url.clone(),
            None => {
                let response = cf_send(client.get(format!("{}/mods/{mod_id}/files/{chosen_file}/download-url", cf_base(&key))).header("x-api-key", &key)).await.map_err(|e|e.to_string())?;
                if !response.status().is_success() { return Err(cf_error(response).await); }
                response.json::<CfResponse<Option<String>>>().await.map_err(|e|e.to_string())?.data.ok_or("Kein Direktdownload verfügbar.")?
            }
        };
        if reqwest::Url::parse(&url).map_err(|e|e.to_string())?.scheme() != "https" { return Err("Unsicherer Download-Link.".into()); }
        let parsed=reqwest::Url::parse(&url).map_err(|e|e.to_string())?;
        if parsed.host_str()!=Some("edge.forgecdn.net") || !parsed.username().is_empty() || parsed.password().is_some() {return Err("Unsupported CurseForge CDN host".into());}
        let authenticated=reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).default_headers({let mut headers=reqwest::header::HeaderMap::new(); let mut value=reqwest::header::HeaderValue::from_str(&key).map_err(|e|e.to_string())?; value.set_sensitive(true); headers.insert("x-api-key",value); headers}).build().map_err(|e|e.to_string())?;
        fetch_bytes(&app,mod_id,&authenticated,&url,&download_dir).await
    }.await;
    let direct = direct.and_then(|bytes| {
            if let Some(hash)=file.hashes.as_ref().and_then(|h|h.iter().find(|h|h.algo==1)) {
            if !bytes.sha1()?.eq_ignore_ascii_case(&hash.value) {return Err("Download-Prüfsumme stimmt nicht überein.".into());}
        }
        open_archive(bytes.path()).map_err(|e|format!("Ungültiges Download-Archiv: {e}"))?;
        // Official file metadata already confirms compatibility; some multi-client TOCs omit Interface.
        if !archive_profile_matches(bytes.path(),profile_version.as_deref().unwrap_or("")) && !profile_file_matches(&file,profile_version.as_deref().unwrap_or("")) {return Err("ZIP enthält keine zum Spielprofil passende TOC-Datei".into());}
        Ok(bytes)
    });
    let (bytes, source) = match direct {
        Ok(bytes) => (bytes, "CurseForge"),
        Err(error) => {
            if is_disk_full(&error){return Err(error);}
            download_checkpoint().await?;
            let profile=profile_version.as_deref().unwrap_or("");
            match github_fallback(&app,&client,&key,mod_id,&file,profile,&download_dir).await {
                Ok(bytes)=>(bytes,"GitHub"),
                Err(github_error)=>{if is_disk_full(&github_error){return Err(github_error);}download_checkpoint().await?; alternate_fallback(&app,&client,mod_id,&file,profile,&addon_path,&download_dir).await.map_err(|e|format!("CurseForge: {error}; GitHub: {github_error}; Alternative Quellen: {e}"))?},
            }
        },
    };
    if !archive_profile_matches(bytes.path(),profile_version.as_deref().unwrap_or("")) && !(source == "CurseForge" && profile_file_matches(&file,profile_version.as_deref().unwrap_or(""))) {return Err("ZIP passt nicht zum Spielprofil; Installation abgebrochen".into());}
    begin_install_commit().await?;
    let _=app.emit("addon-download-progress",serde_json::json!({"mod_id":mod_id,"received":bytes.len(),"total":bytes.len(),"phase":"Installation läuft"}));
    let folders = replace_addon_zip(bytes.path(),&addon_path,mod_id,chosen_file,addon_name,source)?;
    let version = addon_entries(Path::new(&addon_path)).unwrap_or_default().into_iter().filter(|a| folders.iter().any(|f| f.eq_ignore_ascii_case(&a.folder)) && a.version != "Unbekannt" && !a.version.trim().is_empty()).min_by_key(|a| (a.curseforge_id != Some(mod_id), a.parent.is_some())).map(|a| a.version);
    Ok(serde_json::json!({"folders":folders,"source":source,"file_id":chosen_file,"bytes":bytes.len(),"version":version}))
}
// Stage the validated archive before moving any existing addon folders.
fn replace_addon_zip(bytes: &Path, addon_path: &str, mod_id: u32, file_id:u32, name:String, source:&str) -> Result<Vec<String>, String> {
    let root=Path::new(addon_path);
    let stamp=std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map_err(|e|e.to_string())?.as_nanos();
    let work=root.parent().ok_or("Ungültiger Addon-Pfad")?.join(format!(".lotus-update-{stamp}"));
    let stage=work.join("new"); let backup=work.join("backup");
    fs::create_dir_all(&stage).map_err(|e|e.to_string())?; fs::create_dir_all(&backup).map_err(|e|e.to_string())?;
    let folders=match extract_addon_zip(bytes,&stage){Ok(f)=>f,Err(e)=>{let _=fs::remove_dir_all(&work);return Err(e)}};
    let managed=installed_files(addon_path.to_string())?;
    let mut old=managed.iter().find(|m|m.mod_id==mod_id).map(|m|m.folders.clone()).unwrap_or_default();
    for other in managed.iter().filter(|m|m.mod_id!=mod_id) {
        if other.folders.iter().any(|f|folders.iter().any(|n|f.eq_ignore_ascii_case(n))) {let _=fs::remove_dir_all(&work);return Err(format!("Ordnerkonflikt mit installiertem Addon: {}",other.name));}
    }
    old.extend(folders.clone()); old.sort(); old.dedup();
    let mut moved=Vec::new(); let mut placed=Vec::new();
    let result=(|| -> Result<(),String>{
        for f in &old { if Path::new(f).components().count()!=1 || !matches!(Path::new(f).components().next(),Some(std::path::Component::Normal(_))){return Err("Ungültiger Ordnername".into());}
            for name in [f.clone(),format!("{f}.disabled")] { let src=root.join(&name); if src.exists(){fs::rename(&src,backup.join(&name)).map_err(|e|e.to_string())?; moved.push(name);}}
        }
        for f in &folders { let name=if moved.contains(&format!("{f}.disabled")){format!("{f}.disabled")}else{f.clone()}; fs::rename(stage.join(f),root.join(&name)).map_err(|e|e.to_string())?; placed.push(name); }
        save_managed_addon(addon_path,ManagedAddon{mod_id,file_id,name,folders:folders.clone(),source:Some(source.into())})?;
        Ok(())
    })();
    if let Err(e)=result { for f in &placed {let _=fs::remove_dir_all(root.join(f));} let mut restored=true; for f in &moved {if fs::rename(backup.join(f),root.join(f)).is_err(){restored=false;}} if restored {let _=fs::remove_dir_all(&work);return Err(e);} return Err(format!("Rollback failed: {e} | {}",work.display())); }
    // Keep old folders as a recovery copy, including custom in-addon configuration.
    let _=fs::remove_dir_all(stage); if moved.is_empty(){let _=fs::remove_dir_all(work);} Ok(folders)
}
#[tauri::command]
async fn game_process(path:String, stop:bool)->Result<bool,String>{
    tauri::async_runtime::spawn_blocking(move || game_process_blocking(path, stop)).await.map_err(|e|e.to_string())?
}
fn game_process_blocking(path:String, stop:bool)->Result<bool,String>{
    #[cfg(target_os="windows")]{
        let script=r#"$root=[IO.Path]::GetFullPath($env:LOTUS_GAME_ROOT).TrimEnd([char]92,[char]47); $names=@('Wow.exe','WowClassic.exe','WowClassicT.exe','WowT.exe','WowB.exe'); $p=@(Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $names -contains $_.Name -and [IO.Path]::GetFullPath([IO.Path]::GetDirectoryName($_.ExecutablePath)).TrimEnd([char]92,[char]47) -eq $root }); if($env:LOTUS_STOP -eq '1'){foreach($x in $p){$proc=Get-Process -Id $x.ProcessId -ErrorAction SilentlyContinue; if($proc){[void]$proc.CloseMainWindow()}}}; if($p.Count -gt 0){'running'}"#;
        let out=Command::new("powershell.exe").creation_flags(0x08000000).args(["-NoProfile","-NonInteractive","-Command",script]).env("LOTUS_GAME_ROOT",path).env("LOTUS_STOP",if stop{"1"}else{"0"}).output().map_err(|e|e.to_string())?;
        if !out.status.success(){return Err("Spielstatus konnte nicht geprüft werden.".into());} return Ok(String::from_utf8_lossy(&out.stdout).contains("running"));
    }
    #[cfg(not(target_os="windows"))]{let _=(path,stop);Ok(false)}
}
#[tauri::command]
fn import_local_zip(zip_path: String, addon_path: String) -> Result<Vec<String>, String> {
    let p = PathBuf::from(zip_path); if !p.is_file() { return Err("ZIP-Datei nicht gefunden.".into()); }
    if p.metadata().map_err(|e|e.to_string())?.len() > MAX_ARCHIVE_BYTES { return Err(ARCHIVE_LIMIT_ERROR.into()); }
    let target=Path::new(&addon_path);
    let staging=tempfile::tempdir_in(target).map_err(|e|e.to_string())?;
    let names=extract_addon_zip(&p,staging.path())?;
    for name in &names { if target.join(name).exists(){return Err(format!("Addon already exists: {name}"));} }
    for name in &names { fs::rename(staging.path().join(name),target.join(name)).map_err(|e|e.to_string())?; }
    Ok(names)
}
fn diagnostic_folder(app: &AppHandle) -> Result<PathBuf,String> {
    let dir=app.path().app_config_dir().map_err(|e|e.to_string())?.join("logs");
    fs::create_dir_all(&dir).map_err(|e|e.to_string())?; Ok(dir)
}
#[tauri::command]
fn save_diagnostic_log(app: AppHandle, content: String) -> Result<String,String> {
    let stamp=std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map_err(|e|e.to_string())?.as_millis();
    let path=diagnostic_folder(&app)?.join(format!("lotus-diagnostics-{stamp}.txt"));
    fs::write(&path,content).map_err(|e|e.to_string())?; Ok(path.to_string_lossy().into_owned())
}
#[tauri::command]
fn open_diagnostic_folder(app: AppHandle) -> Result<(),String> {
    open_profile_folder(diagnostic_folder(&app)?.to_string_lossy().into_owned())
}
fn wowhead_news_locale(language:&str)->&str { match language { "de"|"fr"|"es"|"it"|"pt"|"ru"=>language,_=>"en" } }
fn localized_wowhead_news_url(mut url:reqwest::Url,language:&str)->reqwest::Url {
    if !url.host_str().map(|h|h=="wowhead.com"||h.ends_with(".wowhead.com")).unwrap_or(false){return url;}
    let mut parts:Vec<String>=url.path_segments().map(|p|p.filter(|s|!s.is_empty()).map(str::to_owned).collect()).unwrap_or_default();
    if parts.first().map(|p|matches!(p.as_str(),"de"|"fr"|"es"|"it"|"pt"|"ru"|"en")).unwrap_or(false){parts.remove(0);}
    if parts.first().map(String::as_str)!=Some("news"){return url;}
    let locale=wowhead_news_locale(language);
    if locale!="en"{parts.insert(0,locale.to_owned());}
    if let Ok(mut path)=url.path_segments_mut(){path.clear().extend(parts.iter());}
    url
}
#[tauri::command]
async fn wowhead_news(version: String, language: String) -> Result<String,String> {
    let feed = if version.eq_ignore_ascii_case("all") { "all" } else if version.eq_ignore_ascii_case("retail") { "retail" } else { "classic" };
    let client = reqwest::Client::builder().timeout(std::time::Duration::from_secs(20)).build().map_err(|e|e.to_string())?;
    let locale = match language.as_str() { "de"|"fr"|"es"|"it"|"pt"|"ru"=>format!("{language}/"), _=>String::new() };
    let response = client.get(format!("https://www.wowhead.com/{locale}news/rss/{feed}")).header("Accept-Language", format!("{language},en;q=0.5")).send().await.map_err(|e|e.to_string())?.error_for_status().map_err(|e|e.to_string())?;
    response.text().await.map_err(|e|e.to_string())
}
#[derive(serde::Serialize)]
struct IcyNews { title:String, link:String, description:String, date:String, image:String, edition:String, source:String }
fn icy_article_links(html:&str)->Vec<String>{
    let doc=scraper::Html::parse_document(html);
    let selector=scraper::Selector::parse("a[href]").unwrap();
    let base=reqwest::Url::parse("https://www.icy-veins.com/wow/").unwrap();
    let mut links=Vec::new();
    for a in doc.select(&selector){
        if let Some(mut url)=a.value().attr("href").and_then(|h|base.join(h).ok()){
            if url.scheme()!="https" || url.host_str()!=Some("www.icy-veins.com") || !url.path().starts_with("/wow/news/") || url.path().trim_end_matches('/')=="/wow/news" {continue;}
            url.set_query(None);url.set_fragment(None);
            let link=url.to_string();if !links.contains(&link){links.push(link);}
        }
    }
    links.truncate(20);links
}
fn icy_article(html:&str,link:String)->Option<IcyNews>{
    let doc=scraper::Html::parse_document(html);
    let meta=|selector:&str|->String{doc.select(&scraper::Selector::parse(selector).unwrap()).find_map(|e|e.value().attr("content")).unwrap_or("").to_string()};
    let title=doc.select(&scraper::Selector::parse("h1").unwrap()).next()?.text().collect::<Vec<_>>().join(" ").trim().to_string();
    if title.is_empty(){return None;}
    let mut date=meta("meta[property='article:published_time']");
    if date.is_empty(){date=doc.select(&scraper::Selector::parse("time[datetime]").unwrap()).find_map(|e|e.value().attr("datetime")).unwrap_or("").to_string();}
    let mut image=meta("meta[property='og:image']");
    if image.is_empty(){image=meta("meta[name='twitter:image']");}
    if image.is_empty(){image=doc.select(&scraper::Selector::parse("article img, main img").unwrap()).find_map(|e|e.value().attr("data-src").or_else(||e.value().attr("src"))).unwrap_or("").to_string();}
    let image=reqwest::Url::parse(&link).ok().and_then(|u|u.join(&image).ok()).filter(|u|u.scheme()=="https"&&u.host_str().map(|h|h=="icy-veins.com"||h.ends_with(".icy-veins.com")).unwrap_or(false)&&!image.is_empty()).map(|u|u.to_string()).unwrap_or_default();
    let mut description=meta("meta[property='og:description']");if description.is_empty(){description=meta("meta[name='description']");}
    Some(IcyNews{title,link,description,date,image,edition:"retail".into(),source:"Icy Veins".into()})
}
#[tauri::command]
async fn icy_veins_home_news()->Result<Vec<IcyNews>,String>{
    let client=reqwest::Client::builder().user_agent("LotusClient/1.6.156 (News reader)").timeout(std::time::Duration::from_secs(12)).build().map_err(|e|e.to_string())?;
    let html=client.get("https://www.icy-veins.com/wow/").send().await.map_err(|e|e.to_string())?.error_for_status().map_err(|e|e.to_string())?.text().await.map_err(|e|e.to_string())?;
    let links=icy_article_links(&html);
    let mut rows=Vec::new();
    for batch in links.chunks(5){
        let mut jobs=Vec::new();
        for link in batch{let client=client.clone();let link=link.clone();jobs.push(tokio::spawn(async move{let body=client.get(&link).send().await.ok()?.error_for_status().ok()?.text().await.ok()?;icy_article(&body,link)}));}
        for job in jobs{if let Ok(Some(row))=job.await{rows.push(row);}}
    }
    if rows.is_empty(){return Err("Icy Veins: Keine Artikel auf der WoW-Startseite gefunden".into());}
    Ok(rows)
}

#[derive(serde::Serialize)]
struct NewsArticleDetails { authors:Vec<String>, body:String, updated:String, html:String, status:String }
fn allowed_news_article(url:&reqwest::Url)->bool {
    url.scheme()=="https" && url.port_or_known_default()==Some(443) && url.username().is_empty() && url.password().is_none() && url.host_str().map(|h|["wowhead.com","icy-veins.com","goldgoblin.net","blizzard.com","warcrafttavern.com"].iter().any(|d|h==*d||h.ends_with(&format!(".{d}")))).unwrap_or(false)
}
fn extract_news_article(html:&str)->NewsArticleDetails {
    let doc=scraper::Html::parse_document(&html);
    let mut authors=Vec::new();
    for e in doc.select(&scraper::Selector::parse("meta[name='author'], meta[property='article:author'], [rel='author'], [itemprop='author'] [itemprop='name']").unwrap()){
        let name=e.value().attr("content").map(str::to_owned).unwrap_or_else(||e.text().collect::<Vec<_>>().join(" "));
        let name=name.trim().to_string();if !name.is_empty()&&!name.starts_with("http")&&!authors.contains(&name){authors.push(name);}
    }
    let updated=doc.select(&scraper::Selector::parse("meta[property='article:modified_time']").unwrap()).find_map(|e|e.value().attr("content")).unwrap_or("").to_string();
    let mut body=String::new();
    let mut best_score=0usize;
    let mut article_html=String::new();
    for selector in [".news-post .text", ".news-post .news-post-content", ".news-post-content-text", ".news-post-body-content", ".news-post .markup", ".news-post .news-post-text", ".news-post .text-content", ".wp-block-post-content", ".iv-news-content", ".news-article-body", ".article__content", ".article__body", ".post-entry", "[itemprop='articleBody']", ".news-post-content", ".news-post-body", ".news-post-text", ".news-content", ".news-article-content", ".entry-content", ".post-content", ".td-post-content", ".article-content", ".article-body", "article .content", "article"] {
        let sel=scraper::Selector::parse(selector).unwrap();
        for root in doc.select(&sel){
            let text=root.text().collect::<Vec<_>>().join(" ");
            let paragraphs=root.select(&scraper::Selector::parse("p, li, h2, h3").unwrap()).count();
            let len=text.trim().chars().count();
            let score=if len>=180 && paragraphs>=2 {len.min(30000)+paragraphs.min(50)*30}else{0};
            if score>best_score {best_score=score;body=text.trim().to_string();article_html=root.inner_html();}
        }
        if best_score>0 && selector!="article" {break;}
    }
    fn structured(v:&serde_json::Value, authors:&mut Vec<String>, body:&mut String){
        match v {
            serde_json::Value::Array(a)=>for item in a {structured(item,authors,body);},
            serde_json::Value::Object(o)=>{
                if let Some(t)=o.get("articleBody").and_then(|v|v.as_str()){if t.len()>body.len(){*body=t.to_string();}}
                if let Some(a)=o.get("author"){let values=if let Some(arr)=a.as_array(){arr.clone()}else{vec![a.clone()]};for item in values{if let Some(name)=item.as_str().or_else(||item.get("name").and_then(|v|v.as_str())){if !name.is_empty()&&!authors.iter().any(|x|x==name){authors.push(name.to_string());}}}}
                if let Some(g)=o.get("@graph"){structured(g,authors,body);}
            }, _=>{}
        }
    }
    let mut structured_body=String::new();
    for node in doc.select(&scraper::Selector::parse("script[type='application/ld+json']").unwrap()){if let Ok(v)=serde_json::from_str::<serde_json::Value>(&node.text().collect::<String>()){structured(&v,&mut authors,&mut structured_body);}}
    if structured_body.chars().count()>body.chars().count()+150 {body=structured_body;article_html.clear();}
    let status=if body.trim().chars().count()>=180 {"article"}else{"preview"}.to_string();
    NewsArticleDetails{authors,body,updated,html:article_html,status}
}
// Wowhead uses markup containers and sometimes serializes article data in JSON.
fn extract_wowhead_article(html:&str)->NewsArticleDetails {
    let mut result=extract_news_article(html);
    let doc=scraper::Html::parse_document(html);
    let mut best=0usize;
    for selector in [".news-post-content .markup", ".news-post-content", ".news-post-content-body", ".news-post .news-post-content-body", "#news-post", ".news-post .markup-content", ".news-post-body", ".news-post .markup", ".news-post .text", "#news-post-content", "[itemprop='articleBody']", ".news-post-text", ".news-post-body-content", ".news-post-content-text", ".news-post .text-content", ".news-post .news-post-text", "#news-post-body"] {
        for root in doc.select(&scraper::Selector::parse(selector).unwrap()) {
            let text=root.text().collect::<Vec<_>>().join(" ");
            let len=text.trim().chars().count();
            let blocks=root.select(&scraper::Selector::parse("br, div, p, li, ul, h2, h3, blockquote, table").unwrap()).count();
            if len>=40 && (blocks>=1 || len>=100) && len>best && (result.status!="article" || len>result.body.chars().count()) {
                best=len;result.body=text.trim().to_string();result.html=root.inner_html();result.status="article".into();
            }
        }
    }
    fn walk(v:&serde_json::Value, best:&mut String) {
        match v {
            serde_json::Value::Object(o)=>{for (k,v) in o {if matches!(k.as_str(),"articleBody"|"bodyHtml"|"articleHtml"|"contentHtml"|"body_html"|"article_body") {if let Some(t)=v.as_str(){if t.len()>best.len(){*best=t.to_owned();}}} if v.is_object()||v.is_array(){walk(v,best);}}},
            serde_json::Value::Array(a)=>for v in a {walk(v,best);},_=>{}
        }
    }
    let mut embedded=String::new();
    for node in doc.select(&scraper::Selector::parse("script[type='application/json'], script[type='application/ld+json'], script#__NEXT_DATA__").unwrap()) {
        if let Ok(v)=serde_json::from_str::<serde_json::Value>(&node.text().collect::<String>()){walk(&v,&mut embedded);}
    }
    if !embedded.is_empty(){
        let fragment=scraper::Html::parse_fragment(&embedded);
        let text=fragment.root_element().text().collect::<Vec<_>>().join(" ");
        if text.trim().chars().count()>=40 && (result.status!="article" || text.chars().count()>result.body.chars().count()+150){
            result.body=text;result.html=if embedded.contains('<'){embedded}else{String::new()};result.status="article".into();
        }
    }
    for e in doc.select(&scraper::Selector::parse(".news-post-author a, .news-post-author, .news-post-byline a[rel='author'], .news-post-header a[rel='author']").unwrap()) {
        let name=e.text().collect::<Vec<_>>().join(" ").trim().to_string();
        if !name.is_empty() && name.len()<100 && !result.authors.contains(&name){result.authors.push(name);}
    }
    result
}
#[tauri::command]
async fn wowhead_item_data(id:u32, edition:String, language:String)->Result<serde_json::Value,String>{
    let (prefix,env)=match edition.as_str(){"forever"=>("forever/",4),"classic"|"era"=>("classic/",4),"anniversary"=>("tbc/",5),"mop"=>("mop-classic/",11),_=>("",1)};
    let locale=match language.as_str(){"de"=>3,"fr"=>2,"es"=>6,"ru"=>7,"pt"=>8,"it"=>9,_=>0};
    let client=reqwest::Client::builder().timeout(std::time::Duration::from_secs(5)).user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36").redirect(reqwest::redirect::Policy::none()).build().map_err(|e|e.to_string())?;
    let mut errors=Vec::new(); let mut icon=None; let mut tooltip=None;
    for loc in if locale==0 {vec![0]} else {vec![locale,0]} {
        let mut urls=vec![format!("https://nether.wowhead.com/{prefix}tooltip/item/{id}?locale={loc}")];
        if edition!="forever" {urls.push(format!("https://nether.wowhead.com/tooltip/item/{id}?dataEnv={env}&locale={loc}"));}
        for url in urls {
            match client.get(&url).header("Accept","application/json").header("Referer",format!("https://www.wowhead.com/{prefix}item={id}")).send().await {
                Ok(r) if r.status().is_success()=>match r.json::<serde_json::Value>().await {
                    Ok(d)=>{
                        if icon.is_none(){icon=d["icon"].as_str().filter(|v|!v.is_empty()&&!v.eq_ignore_ascii_case("inv_misc_questionmark")&&v.chars().all(|c|c.is_ascii_alphanumeric()||c=='_'||c=='-')).map(|v|format!("https://wow.zamimg.com/images/wow/icons/large/{v}.jpg"));}
                        if tooltip.is_none(){tooltip=d["tooltip"].as_str().filter(|v|v.contains('<')&&v.len()>40).map(str::to_owned);}
                        if icon.is_some()&&tooltip.is_some(){return Ok(serde_json::json!({"icon":icon,"tooltip":tooltip}));}
                        errors.push(format!("{url}: incomplete payload"));
                    },Err(e)=>errors.push(format!("{url}: {e}")),
                },Ok(r)=>errors.push(format!("{url}: HTTP {}",r.status())),Err(e)=>errors.push(format!("{url}: {e}")),
            }
        }
    }
    if icon.is_some()||tooltip.is_some(){return Ok(serde_json::json!({"icon":icon,"tooltip":tooltip,"diagnostic":errors.join("; ")}));}
    Err(errors.join("; "))
}
#[tauri::command]
async fn wowhead_item_sources(id:u32, edition:String, language:String)->Result<String,String>{
    let version=match edition.as_str(){"forever"=>"forever/","retail"=>"", "classic"=>"classic/", "anniversary"=>"tbc/", "mop"=>"mop-classic/", _=>""};
    let locale=match language.as_str(){"de"=>"de/","fr"=>"fr/","es"=>"es/","it"=>"it/","pt"=>"pt/","ru"=>"ru/",_=>""};
    let client=reqwest::Client::builder().timeout(std::time::Duration::from_secs(15)).redirect(reqwest::redirect::Policy::custom(|a| { if a.previous().len()<6 && a.url().scheme()=="https" && a.url().host_str().is_some_and(|h|h=="www.wowhead.com"||h=="wowhead.com") { a.follow() } else { a.stop() } })).build().map_err(|e|e.to_string())?;
    let mut failure=String::new();
    let mut fallback=None;
    for lang in [locale, ""] {
        match client.get(format!("https://www.wowhead.com/{}{}item={}",version,lang,id)).header("User-Agent","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36").header("Accept","text/html,application/xhtml+xml").send().await {
            Ok(response) if response.status().is_success()=>match response.text().await {
                Ok(html)=>{if html.contains("Listview(") || html.contains("Listview ("){return Ok(html);} fallback=Some(html);},
                Err(e)=>failure=e.to_string(),
            },
            Ok(response)=>failure=format!("HTTP {}",response.status()),
            Err(e)=>failure=e.to_string(),
        }
        if locale.is_empty(){break;}
    }
    fallback.ok_or(failure)
}
// The remote window has no capability entry and cannot invoke Lotus commands.
// A one-time navigation callback transfers only the article payload, never executable code.
async fn rendered_wowhead_article(app:&AppHandle, url:&reqwest::Url)->Option<NewsArticleDetails> {
    static SLOT:tokio::sync::Semaphore=tokio::sync::Semaphore::const_new(1);
    let _permit=SLOT.try_acquire().ok()?;
    let token=uuid::Uuid::new_v4().to_string();
    let label=format!("wowhead-reader-{token}");
    let script=include_str!("wowhead_render.js").replace("TOKEN", &format!("'{token}'"));
    let (tx,rx)=tokio::sync::oneshot::channel::<String>();
    let sender=std::sync::Mutex::new(Some(tx));
    let window=tauri::WebviewWindowBuilder::new(app,&label,tauri::WebviewUrl::External(url.clone()))
        .visible(false).focused(false).initialization_script(&script)
        .on_navigation(move |next| {
            if next.scheme()!="https" || next.port_or_known_default()!=Some(443) || !matches!(next.host_str(),Some("www.wowhead.com"|"wowhead.com")) {return false;}
            if next.path()=="/__lotus_article_result" {
                let mut valid=false;let mut payload=None;
                for (key,value) in next.query_pairs(){if key=="token" {valid=value==token;}else if key=="payload" && value.len()<=250000 {payload=Some(value.into_owned());}}
                if valid {if let Some(value)=payload {if let Ok(mut guard)=sender.lock(){if let Some(tx)=guard.take(){let _=tx.send(value);}}}}
                return false;
            }
            next.path().split('/').any(|p|p=="news")
        }).build().map_err(|e|eprintln!("Wowhead reader build: {e}")).ok()?;
    let response=tokio::time::timeout(std::time::Duration::from_secs(15),rx).await;
    if let Err(e)=window.destroy(){eprintln!("Wowhead reader cleanup: {e}");}
    if response.is_err(){eprintln!("Wowhead reader: extraction timeout");}
    let payload:serde_json::Value=serde_json::from_str(&response.ok()?.ok()?).ok()?;
    let html=payload.get("html")?.as_str()?;
    let mut result=extract_wowhead_article(&format!("<div class='news-post-content'>{html}</div>"));
    if result.status!="article" {eprintln!("Wowhead reader: no article in rendered HTML");return None;}
    if let Some(author)=payload.get("author").and_then(|v|v.as_str()).filter(|v|!v.is_empty()&&v.len()<100){if !result.authors.iter().any(|a|a==author){result.authors.push(author.to_owned());}}
    Some(result)
}
#[tauri::command]
async fn news_article_details(app:AppHandle,url:String,language:String)->Result<NewsArticleDetails,String>{
    let url=localized_wowhead_news_url(reqwest::Url::parse(&url).map_err(|e|e.to_string())?,&language);
    if !allowed_news_article(&url){return Err("Invalid news URL".into());}
    let client=reqwest::Client::builder().timeout(std::time::Duration::from_secs(12)).redirect(reqwest::redirect::Policy::custom(|a|{if a.previous().len()<5&&allowed_news_article(a.url()){a.follow()}else{a.stop()}})).build().map_err(|e|e.to_string())?;
    let mut result=NewsArticleDetails{authors:vec![],body:String::new(),updated:String::new(),html:String::new(),status:"preview".into()};
    let mut failure=String::new();
    let wowhead=url.host_str().map(|h|h=="wowhead.com"||h.ends_with(".wowhead.com")).unwrap_or(false);
    match client.get(url.clone()).header("Accept-Language",format!("{language},en;q=0.5")).header("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36").header("Accept", "text/html,application/xhtml+xml").send().await.and_then(|r|r.error_for_status()) {
        Ok(response)=>match response.text().await {Ok(html)=>{result=if wowhead {extract_wowhead_article(&html)}else{extract_news_article(&html)};},Err(e)=>failure=e.to_string()},
        Err(e)=>failure=e.to_string(),
    }
    if wowhead && result.status!="article" {
        if let Some(rendered)=rendered_wowhead_article(&app,&url).await {return Ok(rendered);}
        // Retry the same public article using its stable numeric news URL, without tracking parameters.
        let parts:Vec<_>=url.path_segments().map(|p|p.collect()).unwrap_or_default();
        if let Some(id)=parts.iter().position(|p|*p=="news").and_then(|i|parts.get(i+1)).and_then(|p|p.rsplit('-').next()).filter(|p|!p.is_empty()&&p.chars().all(|c|c.is_ascii_digit())) {
            let locale=match parts.first().copied(){Some("de"|"fr"|"es"|"it"|"pt"|"ru")=>format!("{}/",parts[0]),_=>String::new()};
            for canonical in [format!("https://www.wowhead.com/{locale}news/{id}")] {
            if let Ok(response)=client.get(canonical).header("Accept-Language",format!("{language},en;q=0.5")).header("User-Agent","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36").header("Accept","text/html,application/xhtml+xml").send().await.and_then(|r|r.error_for_status()) {
                if let Ok(html)=response.text().await {let candidate=extract_wowhead_article(&html);if candidate.status=="article"{result=candidate;break;}}
            }
            }
        }
    }
    if result.status!="article" && url.host_str().map(|h|h=="icy-veins.com"||h.ends_with(".icy-veins.com")).unwrap_or(false) {
        if let Some(slug)=url.path_segments().and_then(|mut p|p.rfind(|s|!s.is_empty())) {
            for endpoint in ["https://wp-prod.icy-veins.com/wp-json/wp/v2/posts", "https://www.icy-veins.com/wp-json/wp/v2/posts"] {
                let Ok(response)=client.get(endpoint).query(&[("slug",slug),("_embed","1")]).send().await.and_then(|r|r.error_for_status()) else {continue;};
                let Ok(posts)=response.json::<serde_json::Value>().await else {continue;};
                let Some(post)=posts.as_array().and_then(|a|a.iter().find(|p|p.get("slug").and_then(|v|v.as_str())==Some(slug))) else {continue;};
                let Some(content)=post.pointer("/content/rendered").and_then(|v|v.as_str()) else {continue;};
                let candidate=extract_news_article(&format!("<article>{content}</article>"));
                if candidate.status=="article" {
                    result.body=candidate.body;result.html=candidate.html;result.status=candidate.status;
                    if let Some(name)=post.pointer("/_embedded/author/0/name").and_then(|v|v.as_str()){if !result.authors.iter().any(|a|a==name){result.authors.push(name.to_string());}}
                    if let Some(date)=post.get("modified_gmt").and_then(|v|v.as_str()){result.updated=format!("{date}Z");}
                    break;
                }
            }
        }
    }
    if result.status!="article" {if !failure.is_empty(){return Err(failure);} if wowhead{return Err("Wowhead: HTTP and rendered extraction returned no full article".into());}}
    Ok(result)
}
#[cfg(test)]
mod news_article_tests {
    use super::*;
    #[test] fn wowhead_article_locale() {
        let u=reqwest::Url::parse("https://www.wowhead.com/news/example-123").unwrap();
        let de=localized_wowhead_news_url(u,"de");
        assert_eq!(de.path(),"/de/news/example-123");
        assert_eq!(localized_wowhead_news_url(de,"en").path(),"/news/example-123");
    }
    #[test] fn skips_short_teaser(){let r=extract_news_article("<div class='news-post-content'>Short teaser</div><article><p>This is the first paragraph of a full news article with enough words to distinguish it from a short preview.</p><p>This is the second paragraph of the same article with more information about the game and its latest changes.</p></article>");assert_eq!(r.status,"article");assert!(r.html.contains("second paragraph"));}
    #[test] fn wowhead_markup_without_paragraphs(){let r=extract_wowhead_article("<div class='news-post-content'><div>Here are the latest changes to the game and the encounter.</div><br>Players can now complete the encounter without losing their rewards.</div>");assert_eq!(r.status,"article");}
    #[test] fn wowhead_teaser_stays_preview(){assert_eq!(extract_wowhead_article("<div class='news-post-content'>Short teaser</div>").status,"preview");}
    #[test] fn preview_is_not_article(){assert_eq!(extract_news_article("<article>Short teaser</article>").status,"preview");}
}
fn editorial_news_url(source:&str, url:&reqwest::Url)->bool {
    if !allowed_news_article(url) {return false;}
    let host=url.host_str().unwrap_or("");
    let path=url.path();
    let parts:Vec<_>=path.trim_matches('/').split('/').collect();
    match source {
        "Blizzard News" => host=="news.blizzard.com" && parts.len()>=3 && parts.iter().any(|p|*p=="world-of-warcraft"||*p=="article") && parts.iter().any(|p|p.len()>=5 && p.chars().all(|c|c.is_ascii_digit())),
        "Warcraft Tavern" => host.ends_with("warcrafttavern.com") && parts.len()>=3 && parts.contains(&"news") && ["wow","classic","tbc","wotlk","cata","mop","retail","wow-classic","mop-classic","wow-forever","midnight","the-war-within"].contains(&parts[0]),
        _=>false,
    }
}
fn editorial_article(html:&str,link:String,source:String)->Option<IcyNews>{
    let doc=scraper::Html::parse_document(html);
    let meta=|sel:&str|doc.select(&scraper::Selector::parse(sel).unwrap()).find_map(|e|e.value().attr("content")).unwrap_or("").to_string();
    let mut title=meta("meta[property='og:title']");
    if title.is_empty(){title=doc.select(&scraper::Selector::parse("h1").unwrap()).next()?.text().collect::<Vec<_>>().join(" ");}
    let mut date=meta("meta[property='article:published_time'], meta[itemprop='datePublished']");
    if date.is_empty(){date=doc.select(&scraper::Selector::parse("time[datetime]").unwrap()).find_map(|e|e.value().attr("datetime")).unwrap_or("").to_string();}
    if date.is_empty(){
        let text=doc.root_element().text().collect::<Vec<_>>().join(" ");
        if let Some(pos)=text.find("Published on "){let tail=text[pos+13..].trim_start();let candidate=tail.chars().take(10).collect::<String>();if candidate.len()==10 && candidate.bytes().enumerate().all(|(i,b)|if i==4||i==7{b==b'-'}else{b.is_ascii_digit()}){date=candidate;}}
    }
    if date.is_empty(){for node in doc.select(&scraper::Selector::parse("script[type='application/ld+json']").unwrap()){let raw=node.text().collect::<String>();if let Ok(v)=serde_json::from_str::<serde_json::Value>(&raw){fn published(v:&serde_json::Value)->Option<String>{match v{serde_json::Value::Object(m)=>m.get("datePublished").and_then(|x|x.as_str()).map(str::to_owned).or_else(||m.values().find_map(published)),serde_json::Value::Array(a)=>a.iter().find_map(published),_=>None}}if let Some(d)=published(&v){date=d;break;}}}}
    let mut description=meta("meta[property='og:description'], meta[name='description']");
    if description.is_empty(){description=doc.select(&scraper::Selector::parse("article p, .entry-content p, .article-content p").unwrap()).next().map(|e|e.text().collect::<Vec<_>>().join(" ")).unwrap_or_default();}
    fn image_value(v:&serde_json::Value)->Option<String>{
        match v {serde_json::Value::String(s)=>Some(s.clone()),serde_json::Value::Array(a)=>a.iter().find_map(image_value),serde_json::Value::Object(o)=>o.get("url").or_else(||o.get("contentUrl")).and_then(image_value),_=>None}
    }
    fn article_image(v:&serde_json::Value)->Option<String>{match v{serde_json::Value::Object(o)=>o.get("image").and_then(image_value).or_else(||o.get("@graph").and_then(article_image)),serde_json::Value::Array(a)=>a.iter().find_map(article_image),_=>None}}
    let mut candidates=Vec::new();
    candidates.push(meta("meta[property='og:image:secure_url'], meta[property='og:image'], meta[name='twitter:image']"));
    for node in doc.select(&scraper::Selector::parse("script[type='application/ld+json']").unwrap()){if let Ok(v)=serde_json::from_str::<serde_json::Value>(&node.text().collect::<String>()){if let Some(i)=article_image(&v){candidates.push(i);}}}
    for node in doc.select(&scraper::Selector::parse("article img, main picture img, main picture source, [itemprop='image'], .article-content img, .entry-content img, .cms_article img, [class*='Article'] img, [class*='article'] img, [class*='hero'] img").unwrap()){
        for attr in ["data-src", "data-lazy-src", "data-srcset", "srcset", "content", "src"]{if let Some(v)=node.value().attr(attr){if let Some(first)=v.split_whitespace().next(){candidates.push(first.trim_end_matches(',').to_string());}}}
    }
    candidates.push(meta("meta[property='og:image:secure_url'], meta[property='og:image'], meta[name='twitter:image']"));
    let image=candidates.iter().filter(|v|!v.is_empty()&&! ["logo","placeholder","default-image","favicon","avatar"].iter().any(|x|v.to_lowercase().contains(x))).find_map(|v|reqwest::Url::parse(&link).ok()?.join(v).ok().filter(|u|u.scheme()=="https").map(|u|u.to_string())).unwrap_or_default();
    if title.trim().is_empty() || date.is_empty(){return None;}
    Some(IcyNews{title,link,description,date,image,edition:"general".into(),source})
}
fn blizzard_news_locale(language:&str)->&str {match language {"de"=>"de-de","fr"=>"fr-fr","es"=>"es-es","it"=>"it-it","pt"=>"pt-br","pl"=>"pl-pl","ru"=>"ru-ru",_=>"en-us"}}
#[tauri::command]
async fn editorial_news(source:String,language:String)->Result<Vec<IcyNews>,String>{
    let locale=blizzard_news_locale(&language);
    let localized=format!("https://news.blizzard.com/{locale}/feed/world-of-warcraft");
    let pages:Vec<&str>=match source.as_str(){
        "Blizzard News"=>vec![localized.as_str(),"https://news.blizzard.com/en-us/feed/world-of-warcraft"],
        "Warcraft Tavern"=>vec!["https://www.warcrafttavern.com/wow/news/","https://www.warcrafttavern.com/news/","https://www.warcrafttavern.com/"],
        _=>return Err("Unknown editorial source".into()),
    };
    let client=reqwest::Client::builder().user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36").timeout(std::time::Duration::from_secs(10)).build().map_err(|e|e.to_string())?;
    let mut links=Vec::new();
    for page in pages {
        if let Ok(response)=client.get(page).header("Accept-Language",format!("{language},en;q=0.5")).send().await {if let Ok(response)=response.error_for_status(){let base=response.url().clone();if let Ok(html)=response.text().await{
            let doc=scraper::Html::parse_document(&html);
            for a in doc.select(&scraper::Selector::parse("a[href]").unwrap()) {if let Some(mut url)=a.value().attr("href").and_then(|h|base.join(h).ok()){if editorial_news_url(&source,&url){url.set_query(None);url.set_fragment(None);let link=url.to_string();if !links.contains(&link){links.push(link);}}}}
        }}}
        if !links.is_empty() && source=="Blizzard News"{break;}
    }
    links.truncate(30);
    let mut rows=Vec::new();
    for batch in links.chunks(6){let mut jobs=Vec::new();for link in batch{let client=client.clone();let link=link.clone();let source=source.clone();jobs.push(tokio::spawn(async move{let response=client.get(&link).send().await.ok()?.error_for_status().ok()?;if !editorial_news_url(&source,response.url()){return None;}let body=response.text().await.ok()?;editorial_article(&body,link,source)}));}for job in jobs{if let Ok(Some(row))=job.await{rows.push(row);}}}
    if rows.is_empty(){return Err(format!("{source}: No editorial articles found"));}Ok(rows)
}
#[tauri::command]
async fn external_news(source: String, language: Option<String>) -> Result<String,String> {
    let locale=blizzard_news_locale(language.as_deref().unwrap_or("en"));
    let localized=format!("https://news.blizzard.com/{locale}/feed/world-of-warcraft");
    let urls: &[&str] = match source.as_str() {
        "Icy Veins" => &["https://wp-prod.icy-veins.com/custom-rss/?category=wow", "https://wp-prod.icy-veins.com/custom-rss/?category=wow-forever", "https://www.icy-veins.com/wow/news/feed/"],
        "Goldgoblin" => &["https://goldgoblin.net/feed/"],
        "Blizzard News" => &[localized.as_str(), "https://news.blizzard.com/en-us/feed/world-of-warcraft"],
        "Warcraft Tavern" => &["https://www.warcrafttavern.com/wow/news/feed/", "https://www.warcrafttavern.com/feed/"],
        _ => return Err("Unbekannte Nachrichtenquelle".into()),
    };
    let client = reqwest::Client::builder().user_agent("LotusClient/1.6.156 (RSS reader)").timeout(std::time::Duration::from_secs(12)).build().map_err(|e|e.to_string())?;
    for url in urls {
        if let Ok(response) = client.get(*url).send().await {
            if let Ok(response) = response.error_for_status() {
                if let Ok(body) = response.text().await {
                    if (body.contains("<rss") || body.contains("<feed")) && (body.contains("<item>") || body.contains("<item ") || body.contains("<entry>") || body.contains("<entry ")) { return Ok(body); }
                }
            }
        }
    }
    Err(format!("{}: Kein erreichbarer RSS-Feed",source))
}
#[tauri::command]
fn expand_map_view(app: AppHandle, label: String) -> Result<(), String> {
    if !label.starts_with("wowhead-guide-") { return Err("Ungültige Kartenansicht".into()); }
    let view = app.get_webview(&label).ok_or("Kartenansicht nicht gefunden")?;
    view.eval(include_str!("map_layout.js")).map_err(|e| e.to_string())
}
#[tauri::command]
async fn armory_request(path:String)->Result<serde_json::Value,String>{
 if !path.starts_with("/v1/") || path.len()>1024 || path.contains('?') || path.contains('#') || path.contains("..") || path.contains('\\') {return Err("Invalid path".into());}
 let url=format!("{}{}",LOTUS_ORIGIN,path);
 let r=reqwest::Client::builder().timeout(std::time::Duration::from_secs(20)).redirect(reqwest::redirect::Policy::none()).build().map_err(|e|e.to_string())?.get(url).send().await.map_err(|e|e.to_string())?;
 let status=r.status().as_u16();let retry=r.headers().get("retry-after").and_then(|v|v.to_str().ok()).and_then(|v|v.parse::<u64>().ok()).unwrap_or(60).clamp(1,3600);
 let data:serde_json::Value=if status==200 {r.json().await.map_err(|e|e.to_string())?}else{r.json().await.unwrap_or(serde_json::Value::Null)};
 Ok(serde_json::json!({"status":status,"retry":retry,"data":data}))
}
// Keep disposable downloads off the Windows system drive when installed elsewhere.
fn lotus_temp_root() -> Result<PathBuf,String> {
    let exe=std::env::current_exe().map_err(|e|e.to_string())?;
    let parent=exe.parent().ok_or("LOTUS_TEMP_PATH")?;
    let mut candidates=vec![parent.join("Temp")];
    #[cfg(windows)] {
        if let Some(root)=parent.ancestors().last() {
            let user=std::env::var("USERNAME").unwrap_or_else(|_|"User".into());
            if !user.is_empty() && !user.contains(['/', '\\', ':']) && user!=".." && user!="." {
                candidates.push(root.join("LotusClientTemp").join(user));
            }
        }
    }
    for path in candidates {
        if fs::create_dir_all(&path).is_ok() && tempfile::NamedTempFile::new_in(&path).is_ok() {return Ok(path);}
    }
    Err("LOTUS_TEMP_PATH: no writable temporary directory on installation drive".into())
}
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default().invoke_handler(tauri::generate_handler![wowhead_item_data,wowhead_item_sources,snapshot_icon,classic_talent_icon,portrait_png,studio_health,studio_tooltip,studio,github_release,armory_request,remove_duplicate_folders,control_download,news_article_details,alternative_project_pages,expand_map_view,wowhead_news,external_news,editorial_news,icy_veins_home_news,save_diagnostic_log,open_diagnostic_folder,game_process,scan_addon_updates,launch_game,installed_files,list_curseforge_files,detect_wow_installs,choose_install_folder,choose_download_folder,choose_zip_file,open_profile_folder,add_install_path,load_saved_profiles,save_profiles,list_addons,toggle_addon,remove_addon,uninstall_curseforge_addon,list_managed_mod_ids,save_curseforge_key,delete_curseforge_key,curseforge_key_status,get_curseforge_categories,get_curseforge_versions,search_curseforge,get_curseforge_icon,get_curseforge_description,open_description_link,install_curseforge_addon,import_local_zip]).run(tauri::generate_context!()).expect("Fehler beim Starten von Lotus Client");
}
