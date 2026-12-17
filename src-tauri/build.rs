fn main() {
    println!("cargo:rerun-if-env-changed=LOTUS_ORIGIN");
    println!("cargo:rerun-if-changed=../gateway-origin.txt");
    println!("cargo:rerun-if-changed=src");
    let origin = std::env::var("LOTUS_ORIGIN").ok().filter(|v|!v.trim().is_empty())
        .or_else(||std::fs::read_to_string("../gateway-origin.txt").ok())
        .unwrap_or_else(|| "https://lotus-api.lotusclient.workers.dev".to_owned());
    let origin = origin.trim().trim_end_matches('/');
    let host = origin.strip_prefix("https://").expect("HTTPS required");
    assert!(
        host.contains('.')
            && host
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || b == b'.' || b == b'-'),
        "Invalid gateway origin"
    );
    println!("cargo:rustc-env=LOTUS_ORIGIN={origin}");
    tauri_build::build()
}
