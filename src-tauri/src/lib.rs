/// Chat application — Tauri backend.
/// No custom Rust logic needed: the app is a pure webview
/// wrapper around the React frontend. Add Tauri commands
/// here if you need native OS features later (file access,
/// notifications, system tray, etc).

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
