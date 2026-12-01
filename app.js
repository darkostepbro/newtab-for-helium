(() => {
  'use strict';

  const APP_METADATA = {
    name: 'Newtab for Helium',
    author: 'Darkostepbro',
    version: '1.2.0',
    description: 'Lightweight minimalist new tab page for Helium Browser. Free to use for community and helium users'
  };

  const STORAGE_KEY = 'helium_newtab_state_v1';
  const LEGACY_KEYS = [
    'monolith_newtab_state_v4',
    'monolith_newtab_state_v3',
    'monolith_newtab_state_v2',
    'monolith_newtab_state_v1'
  ];
  const APP_CACHE_NAME = 'helium-newtab-cache-v1';

  const HELIUM_DB_NAME = 'helium_newtab_db';
  const HELIUM_DB_VERSION = 1;
  const HELIUM_STORE_STATE = 'app_data';
  const HELIUM_STATE_KEY = 'state';
  const HELIUM_STORE_WALLPAPERS = 'wallpapers';
  const IDB_UPLOAD_KEY = 'custom_upload';
  const LEGACY_IDB_NAME = 'monolith_bg_db';

  const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;
  const IMAGE_COMPRESS_THRESHOLD_BYTES = 380 * 1024;
  const MAX_GIF_PRESERVE_BYTES = 4 * 1024 * 1024;
  const UPLOAD_IMAGE_EXT_RE = /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;

  const I18N = {
    id: {
      pageSrTitle: 'Halaman Tab Baru',
      navBookmarksAria: 'Bilah bookmark mengambang',
      secClockAria: 'Jam dan tanggal lokal',
      secSearchAria: 'Pencarian web',
      secShortcutsAria: 'Pintasan situs',
      widgetPopoverAria: 'Kontrol cepat widget dan elemen layar',
      bmEmptyShort: 'Belum ada bookmark',
      bmAddAria: 'Tambah bookmark baru',
      searchSubmitAria: 'Jalankan pencarian',
      searchPlaceholder: 'Ketik kata kunci {engine} atau URL situs...',
      searchEmptyAlert: 'Masukkan kata kunci pencarian atau alamat situs terlebih dahulu.',
      engineBtnAria: 'Pilih mesin pencari (saat ini {engine})',
      engineBtnTitle: 'Mesin pencari: {engine}',
      addSearchEngine: 'Tambah Search Engine',
      shortcutsEmpty: 'Belum ada pintasan situs yang ditampilkan.',
      addFirstSite: 'Tambah Website Pertama',
      addTileLabel: 'Tambah',
      widgetQuickTitle: 'Widget & Elemen Layar',
      lblClockRealtime: 'Jam & Tanggal Realtime',
      lblShowClock: 'Tampilkan Jam & Tanggal',
      lblClock24h: 'Format Waktu 24 Jam',
      lblShowSeconds: 'Tampilkan Detik',
      lblClockSize: 'Ukuran Jam',
      lblPreviewSearch: 'Preview Search Form',
      lblPreviewBookmarks: 'Preview Bookmark Bar',
      lblEditIconsMode: 'Mode Edit Ikon Website',
      widgetBtnAria: 'Pengaturan cepat widget dan preview',
      addSiteAria: 'Tambah website',
      openSettingsAria: 'Buka pengaturan tampilan',
      closeSettingsAria: 'Tutup pengaturan',
      settingsTitle: 'Newtab for Helium',
      savedClean: 'Semua pengaturan telah tersimpan.',
      unsavedDirty: 'Perubahan belum disimpan. Klik Simpan Pengaturan untuk mengunci.',

      secGeneral: 'Umum',
      lblLanguage: 'Bahasa',
      lblStartupAnim: 'Animasi Awal New Tab',
      optAnimScale: 'Fade & Scale Halus',
      optAnimSlide: 'Float Slide Bertahap',
      optAnimBlur: 'Focus Blur Sinematik',
      optAnimNone: 'Instan (Tanpa Animasi Awal)',
      lblAnimSpeed: 'Kecepatan Transisi & Animasi',
      btnPreviewAnim: 'Uji Animasi Awal',

      secAppearance: 'Tema & Tipografi',
      lblThemeMode: 'Mode Tema',
      optDark: 'Gelap',
      optLight: 'Terang',
      subGlassComp: 'Komposisi Glass UI',
      lblGlassTint: 'Rona Kaca',
      lblGlassBlur: 'Blur Kaca',
      lblGlassOpacity: 'Kepadatan Lapisan Kaca',
      lblGlassSat: 'Saturasi Bias Kaca',
      lblGlassBorder: 'Ketajaman Tepi Kaca',
      lblFont: 'Pilihan Font',

      secWidgets: 'Widget Jam & Preview Elemen',
      secSearch: 'Search Form & Custom Engine',
      lblSearchBorderAnim: 'Animasi Border Glass',
      optBorderAlways: 'Prismatik Aktif (Berputar Halus)',
      optBorderFocus: 'Saat Sorot & Fokus Saja',
      optBorderOff: 'Nonaktif (Mati)',
      lblSearchWidth: 'Lebar Search Form',
      lblSearchHeight: 'Tinggi Search Form',
      lblSearchPad: 'Padding Dalam Search',
      lblSearchRadius: 'Radius Sudut Search',
      subCustomEngines: 'Search Engine Kustom Anda',

      secBookmarks: 'Pengaturan & Daftar Bookmark',
      subManageBookmarks: 'Kelola Daftar Bookmark',
      btnSyncBookmarks: 'Sinkron Browser',
      bmListEmpty: 'Daftar bookmark kosong.',
      lblBmPos: 'Posisi Floating Navbar',
      optBmTop: 'Mengambang di Atas Layar',
      optBmAbove: 'Di Atas Kolom Pencarian',
      lblBmDisplay: 'Tampilan Item Bookmark',
      optBmBoth: 'Ikon & Nama Ringkas',
      optBmIcon: 'Ikon Saja (Ultra Compact)',
      optBmText: 'Nama Saja',
      lblBmHeight: 'Tinggi Bookmark',
      lblBmPad: 'Padding Item Bookmark',
      lblBmRadius: 'Radius Sudut Bookmark',
      lblBmFont: 'Ukuran Teks Bookmark',

      secShortcuts: 'Ikon Website, Padding & Radius',
      lblIconGap: 'Jarak Antar Ikon',
      lblIconPad: 'Ukuran Padding Ikon',
      lblIconSize: 'Ukuran Gambar Ikon',
      lblIconRadius: 'Radius Sudut Ikon',
      lblIconBoxStyle: 'Gaya Kotak Ikon',
      optNoBox: 'Tanpa Kotak',
      inheritPadFmt: 'Ikuti Pengaturan Utama ({style})',
      lblSiteLabels: 'Preview Nama Website',
      autoHoverHint: 'Auto-hover label aktif (muncul halus 0.55 detik saat kursor diarahkan ke ikon).',
      lblAddTileBtn: 'Tombol Tambah di Baris Ikon',

      secWallpaper: 'Wallpaper (Offline, Unsplash & Upload)',
      btnGenerateUnsplash: 'Generate Unsplash',
      catOffline: 'Offline (5)',
      catArch: 'Arsitektur',
      catNature: 'Alam & Kabut',
      catAbstract: 'Abstrak',
      catMono: 'Monokrom',
      btnLoadMoreUnsplash: 'Muat Koleksi Unsplash Lainnya',
      subUploadBg: 'Upload Gambar dari Perangkat',
      btnChooseImage: 'Pilih Gambar Lokal',
      uploadHint: 'Otomatis dioptimasi ringan untuk mode offline.',
      uploadedPending: 'Gambar dipilih (klik Simpan untuk mengunci): {name}',
      uploadedActive: 'Gambar lokal aktif: {name}',
      wallUploadProcessing: 'Memvalidasi dan mengoptimasi gambar...',
      wallUploadInvalid: 'Berkas bukan gambar yang valid atau format tidak didukung.',
      wallUploadTooLarge: 'Ukuran berkas melebihi batas maksimal 25 MB.',
      lblCustomWallUrl: 'Atau Tempel Link Gambar Online',
      btnApply: 'Terapkan',
      lblWallDim: 'Redup Latar',
      wallLoading: 'Memuat wallpaper resolusi tinggi...',
      wallApplied: 'Wallpaper berhasil diterapkan.',
      wallFailed: 'Gagal memuat gambar online. Beralih ke cadangan atau periksa koneksi.',
      wallInvalidUrl: 'Masukkan URL gambar yang valid (diawali http:// atau https://).',

      secDatabase: 'Database Helium, Backup & Cache',
      subBackupTitle: 'Cadangkan & Pulihkan (.helium.json)',
      backupDesc: 'Menyimpan seluruh website, bookmark, custom engine, pengaturan, hingga gambar latar ke berkas .helium.json (bawaan di folder Documents).',
      btnExport: 'Export Data',
      btnImport: 'Import Data',
      backupExportedNote: 'Cadangan database disimpan: {name}',
      backupImportedNote: 'Database dipulihkan ({sites} website, {bookmarks} bookmark).',
      errImportInvalid: 'Berkas cadangan tidak valid. Pilih berkas .helium.json atau .json dari Newtab for Helium.',
      secCache: 'Penyimpanan & Cache',
      cacheDesc: 'Menghapus cache gambar wallpaper sementara, cache ikon situs, dan penyimpanan sesi aplikasi tanpa menghapus pintasan Anda.',
      cacheDescExt: 'Ekstensi aktif: membersihkan cache browser beserta cache wallpaper dan ikon aplikasi tanpa menghapus pengaturan Anda.',
      cacheCleanZero: 'Cache sementara bersih (0 berkas cache)',
      cacheMeasured: 'Cache aplikasi terukur: {kb} KB ({count} berkas)',
      cacheCountOnly: 'Cache aplikasi: {count} berkas gambar tersimpan',
      btnClearCache: 'Bersihkan Cache',
      btnClearing: 'Membersihkan...',
      cacheClearedApp: 'Cache aplikasi berhasil dibersihkan. Pintasan dan pengaturan tetap aman.',
      cacheClearedExt: 'Cache browser dan cache aplikasi berhasil dibersihkan.',

      btnReset: 'Atur Ulang',
      btnSave: 'Simpan Pengaturan',
      btnCancel: 'Batal',
      btnDelete: 'Hapus',

      modalAddSite: 'Tambah Website',
      modalEditSite: 'Edit Website',
      faviconHint: 'Ketik alamat situs untuk deteksi ikon otomatis.',
      faviconDetecting: 'Mendeteksi ikon otomatis dari {domain}...',
      faviconOk: 'Ikon terdeteksi otomatis dari {domain}.',
      faviconFallback: 'Ikon eksternal tidak terjangkau, menampilkan inisial {domain}.',
      lblSiteUrl: 'Alamat URL Website',
      lblSiteName: 'Nama Website',
      phAutoDomain: 'Otomatis dari domain jika dikosongkan',
      lblShowThisSiteLabel: 'Tampilkan Nama Website Ini',
      lblCustomIconUrl: 'URL Ikon Kustom (Opsional)',
      phAutoDetect: 'Kosongkan untuk deteksi otomatis',
      btnSaveSite: 'Simpan Website',
      errInvalidSiteUrl: 'Masukkan alamat website yang valid, misalnya example.com.',
      errInvalidIconUrl: 'URL ikon kustom tidak valid. Kosongkan jika ingin deteksi otomatis.',

      modalAddBm: 'Tambah Bookmark',
      modalEditBm: 'Edit Bookmark',
      lblBmUrl: 'Alamat URL Bookmark',
      lblBmTitle: 'Judul Bookmark',
      phBmTitle: 'Judul bookmark (opsional)',
      btnSaveBm: 'Simpan Bookmark',
      errInvalidBmUrl: 'Masukkan alamat URL bookmark yang valid.',

      modalAddEngine: 'Tambah Search Engine Kustom',
      lblEngineName: 'Nama Search Engine',
      phEngineName: 'Nama mesin pencari',
      lblEngineUrl: 'URL Pencarian (gunakan %s untuk kata kunci)',
      engineUrlHint: 'Jika tidak menulis %s, kata kunci otomatis ditambahkan di akhir URL.',
      btnSaveEngine: 'Simpan Engine',
      errEmptyEngineName: 'Masukkan nama search engine.',
      errInvalidEngineUrl: 'Masukkan URL pencarian yang valid, misalnya https://example.com/search?q=%s',

      toastSaved: 'Pengaturan berhasil disimpan.',
      toastReset: 'Pengaturan dikembalikan ke bawaan.',
      toastReverted: 'Perubahan yang belum disimpan dibatalkan.',
      toastCacheCleared: 'Cache berhasil dibersihkan.',
      toastEditOn: 'Mode edit ikon aktif.',
      toastEditOff: 'Mode edit ikon selesai.',
      toastCopied: '{label} disalin ke papan klip.',
      toastCopyFail: 'Gagal menyalin ke papan klip (dibatasi browser).',
      toastPasteFail: 'Izin papan klip dibatasi browser, gunakan Ctrl+V.',
      toastUploadOk: 'Pratinjau gambar lokal diterapkan. Klik Simpan Pengaturan untuk menyimpan.',
      toastStorageFull: 'Kapasitas penyimpanan browser penuh.',
      toastSiteAdded: 'Website "{name}" ditambahkan.',
      toastSiteUpdated: 'Website "{name}" diperbarui.',
      toastSiteDeleted: 'Website "{name}" dihapus.',
      toastBmAdded: 'Bookmark "{name}" ditambahkan.',
      toastBmUpdated: 'Bookmark "{name}" diperbarui.',
      toastBmDeleted: 'Bookmark "{name}" dihapus.',
      toastBmSynced: '{count} bookmark browser ditambahkan.',
      toastBmSyncNone: 'Bookmark sudah sinkron dengan browser.',
      toastEngineAdded: 'Search engine "{name}" ditambahkan dan dipilih.',
      toastEngineDeleted: 'Search engine "{name}" dihapus.',
      toastExportOk: 'Cadangan Newtab for Helium berhasil diekspor.',
      toastImportOk: 'Data Newtab for Helium berhasil dipulihkan.',
      toastEngineSwitched: 'Mesin pencari diganti ke {name}.',

      ctxOpen: 'Buka {name}',
      ctxOpenNewTab: 'Buka di Tab Baru',
      ctxCopyUrl: 'Salin Alamat URL',
      ctxEditSite: 'Edit Website...',
      ctxDeleteSite: 'Hapus Website',
      ctxEditBm: 'Edit Bookmark...',
      ctxDeleteBm: 'Hapus Bookmark',
      ctxReload: 'Muat Ulang Halaman',
      ctxAddSite: 'Tambah Website Baru...',
      ctxAddBm: 'Tambah Bookmark Baru...',
      ctxAddEngine: 'Tambah Search Engine...',
      ctxRandomWall: 'Generate Wallpaper Baru',
      ctxDisableBorder: 'Matikan Animasi Border Search',
      ctxEnableBorder: 'Aktifkan Animasi Border Search',
      ctxSettings: 'Pengaturan Newtab for Helium...',
      ctxCut: 'Potong',
      ctxCopy: 'Salin',
      ctxPaste: 'Tempel',
      ctxPasteSearch: 'Tempel & Cari',
      ctxSelectAll: 'Pilih Semua',
      ctxClearText: 'Bersihkan Teks',
      ctxSwitchEngine: 'Ganti Mesin Pencari'
    },

    en: {
      pageSrTitle: 'New Tab Page',
      navBookmarksAria: 'Floating bookmark bar',
      secClockAria: 'Local clock and date',
      secSearchAria: 'Web search',
      secShortcutsAria: 'Website shortcuts',
      widgetPopoverAria: 'Quick widget and element controls',
      bmEmptyShort: 'No bookmarks yet',
      bmAddAria: 'Add new bookmark',
      searchSubmitAria: 'Run search',
      searchPlaceholder: 'Search {engine} or type a URL...',
      searchEmptyAlert: 'Enter a search keyword or website address first.',
      engineBtnAria: 'Select search engine (currently {engine})',
      engineBtnTitle: 'Search engine: {engine}',
      addSearchEngine: 'Add Search Engine',
      shortcutsEmpty: 'No website shortcuts displayed yet.',
      addFirstSite: 'Add First Website',
      addTileLabel: 'Add',
      widgetQuickTitle: 'Widgets & Screen Elements',
      lblClockRealtime: 'Realtime Clock & Date',
      lblShowClock: 'Show Clock & Date',
      lblClock24h: '24-Hour Time Format',
      lblShowSeconds: 'Show Seconds',
      lblClockSize: 'Clock Size',
      lblPreviewSearch: 'Preview Search Form',
      lblPreviewBookmarks: 'Preview Bookmark Bar',
      lblEditIconsMode: 'Edit Website Icons Mode',
      widgetBtnAria: 'Quick widget and preview settings',
      addSiteAria: 'Add website',
      openSettingsAria: 'Open appearance settings',
      closeSettingsAria: 'Close settings',
      settingsTitle: 'Newtab for Helium',
      savedClean: 'All settings are saved.',
      unsavedDirty: 'Unsaved changes. Click Save Settings to keep them.',

      secGeneral: 'General',
      lblLanguage: 'Language',
      lblStartupAnim: 'New Tab Startup Animation',
      optAnimScale: 'Smooth Fade & Scale',
      optAnimSlide: 'Staggered Float Slide',
      optAnimBlur: 'Cinematic Focus Blur',
      optAnimNone: 'Instant (No Startup Motion)',
      lblAnimSpeed: 'Transition & Motion Speed',
      btnPreviewAnim: 'Replay Startup Animation',

      secAppearance: 'Theme & Typography',
      lblThemeMode: 'Theme Mode',
      optDark: 'Dark',
      optLight: 'Light',
      subGlassComp: 'Glass UI Composition',
      lblGlassTint: 'Glass Tint',
      lblGlassBlur: 'Glass Blur',
      lblGlassOpacity: 'Glass Layer Density',
      lblGlassSat: 'Glass Refraction Saturation',
      lblGlassBorder: 'Glass Edge Sharpness',
      lblFont: 'Font Family',

      secWidgets: 'Clock Widget & Element Previews',
      secSearch: 'Search Form & Custom Engines',
      lblSearchBorderAnim: 'Glass Border Animation',
      optBorderAlways: 'Active Prismatic Spin',
      optBorderFocus: 'On Hover & Focus Only',
      optBorderOff: 'Disabled (Off)',
      lblSearchWidth: 'Search Form Width',
      lblSearchHeight: 'Search Form Height',
      lblSearchPad: 'Search Inner Padding',
      lblSearchRadius: 'Search Corner Radius',
      subCustomEngines: 'Your Custom Search Engines',

      secBookmarks: 'Bookmark Settings & List',
      subManageBookmarks: 'Manage Bookmarks',
      btnSyncBookmarks: 'Sync Browser',
      bmListEmpty: 'Bookmark list is empty.',
      lblBmPos: 'Floating Navbar Position',
      optBmTop: 'Floating at Top Edge',
      optBmAbove: 'Above Search Bar',
      lblBmDisplay: 'Bookmark Item Style',
      optBmBoth: 'Icon & Compact Label',
      optBmIcon: 'Icon Only (Ultra Compact)',
      optBmText: 'Label Only',
      lblBmHeight: 'Bookmark Height',
      lblBmPad: 'Bookmark Item Padding',
      lblBmRadius: 'Bookmark Corner Radius',
      lblBmFont: 'Bookmark Font Size',

      secShortcuts: 'Website Icons, Padding & Radius',
      lblIconGap: 'Icon Spacing (Gap)',
      lblIconPad: 'Icon Padding Size',
      lblIconSize: 'Icon Image Size',
      lblIconRadius: 'Icon Corner Radius',
      lblIconBoxStyle: 'Icon Tile Style',
      optNoBox: 'Frameless',
      inheritPadFmt: 'Follow Main Setting ({style})',
      lblSiteLabels: 'Preview Website Names',
      autoHoverHint: 'Auto-hover label active (reveals smoothly after 0.55s when hovering an icon).',
      lblAddTileBtn: 'Show Add Button in Grid',

      secWallpaper: 'Wallpaper (Offline, Unsplash & Upload)',
      btnGenerateUnsplash: 'Generate Unsplash',
      catOffline: 'Offline (5)',
      catArch: 'Architecture',
      catNature: 'Nature & Mist',
      catAbstract: 'Abstract',
      catMono: 'Monochrome',
      btnLoadMoreUnsplash: 'Load More Unsplash Picks',
      subUploadBg: 'Upload Image from Device',
      btnChooseImage: 'Choose Local Image',
      uploadHint: 'Automatically optimized for fast offline startup.',
      uploadedPending: 'Image selected (click Save to lock): {name}',
      uploadedActive: 'Local image active: {name}',
      wallUploadProcessing: 'Validating and optimizing image...',
      wallUploadInvalid: 'File is not a valid or supported image format.',
      wallUploadTooLarge: 'Image file exceeds the 25 MB maximum size limit.',
      lblCustomWallUrl: 'Or Paste Online Image Link',
      btnApply: 'Apply',
      lblWallDim: 'Background Dimming',
      wallLoading: 'Loading high-resolution wallpaper...',
      wallApplied: 'Wallpaper applied.',
      wallFailed: 'Could not load online image. Falling back or check connection.',
      wallInvalidUrl: 'Enter a valid image URL starting with http:// or https://.',

      secDatabase: 'Helium Database, Backup & Cache',
      subBackupTitle: 'Backup & Restore (.helium.json)',
      backupDesc: 'Saves all websites, bookmarks, custom engines, settings, and local wallpaper into a .helium.json file (defaults to Documents folder).',
      btnExport: 'Export Data',
      btnImport: 'Import Data',
      backupExportedNote: 'Database backup saved: {name}',
      backupImportedNote: 'Database restored ({sites} websites, {bookmarks} bookmarks).',
      errImportInvalid: 'Invalid backup file. Choose a valid .helium.json or .json backup from Newtab for Helium.',
      secCache: 'Storage & Cache',
      cacheDesc: 'Clears temporary wallpaper cache, site icon cache, and session storage without removing your shortcuts.',
      cacheDescExt: 'Extension active: clears browser cache along with app wallpaper and icon cache while keeping your settings safe.',
      cacheCleanZero: 'Temporary cache is clean (0 cached files)',
      cacheMeasured: 'Measured app cache: {kb} KB ({count} files)',
      cacheCountOnly: 'App cache: {count} cached images',
      btnClearCache: 'Clear Cache',
      btnClearing: 'Clearing...',
      cacheClearedApp: 'App cache cleared. Shortcuts and saved settings remain intact.',
      cacheClearedExt: 'Browser cache and app cache cleared.',

      btnReset: 'Reset Defaults',
      btnSave: 'Save Settings',
      btnCancel: 'Cancel',
      btnDelete: 'Delete',

      modalAddSite: 'Add Website',
      modalEditSite: 'Edit Website',
      faviconHint: 'Type a website address to auto-detect its icon.',
      faviconDetecting: 'Auto-detecting icon from {domain}...',
      faviconOk: 'Icon auto-detected from {domain}.',
      faviconFallback: 'External icon unreachable, showing {domain} initial.',
      lblSiteUrl: 'Website URL',
      lblSiteName: 'Website Name',
      phAutoDomain: 'Auto-filled from domain if left blank',
      lblShowThisSiteLabel: 'Show Name for This Website',
      lblCustomIconUrl: 'Custom Icon URL (Optional)',
      phAutoDetect: 'Leave blank for auto-detection',
      btnSaveSite: 'Save Website',
      errInvalidSiteUrl: 'Enter a valid website address, e.g. example.com.',
      errInvalidIconUrl: 'Invalid custom icon URL. Leave blank for auto-detection.',

      modalAddBm: 'Add Bookmark',
      modalEditBm: 'Edit Bookmark',
      lblBmUrl: 'Bookmark URL',
      lblBmTitle: 'Bookmark Title',
      phBmTitle: 'Bookmark title (optional)',
      btnSaveBm: 'Save Bookmark',
      errInvalidBmUrl: 'Enter a valid bookmark URL.',

      modalAddEngine: 'Add Custom Search Engine',
      lblEngineName: 'Search Engine Name',
      phEngineName: 'Search engine name',
      lblEngineUrl: 'Query URL (use %s for search keyword)',
      engineUrlHint: 'If %s is omitted, the keyword is appended to the end of the URL.',
      btnSaveEngine: 'Save Engine',
      errEmptyEngineName: 'Enter a search engine name.',
      errInvalidEngineUrl: 'Enter a valid search URL, e.g. https://example.com/search?q=%s',

      toastSaved: 'Settings saved.',
      toastReset: 'Settings restored to defaults.',
      toastReverted: 'Unsaved changes discarded.',
      toastCacheCleared: 'Cache cleared.',
      toastEditOn: 'Icon edit mode enabled.',
      toastEditOff: 'Icon edit mode finished.',
      toastCopied: '{label} copied to clipboard.',
      toastCopyFail: 'Could not write to clipboard.',
      toastPasteFail: 'Clipboard access restricted by browser, press Ctrl+V.',
      toastUploadOk: 'Local image preview applied. Click Save Settings to keep it.',
      toastStorageFull: 'Browser storage quota reached.',
      toastSiteAdded: 'Website "{name}" added.',
      toastSiteUpdated: 'Website "{name}" updated.',
      toastSiteDeleted: 'Website "{name}" removed.',
      toastBmAdded: 'Bookmark "{name}" added.',
      toastBmUpdated: 'Bookmark "{name}" updated.',
      toastBmDeleted: 'Bookmark "{name}" removed.',
      toastBmSynced: '{count} browser bookmarks added.',
      toastBmSyncNone: 'Bookmarks are already up to date.',
      toastEngineAdded: 'Search engine "{name}" added and selected.',
      toastEngineDeleted: 'Search engine "{name}" removed.',
      toastExportOk: 'Newtab for Helium backup exported.',
      toastImportOk: 'Newtab for Helium data restored.',
      toastEngineSwitched: 'Search engine switched to {name}.',

      ctxOpen: 'Open {name}',
      ctxOpenNewTab: 'Open in New Tab',
      ctxCopyUrl: 'Copy URL',
      ctxEditSite: 'Edit Website...',
      ctxDeleteSite: 'Remove Website',
      ctxEditBm: 'Edit Bookmark...',
      ctxDeleteBm: 'Remove Bookmark',
      ctxReload: 'Reload Page',
      ctxAddSite: 'Add New Website...',
      ctxAddBm: 'Add New Bookmark...',
      ctxAddEngine: 'Add Search Engine...',
      ctxRandomWall: 'Generate New Wallpaper',
      ctxDisableBorder: 'Disable Search Border Glow',
      ctxEnableBorder: 'Enable Search Border Glow',
      ctxSettings: 'Newtab for Helium Settings...',
      ctxCut: 'Cut',
      ctxCopy: 'Copy',
      ctxPaste: 'Paste',
      ctxPasteSearch: 'Paste & Search',
      ctxSelectAll: 'Select All',
      ctxClearText: 'Clear Text',
      ctxSwitchEngine: 'Switch Search Engine'
    }
  };

  const BUILTIN_ENGINES = [
    {
      id: 'google',
      name: 'Google',
      badge: 'G',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/></svg>',
      urlTemplate: 'https://www.google.com/search?q=%s'
    },
    {
      id: 'duckduckgo',
      name: 'DuckDuckGo',
      badge: 'D',
      svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm-1.1 5.4c1.9 0 3.3 1.4 3.6 3.5l2.5.6c.4.1.5.6.2.8l-2.3 1.3c-.2 2.1-1.3 3.9-3.1 4.4-2.3.6-4.4-.9-4.7-3.4-.4-3.6 1.2-7.2 3.8-7.2Z"/></svg>',
      urlTemplate: 'https://duckduckgo.com/?q=%s'
    },
    {
      id: 'bing',
      name: 'Bing',
      badge: 'B',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 2.4 9.6 4v11.1l5.7-3.3-2.7-1.3-1.6-3.9 8.2 2.9v5.9L9.6 21.6l-4.4-2.5V2.4Z"/></svg>',
      urlTemplate: 'https://www.bing.com/search?q=%s'
    },
    {
      id: 'brave',
      name: 'Brave Search',
      badge: 'Br',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4.5 5.2v6.6c0 5.3 3.5 8.5 7.5 10.2 4-1.7 7.5-4.9 7.5-10.2V5.2L12 2Zm0 4.3 3.4 2.3-1.2 4.6L12 15.6l-2.2-2.4-1.2-4.6L12 6.3Z"/></svg>',
      urlTemplate: 'https://search.brave.com/search?q=%s'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      badge: 'YT',
      svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z"/></svg>',
      urlTemplate: 'https://www.youtube.com/results?search_query=%s'
    },
    {
      id: 'github',
      name: 'GitHub',
      badge: 'GH',
      svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z"/></svg>',
      urlTemplate: 'https://github.com/search?q=%s'
    }
  ];

  function uItem(id, title, pid, author) {
    return {
      id,
      title,
      thumb: `https://images.unsplash.com/${pid}?auto=format&fit=crop&w=380&q=62`,
      full: `https://images.unsplash.com/${pid}?auto=format&fit=crop&w=1920&q=85`,
      credit: `Unsplash / ${author}`,
      creditUrl: 'https://unsplash.com'
    };
  }

  /* 5 lightweight built-in SVG Offline wallpapers + 40 verified Unsplash URL links */
  const WALLPAPER_CATALOG = {
    offline: [
      { id: 'off-dune', title: 'Dune Noir', thumb: 'assets/dune-default.svg', full: 'assets/dune-default.svg', credit: 'Offline / Dune Noir', creditUrl: '' },
      { id: 'off-aurora', title: 'Northern Veil', thumb: 'assets/offline-aurora.svg', full: 'assets/offline-aurora.svg', credit: 'Offline / Northern Veil', creditUrl: '' },
      { id: 'off-alpine', title: 'Midnight Peaks', thumb: 'assets/offline-alpine.svg', full: 'assets/offline-alpine.svg', credit: 'Offline / Midnight Peaks', creditUrl: '' },
      { id: 'off-canyon', title: 'Warm Mesa', thumb: 'assets/offline-canyon.svg', full: 'assets/offline-canyon.svg', credit: 'Offline / Warm Mesa', creditUrl: '' },
      { id: 'off-obsidian', title: 'Obsidian Silk', thumb: 'assets/offline-obsidian.svg', full: 'assets/offline-obsidian.svg', credit: 'Offline / Obsidian Silk', creditUrl: '' }
    ],
    dark: [
      uItem('dk-1', 'Night Dunes', 'photo-1509316975850-ff9c5deb0cd9', 'Keith Hardy'),
      uItem('dk-2', 'Deep Cosmos', 'photo-1478760329108-5c3ed9d495a0', 'Jeremy Thomas'),
      uItem('dk-3', 'Silent Dusk', 'photo-1534447677768-be436bb09401', 'Tobias Bjorkli'),
      uItem('dk-4', 'Starlight Sky', 'photo-1505506874110-6a7a69069a08', 'Shot by Cerqueira'),
      uItem('dk-5', 'Nocturne City', 'photo-1519608487953-e999c86e7455', 'feey'),
      uItem('dk-6', 'Polar Aurora', 'photo-1531366936337-7c912a4589a7', 'Vincent Guth'),
      uItem('dk-7', 'Midnight Nebula', 'photo-1475274047050-1d0c0975c63e', 'Casey Horner'),
      uItem('dk-8', 'Dark Canyon', 'photo-1502657877623-f66bf489d236', 'Nathan Anderson')
    ],
    architecture: [
      uItem('ar-1', 'Glass Facade', 'photo-1486406146926-c627a92ad1ab', 'Sean Pollock'),
      uItem('ar-2', 'Minimal Concrete', 'photo-1513694203232-719a280e022f', 'Spacejoy'),
      uItem('ar-3', 'Structural Lines', 'photo-1511818966892-d7d671e672a2', 'Lance Anderson'),
      uItem('ar-4', 'Monolith Angle', 'photo-1487958449943-2429e8be8625', 'Joel Filipe'),
      uItem('ar-5', 'Skyline Spire', 'photo-1479839672679-a46483c0e7c8', 'Anders Jilden'),
      uItem('ar-6', 'Brutalist Arch', 'photo-1493397212122-2b85dda8106b', 'Anders Jilden'),
      uItem('ar-7', 'Modern Atrium', 'photo-1503387762-592deb58ef4e', 'Daniel McCullough'),
      uItem('ar-8', 'Steel Geometry', 'photo-1460574283810-2aab119d8511', 'kazuend')
    ],
    nature: [
      uItem('na-1', 'Alpine Peaks', 'photo-1464822759023-fed622ff2c3b', 'Kalen Emsley'),
      uItem('na-2', 'Misty Highlands', 'photo-1470071459604-3b5ec3a7fe05', 'V2osk'),
      uItem('na-3', 'Mirror Valley', 'photo-1506744038136-46273834b3fb', 'Bailey Zindel'),
      uItem('na-4', 'Sunset Ridge', 'photo-1508739773434-c26b3d09e071', 'Cristina Gottardi'),
      uItem('na-5', 'Sunlit Forest', 'photo-1441974231531-c6227db76b6e', 'Lukasz Szmigiel'),
      uItem('na-6', 'Emerald Hills', 'photo-1472214103451-9374bd1c798e', 'Robert Lukeman'),
      uItem('na-7', 'Pine Horizon', 'photo-1501854140801-50d01698950b', 'Qingbao Meng'),
      uItem('na-8', 'Sierra Meadow', 'photo-1426604966848-d7adac402bff', 'Adam Kool'),
      uItem('na-9', 'Nordic Fjord', 'photo-1469474968028-56623f02e42e', 'David Marcu')
    ],
    abstract: [
      uItem('ab-1', 'Liquid Silk', 'photo-1618005182384-a83a8bd57fbe', 'Milad Fakurian'),
      uItem('ab-2', 'Surface Depth', 'photo-1557683316-973673baf926', 'Luke Chesser'),
      uItem('ab-3', 'Light Texture', 'photo-1550684848-fac1c5b4e853', 'Jason Leung'),
      uItem('ab-4', 'Volcanic Slate', 'photo-1518709268805-4e9042af9f23', 'Eberhard Grossgasteiger'),
      uItem('ab-5', 'Chromatic Flow', 'photo-1541701494587-cb58502866ab', 'Lucas Benjamin'),
      uItem('ab-6', 'Soft Prism', 'photo-1579546929518-9e396f3cc809', 'Luke Chesser'),
      uItem('ab-7', 'Minimal Fold', 'photo-1558591710-4b4a1ae0f04d', 'ufuk'),
      uItem('ab-8', 'Velvet Wave', 'photo-1614850523459-c2f4c699c52e', 'codioful')
    ],
    monochrome: [
      uItem('mo-1', 'Minimal Studio', 'photo-1494438639946-1ebd1d20bf85', 'Samantha Gades'),
      uItem('mo-2', 'Silver Clouds', 'photo-1507608616759-54f48f0af0ee', 'Easton Oliver'),
      uItem('mo-3', 'Starry Summit', 'photo-1519681393784-d120267933ba', 'Benjamin Voros'),
      uItem('mo-4', 'Mono Concrete', 'photo-1518005020951-eccb494ad742', 'Simone Hutsch'),
      uItem('mo-5', 'Glacier Noir', 'photo-1485470733090-0aae1788d5af', 'bady abbas'),
      uItem('mo-6', 'Shadow Woods', 'photo-1447752875215-b2761acb3c5d', 'timJ'),
      uItem('mo-7', 'Misty Ocean', 'photo-1509023464722-18d996393ca8', 'Takashi Miyazaki'),
      uItem('mo-8', 'Winter Fog', 'photo-1476820865390-c52aeebb9891', 'Paul Gilmore')
    ]
  };

  function detectDefaultLanguage() {
    return (typeof navigator !== 'undefined' && /^id\b/i.test(navigator.language || '')) ? 'id' : 'en';
  }

  function createDefaultState() {
    return {
      settings: {
        lang: detectDefaultLanguage(),
        startupAnim: 'scale',
        animSpeed: 380,

        theme: 'glass',
        glassTint: 'dark',
        glassBlur: 22,
        glassOpacity: 30,
        glassSaturate: 165,
        glassBorder: 28,

        font: 'geist',
        searchEngine: 'google',

        showClock: true,
        clock24h: true,
        clockSeconds: false,
        clockSize: 52,

        showSearch: true,
        searchBorderAnim: 'always',
        searchWidth: 460,
        searchHeight: 44,
        searchPad: 5,
        searchRadius: 28,

        showBookmarks: true,
        bookmarkPosition: 'top',
        bookmarkDisplay: 'both',
        bookmarkHeight: 34,
        bookmarkPad: 10,
        bookmarkRadius: 24,
        bookmarkFont: 12,

        iconGap: 16,
        iconPadding: 10,
        iconSize: 26,
        iconRadius: 14,
        paddingStyle: 'glass',
        showSiteLabels: true,
        showAddTile: true,

        wallpaperCategory: 'offline',
        wallpaperUrl: 'assets/dune-default.svg',
        wallpaperCredit: 'Offline / Dune Noir',
        wallpaperCreditUrl: '',
        uploadedFileName: '',
        uploadedToken: '',
        wallpaperDim: 34
      },
      sites: [],
      bookmarks: [],
      customEngines: []
    };
  }

  let state = loadState();
  let savedSettingsSnapshot = JSON.stringify(state.settings);
  let settingsDirty = false;
  let activeWallpaperCategory = state.settings.wallpaperCategory || 'offline';
  let galleryBatchOffset = 0;
  let lastFocusedTrigger = null;
  let clockTimer = null;
  let startupTimer = null;
  let addTileAnimTimer = null;
  let activeUploadedBlobUrl = '';
  let pendingUploadedBlob = null;
  let uploadRequestSeq = 0;
  const sectionAnimState = new WeakMap();
  const failedIconUrls = new Set();

  function t(key, vars) {
    const lang = state.settings.lang === 'en' ? 'en' : 'id';
    let str = (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
      });
    }
    return str;
  }

  const dom = {
    html: document.documentElement,
    body: document.body,
    wallpaperImg: document.getElementById('wallpaper-img'),
    wallpaperAttr: document.getElementById('wallpaper-attribution'),

    topBookmarkHost: document.getElementById('top-bookmark-host'),
    inlineBookmarkHost: document.getElementById('inline-bookmark-host'),
    bookmarkBar: document.getElementById('bookmark-bar'),
    bookmarkPill: document.getElementById('bookmark-pill'),
    bookmarkLiquidBg: document.getElementById('bookmark-liquid-bg'),
    bookmarkList: document.getElementById('bookmark-list'),
    bookmarkEmpty: document.getElementById('bookmark-empty'),
    openBookmarkModalBtn: document.getElementById('open-bookmark-modal-btn'),

    clockWidget: document.getElementById('clock-widget'),
    clockTime: document.getElementById('clock-time'),
    clockDate: document.getElementById('clock-date'),
    clockZone: document.getElementById('clock-zone'),

    searchSection: document.getElementById('search-section'),
    searchForm: document.getElementById('search-form'),
    searchInput: document.getElementById('search-input'),
    searchFeedback: document.getElementById('search-feedback'),
    engineTrigger: document.getElementById('engine-trigger'),
    engineIconSlot: document.getElementById('engine-icon-slot'),
    engineDropdown: document.getElementById('engine-dropdown'),
    engineListbox: document.getElementById('engine-listbox'),
    openEngineModalBtn: document.getElementById('open-engine-modal-btn'),

    shortcutsSection: document.getElementById('shortcuts-section'),
    shortcutsGrid: document.getElementById('shortcuts-grid'),
    shortcutsEmpty: document.getElementById('shortcuts-empty'),
    emptyAddSiteBtn: document.getElementById('empty-add-site-btn'),

    widgetPopover: document.getElementById('widget-popover'),
    toggleWidgetPopoverBtn: document.getElementById('toggle-widget-popover-btn'),
    quickToggleClock: document.getElementById('quick-toggle-clock'),
    quickToggleSeconds: document.getElementById('quick-toggle-seconds'),
    quickToggleSearch: document.getElementById('quick-toggle-search'),
    quickToggleBookmarks: document.getElementById('quick-toggle-bookmarks'),
    quickToggleManage: document.getElementById('quick-toggle-manage'),

    quickAddSiteBtn: document.getElementById('quick-add-site-btn'),
    openSettingsBtn: document.getElementById('open-settings-btn'),

    contextMenu: document.getElementById('context-menu'),
    contextSubmenu: document.getElementById('context-submenu'),

    drawerBackdrop: document.getElementById('drawer-backdrop'),
    settingsDrawer: document.getElementById('settings-drawer'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    unsavedIndicator: document.getElementById('unsaved-indicator'),

    startupAnimSelect: document.getElementById('startup-anim-select'),
    animSpeedRange: document.getElementById('anim-speed-range'),
    animSpeedOutput: document.getElementById('anim-speed-output'),
    replayStartupAnimBtn: document.getElementById('replay-startup-anim-btn'),

    glassCompositionPanel: document.getElementById('glass-composition-panel'),
    glassBlurRange: document.getElementById('glass-blur-range'),
    glassBlurOutput: document.getElementById('glass-blur-output'),
    glassOpacityRange: document.getElementById('glass-opacity-range'),
    glassOpacityOutput: document.getElementById('glass-opacity-output'),
    glassSaturateRange: document.getElementById('glass-saturate-range'),
    glassSaturateOutput: document.getElementById('glass-saturate-output'),
    glassBorderRange: document.getElementById('glass-border-range'),
    glassBorderOutput: document.getElementById('glass-border-output'),
    fontSelect: document.getElementById('font-select'),

    toggleClock: document.getElementById('toggle-clock'),
    toggleClock24h: document.getElementById('toggle-clock-24h'),
    toggleClockSeconds: document.getElementById('toggle-clock-seconds'),
    clockSizeRange: document.getElementById('clock-size-range'),
    clockSizeOutput: document.getElementById('clock-size-output'),
    toggleSearchPreview: document.getElementById('toggle-search-preview'),
    toggleBookmarks: document.getElementById('toggle-bookmarks'),

    settingsAddEngineBtn: document.getElementById('settings-add-engine-btn'),
    searchAnimSelect: document.getElementById('search-anim-select'),
    searchWidthRange: document.getElementById('search-width-range'),
    searchWidthOutput: document.getElementById('search-width-output'),
    searchHeightRange: document.getElementById('search-height-range'),
    searchHeightOutput: document.getElementById('search-height-output'),
    searchPadRange: document.getElementById('search-pad-range'),
    searchPadOutput: document.getElementById('search-pad-output'),
    searchRadiusRange: document.getElementById('search-radius-range'),
    searchRadiusOutput: document.getElementById('search-radius-output'),
    customEnginesPanel: document.getElementById('custom-engines-panel'),
    customEnginesList: document.getElementById('custom-engines-list'),

    settingsAddBookmarkBtn: document.getElementById('settings-add-bookmark-btn'),
    syncBrowserBookmarksBtn: document.getElementById('sync-browser-bookmarks-btn'),
    settingsBookmarkList: document.getElementById('settings-bookmark-list'),
    settingsBookmarkEmpty: document.getElementById('settings-bookmark-empty'),
    bookmarkPositionSelect: document.getElementById('bookmark-position-select'),
    bookmarkDisplaySelect: document.getElementById('bookmark-display-select'),
    bookmarkHeightRange: document.getElementById('bookmark-height-range'),
    bookmarkHeightOutput: document.getElementById('bookmark-height-output'),
    bookmarkPadRange: document.getElementById('bookmark-pad-range'),
    bookmarkPadOutput: document.getElementById('bookmark-pad-output'),
    bookmarkRadiusRange: document.getElementById('bookmark-radius-range'),
    bookmarkRadiusOutput: document.getElementById('bookmark-radius-output'),
    bookmarkFontRange: document.getElementById('bookmark-font-range'),
    bookmarkFontOutput: document.getElementById('bookmark-font-output'),

    iconGapRange: document.getElementById('icon-gap-range'),
    iconGapOutput: document.getElementById('icon-gap-output'),
    iconPaddingRange: document.getElementById('icon-padding-range'),
    iconPaddingOutput: document.getElementById('icon-padding-output'),
    iconSizeRange: document.getElementById('icon-size-range'),
    iconSizeOutput: document.getElementById('icon-size-output'),
    iconRadiusRange: document.getElementById('icon-radius-range'),
    iconRadiusOutput: document.getElementById('icon-radius-output'),
    toggleSiteLabels: document.getElementById('toggle-site-labels'),
    autoHoverHint: document.getElementById('auto-hover-hint'),
    toggleAddTile: document.getElementById('toggle-add-tile'),

    wallpaperCategories: document.getElementById('wallpaper-categories'),
    wallpaperGrid: document.getElementById('wallpaper-grid'),
    wallpaperStatus: document.getElementById('wallpaper-status'),
    generateUnsplashBtn: document.getElementById('generate-unsplash-btn'),
    shuffleBatchBtn: document.getElementById('shuffle-batch-btn'),
    uploadTriggerLabel: document.querySelector('label[for="upload-wallpaper-input"]'),
    uploadWallpaperInput: document.getElementById('upload-wallpaper-input'),
    uploadedFileInfo: document.getElementById('uploaded-file-info'),
    customWallpaperUrl: document.getElementById('custom-wallpaper-url'),
    applyCustomWallpaperBtn: document.getElementById('apply-custom-wallpaper-btn'),
    wallpaperDimRange: document.getElementById('wallpaper-dim-range'),
    wallpaperDimOutput: document.getElementById('wallpaper-dim-output'),

    exportBackupBtn: document.getElementById('export-backup-btn'),
    importBackupBtn: document.getElementById('import-backup-btn'),
    importBackupFile: document.getElementById('import-backup-file'),
    backupFeedback: document.getElementById('backup-feedback'),

    cacheUsageLabel: document.getElementById('cache-usage-label'),
    cacheScopeDesc: document.getElementById('cache-scope-desc'),
    clearCacheBtn: document.getElementById('clear-cache-btn'),
    cacheFeedback: document.getElementById('cache-feedback'),

    resetSettingsBtn: document.getElementById('reset-settings-btn'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),

    siteModal: document.getElementById('site-modal'),
    siteModalTitle: document.getElementById('site-modal-title'),
    closeSiteModalBtn: document.getElementById('close-site-modal-btn'),
    cancelSiteModalBtn: document.getElementById('cancel-site-modal-btn'),
    siteForm: document.getElementById('site-form'),
    siteEditId: document.getElementById('site-edit-id'),
    siteUrlInput: document.getElementById('site-url-input'),
    siteNameInput: document.getElementById('site-name-input'),
    sitePaddingSelect: document.getElementById('site-padding-select'),
    siteShowLabelInput: document.getElementById('site-show-label-input'),
    siteCustomIconInput: document.getElementById('site-custom-icon-input'),
    sitePreviewBox: document.getElementById('site-preview-box'),
    sitePreviewImg: document.getElementById('site-preview-img'),
    sitePreviewFallback: document.getElementById('site-preview-fallback'),
    sitePreviewLabel: document.getElementById('site-preview-label'),
    faviconDetectStatus: document.getElementById('favicon-detect-status'),
    siteFormError: document.getElementById('site-form-error'),
    deleteSiteBtn: document.getElementById('delete-site-btn'),

    bookmarkModal: document.getElementById('bookmark-modal'),
    bookmarkModalTitle: document.getElementById('bookmark-modal-title'),
    closeBookmarkModalBtn: document.getElementById('close-bookmark-modal-btn'),
    cancelBookmarkModalBtn: document.getElementById('cancel-bookmark-modal-btn'),
    bookmarkForm: document.getElementById('bookmark-form'),
    bookmarkEditId: document.getElementById('bookmark-edit-id'),
    bookmarkUrlInput: document.getElementById('bookmark-url-input'),
    bookmarkTitleInput: document.getElementById('bookmark-title-input'),
    bookmarkFormError: document.getElementById('bookmark-form-error'),

    engineModal: document.getElementById('engine-modal'),
    closeEngineModalBtn: document.getElementById('close-engine-modal-btn'),
    cancelEngineModalBtn: document.getElementById('cancel-engine-modal-btn'),
    engineForm: document.getElementById('engine-form'),
    engineCustomName: document.getElementById('engine-custom-name'),
    engineCustomUrl: document.getElementById('engine-custom-url'),
    engineFormError: document.getElementById('engine-form-error'),

    toastRegion: document.getElementById('toast-region')
  };

  function normalizeHttpUrl(rawInput, { allowSearchToken = false } = {}) {
    const trimmed = (rawInput || '').trim();
    if (!trimmed) return null;
    const withProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const probeStr = allowSearchToken
      ? withProtocol.replace(/%s|\{query\}/gi, 'test')
      : withProtocol;
    try {
      const parsed = new URL(probeStr);
      const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
      if (!isHttp || !parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
        return null;
      }
      return allowSearchToken ? withProtocol : parsed.href;
    } catch {
      return null;
    }
  }

  function normalizeUrl(rawInput) {
    return normalizeHttpUrl(rawInput, { allowSearchToken: false });
  }

  function normalizeEngineUrl(rawInput) {
    return normalizeHttpUrl(rawInput, { allowSearchToken: true });
  }

  function sanitizeWallpaperUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return 'assets/dune-default.svg';
    const trimmed = rawUrl.trim();
    if (trimmed === 'idb://custom_upload') return trimmed;
    if (/^assets\/[a-zA-Z0-9._-]+\.svg$/i.test(trimmed)) return trimmed;
    return normalizeUrl(trimmed) || 'assets/dune-default.svg';
  }

  function sanitizeStatePayload(rawObj) {
    const defaults = createDefaultState();
    const src = rawObj && typeof rawObj === 'object' ? rawObj : {};
    const rawSettings = src.settings && typeof src.settings === 'object' ? src.settings : {};

    const cleanSettings = { ...defaults.settings, ...rawSettings };
    cleanSettings.lang = ['en', 'id'].includes(cleanSettings.lang) ? cleanSettings.lang : detectDefaultLanguage();
    cleanSettings.theme = ['glass', 'dark', 'light'].includes(cleanSettings.theme) ? cleanSettings.theme : 'glass';
    cleanSettings.glassTint = cleanSettings.glassTint === 'light' ? 'light' : 'dark';
    cleanSettings.wallpaperUrl = sanitizeWallpaperUrl(cleanSettings.wallpaperUrl);
    if (cleanSettings.wallpaperUrl !== 'idb://custom_upload') {
      cleanSettings.uploadedFileName = '';
      cleanSettings.uploadedToken = '';
    }
    cleanSettings.wallpaperCreditUrl = cleanSettings.wallpaperCreditUrl
      ? (normalizeUrl(cleanSettings.wallpaperCreditUrl) || '')
      : '';

    const cleanSites = Array.isArray(src.sites)
      ? src.sites
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const safeUrl = normalizeUrl(item.url);
          if (!safeUrl) return null;
          const safeIcon = item.customIcon ? (normalizeUrl(item.customIcon) || '') : '';
          return {
            id: typeof item.id === 'string' && item.id ? item.id : `site-${Date.now()}-${idx}`,
            name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : deriveSiteTitle(safeUrl),
            url: safeUrl,
            customIcon: safeIcon,
            paddingStyle: ['inherit', 'glass', 'surface', 'minimal'].includes(item.paddingStyle) ? item.paddingStyle : 'inherit',
            showLabel: item.showLabel !== false
          };
        })
        .filter(Boolean)
      : defaults.sites;

    const cleanBookmarks = Array.isArray(src.bookmarks)
      ? src.bookmarks
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const safeUrl = normalizeUrl(item.url);
          if (!safeUrl) return null;
          return {
            id: typeof item.id === 'string' && item.id ? item.id : `bm-${Date.now()}-${idx}`,
            title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : deriveSiteTitle(safeUrl),
            url: safeUrl
          };
        })
        .filter(Boolean)
      : defaults.bookmarks;

    const cleanEngines = Array.isArray(src.customEngines)
      ? src.customEngines
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const safeTpl = normalizeEngineUrl(item.urlTemplate || item.url);
          if (!safeTpl || typeof item.name !== 'string' || !item.name.trim()) return null;
          return {
            id: typeof item.id === 'string' && item.id ? item.id : `custom-eng-${Date.now()}-${idx}`,
            name: item.name.trim(),
            urlTemplate: safeTpl,
            isCustom: true
          };
        })
        .filter(Boolean)
      : [];

    return {
      settings: cleanSettings,
      sites: cleanSites,
      bookmarks: cleanBookmarks,
      customEngines: cleanEngines
    };
  }

  function loadState() {
    const defaults = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return sanitizeStatePayload(JSON.parse(raw));
      }
      for (const oldKey of LEGACY_KEYS) {
        const legacyRaw = localStorage.getItem(oldKey);
        if (legacyRaw) {
          const migrated = sanitizeStatePayload(JSON.parse(legacyRaw));
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
          } catch {
            // Ignore quota warning during migration.
          }
          return migrated;
        }
      }
      return defaults;
    } catch {
      return defaults;
    }
  }

  /* Unified Newtab for Helium Database (IndexedDB + localStorage + Extension Storage) */
  function openHeliumDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('No IndexedDB'));
        return;
      }
      const req = indexedDB.open(HELIUM_DB_NAME, HELIUM_DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(HELIUM_STORE_STATE)) {
          db.createObjectStore(HELIUM_STORE_STATE);
        }
        if (!db.objectStoreNames.contains(HELIUM_STORE_WALLPAPERS)) {
          db.createObjectStore(HELIUM_STORE_WALLPAPERS);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function runWallpaperStoreTx(mode, operation) {
    const db = await openHeliumDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(HELIUM_STORE_WALLPAPERS, mode);
      const req = operation(tx.objectStore(HELIUM_STORE_WALLPAPERS));
      let resultValue = null;
      if (req) {
        req.onsuccess = () => {
          resultValue = req.result ?? null;
        };
      }
      tx.oncomplete = () => {
        db.close();
        resolve(resultValue);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  }

  async function saveStateToHeliumDb(snapshot) {
    try {
      const db = await openHeliumDatabase();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(HELIUM_STORE_STATE, 'readwrite');
        tx.objectStore(HELIUM_STORE_STATE).put(
          {
            app: APP_METADATA.name,
            author: APP_METADATA.author,
            version: APP_METADATA.version,
            updatedAt: new Date().toISOString(),
            ...snapshot
          },
          HELIUM_STATE_KEY
        );
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      });
    } catch {
      // Non-fatal fallback when IndexedDB is unavailable.
    }
  }

  async function loadStateFromHeliumDb() {
    try {
      const db = await openHeliumDatabase();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(HELIUM_STORE_STATE, 'readonly');
        const req = tx.objectStore(HELIUM_STORE_STATE).get(HELIUM_STATE_KEY);
        req.onsuccess = () => {
          db.close();
          resolve(req.result || null);
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      });
    } catch {
      return null;
    }
  }

  function loadStateFromExtensionStorage() {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
        resolve(null);
        return;
      }
      chrome.storage.local.get([STORAGE_KEY], (items) => {
        if (chrome.runtime && chrome.runtime.lastError) {
          resolve(null);
          return;
        }
        resolve((items && items[STORAGE_KEY]) || null);
      });
    });
  }

  async function hydrateFromHeliumDatabase() {
    const hasLocalPrimary = Boolean(localStorage.getItem(STORAGE_KEY));
    if (hasLocalPrimary) {
      await saveStateToHeliumDb(state);
      return false;
    }

    const dbRecord = await loadStateFromHeliumDb();
    const extRecord = dbRecord ? null : await loadStateFromExtensionStorage();
    const restoredRaw = dbRecord || extRecord;

    if (restoredRaw && restoredRaw.settings) {
      state = sanitizeStatePayload(restoredRaw);
      savedSettingsSnapshot = JSON.stringify(state.settings);
      activeWallpaperCategory = state.settings.wallpaperCategory || 'offline';
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage write error.
      }
      if (!dbRecord) await saveStateToHeliumDb(state);
      applySettingsToView(true, false);
      if (!dom.settingsDrawer.hidden) {
        renderSettingsBookmarkManager();
        renderCustomEnginesManager();
        renderWallpaperGallery();
      }
      return true;
    }

    await saveStateToHeliumDb(state);
    return false;
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast(t('toastStorageFull'));
    }
    saveStateToHeliumDb(state);
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STORAGE_KEY]: state }, () => {
        if (chrome.runtime && chrome.runtime.lastError) {
          // Ignore extension storage quota noise.
        }
      });
    }
  }

  function saveUploadedBlobToIdb(blob) {
    return runWallpaperStoreTx('readwrite', (store) => store.put(blob, IDB_UPLOAD_KEY));
  }

  async function deleteUploadedBlobFromIdb() {
    try {
      await runWallpaperStoreTx('readwrite', (store) => store.delete(IDB_UPLOAD_KEY));
    } catch {
      // Non-fatal cleanup when IndexedDB is unavailable.
    }
  }

  function loadLegacyUploadedBlob() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(LEGACY_IDB_NAME, 1);
      req.onupgradeneeded = (ev) => {
        // Abort if legacy DB does not exist yet so fresh profiles never spawn an empty DB.
        if (ev.oldVersion === 0) {
          ev.target.transaction.abort();
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('wallpapers')) {
          db.close();
          resolve(null);
          return;
        }
        const tx = db.transaction('wallpapers', 'readonly');
        const getReq = tx.objectStore('wallpapers').get(IDB_UPLOAD_KEY);
        getReq.onsuccess = () => {
          db.close();
          resolve(getReq.result || null);
        };
        getReq.onerror = () => {
          db.close();
          resolve(null);
        };
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    });
  }

  async function loadUploadedBlobFromIdb() {
    const primaryBlob = await runWallpaperStoreTx('readonly', (store) => store.get(IDB_UPLOAD_KEY));
    if (primaryBlob) return primaryBlob;
    const legacyBlob = await loadLegacyUploadedBlob();
    if (legacyBlob) {
      await saveUploadedBlobToIdb(legacyBlob).catch(() => {});
      return legacyBlob;
    }
    return null;
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async function dataUrlToBlob(dataUrl) {
    const res = await fetch(dataUrl);
    return await res.blob();
  }

  async function buildHeliumBackupPayload() {
    let customWallpaper = null;
    if (state.settings.wallpaperUrl === 'idb://custom_upload') {
      try {
        const blob = pendingUploadedBlob || (await loadUploadedBlobFromIdb());
        if (blob) {
          const dataUrl = await blobToDataUrl(blob);
          customWallpaper = {
            fileName: state.settings.uploadedFileName || 'wallpaper.webp',
            mimeType: blob.type || 'image/webp',
            dataUrl
          };
        }
      } catch {
        customWallpaper = null;
      }
    }

    return {
      app: APP_METADATA.name,
      author: APP_METADATA.author,
      version: APP_METADATA.version,
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      data: {
        settings: { ...state.settings },
        sites: [...(state.sites || [])],
        bookmarks: [...(state.bookmarks || [])],
        customEngines: [...(state.customEngines || [])],
        customWallpaper
      }
    };
  }

  async function exportHeliumDatabase() {
    dom.backupFeedback.hidden = true;
    const payload = await buildHeliumBackupPayload();
    const jsonString = JSON.stringify(payload, null, 2);
    const jsonBlob = new Blob([jsonString], { type: 'application/json' });
    const stamp = new Date().toISOString().slice(0, 10);
    const suggestedName = `newtab-for-helium-${stamp}.helium.json`;

    if (typeof window.showSaveFilePicker === 'function') {
      try {
        const fileHandle = await window.showSaveFilePicker({
          suggestedName,
          startIn: 'documents',
          types: [
            {
              description: 'Newtab for Helium Backup (.helium.json)',
              accept: {
                'application/json': ['.helium.json', '.json']
              }
            }
          ]
        });
        const writable = await fileHandle.createWritable();
        await writable.write(jsonBlob);
        await writable.close();
        dom.backupFeedback.hidden = false;
        dom.backupFeedback.textContent = t('backupExportedNote', { name: fileHandle.name || suggestedName });
        showToast(t('toastExportOk'));
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        // Fall through to standard anchor download if File System Access is blocked in current frame.
      }
    }

    const dlUrl = URL.createObjectURL(jsonBlob);
    const anchor = document.createElement('a');
    anchor.href = dlUrl;
    anchor.download = suggestedName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);

    dom.backupFeedback.hidden = false;
    dom.backupFeedback.textContent = t('backupExportedNote', { name: suggestedName });
    showToast(t('toastExportOk'));
  }

  async function applyImportedBackupText(rawText) {
    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    const body = parsed && typeof parsed === 'object' ? (parsed.data || parsed) : null;
    if (
      !body ||
      typeof body !== 'object' ||
      (!body.settings && !Array.isArray(body.sites) && !Array.isArray(body.bookmarks))
    ) {
      dom.backupFeedback.hidden = false;
      dom.backupFeedback.textContent = t('errImportInvalid');
      return;
    }

    const sanitized = sanitizeStatePayload(body);

    if (
      body.customWallpaper &&
      typeof body.customWallpaper.dataUrl === 'string' &&
      body.customWallpaper.dataUrl.startsWith('data:image/')
    ) {
      try {
        const restoredBlob = await dataUrlToBlob(body.customWallpaper.dataUrl);
        await saveUploadedBlobToIdb(restoredBlob);
        sanitized.settings.wallpaperUrl = 'idb://custom_upload';
        sanitized.settings.uploadedFileName = body.customWallpaper.fileName || sanitized.settings.uploadedFileName || 'wallpaper.webp';
        sanitized.settings.uploadedToken = sanitized.settings.uploadedToken || String(Date.now());
      } catch {
        // Keep fallback wallpaper if embedded Data URL cannot decode.
      }
    } else if (sanitized.settings.wallpaperUrl !== 'idb://custom_upload') {
      await deleteUploadedBlobFromIdb();
    }

    pendingUploadedBlob = null;
    state = sanitized;
    activeWallpaperCategory = state.settings.wallpaperCategory || 'offline';
    galleryBatchOffset = 0;
    savedSettingsSnapshot = JSON.stringify(state.settings);
    settingsDirty = false;
    persistState();

    applySettingsToView(true, false);
    renderSettingsBookmarkManager();
    renderCustomEnginesManager();
    renderWallpaperGallery();
    markSettingsDirtyState();

    dom.backupFeedback.hidden = false;
    dom.backupFeedback.textContent = t('backupImportedNote', {
      sites: state.sites.length,
      bookmarks: state.bookmarks.length
    });
    showToast(t('toastImportOk'));
  }

  async function triggerImportBackupDialog() {
    dom.backupFeedback.hidden = true;
    if (typeof window.showOpenFilePicker === 'function') {
      try {
        const [fileHandle] = await window.showOpenFilePicker({
          startIn: 'documents',
          multiple: false,
          types: [
            {
              description: 'Newtab for Helium Backup (.helium.json, .json)',
              accept: {
                'application/json': ['.helium.json', '.json']
              }
            }
          ]
        });
        if (fileHandle) {
          const file = await fileHandle.getFile();
          const text = await file.text();
          await applyImportedBackupText(text);
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    dom.importBackupFile.click();
  }

  function isSupportedImageCandidate(file) {
    if (!file || file.size === 0) return false;
    if (file.type) return file.type.startsWith('image/');
    return UPLOAD_IMAGE_EXT_RE.test(file.name || '');
  }

  function canvasToBlobAsync(canvas, mime, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob || null), mime, quality);
    });
  }

  /* Validates actual image decoding across all sizes and compresses large raster wallpapers to WebP */
  function prepareUploadedWallpaperBlob(file) {
    return new Promise((resolve, reject) => {
      if (!isSupportedImageCandidate(file)) {
        reject(new Error('ERR_UPLOAD_INVALID'));
        return;
      }
      if (file.size > UPLOAD_MAX_BYTES) {
        reject(new Error('ERR_UPLOAD_TOO_LARGE'));
        return;
      }

      const probeUrl = URL.createObjectURL(file);
      const img = new Image();
      const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');
      const isPreservedGif = file.type === 'image/gif' && file.size <= MAX_GIF_PRESERVE_BYTES;

      img.onload = async () => {
        URL.revokeObjectURL(probeUrl);
        if (!isSvg && (img.naturalWidth <= 0 || img.naturalHeight <= 0)) {
          reject(new Error('ERR_UPLOAD_INVALID'));
          return;
        }
        if (isSvg || isPreservedGif || file.size <= IMAGE_COMPRESS_THRESHOLD_BYTES) {
          resolve(file);
          return;
        }

        const maxW = 2560;
        const maxH = 1440;
        const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
        const width = Math.max(1, Math.round(img.naturalWidth * ratio));
        const height = Math.max(1, Math.round(img.naturalHeight * ratio));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const webpBlob = await canvasToBlobAsync(canvas, 'image/webp', 0.86);
        if (webpBlob) {
          resolve(webpBlob);
          return;
        }
        const jpegBlob = await canvasToBlobAsync(canvas, 'image/jpeg', 0.88);
        if (jpegBlob) {
          resolve(jpegBlob);
          return;
        }
        reject(new Error('ERR_UPLOAD_INVALID'));
      };

      img.onerror = () => {
        URL.revokeObjectURL(probeUrl);
        reject(new Error('ERR_UPLOAD_INVALID'));
      };

      img.src = probeUrl;
    });
  }

  function revokeActiveUploadedBlob() {
    if (activeUploadedBlobUrl) {
      URL.revokeObjectURL(activeUploadedBlobUrl);
      activeUploadedBlobUrl = '';
    }
  }

  function syncUploadedFileInfoUi() {
    if (!dom.uploadedFileInfo) return;
    if (state.settings.wallpaperUrl === 'idb://custom_upload' && state.settings.uploadedFileName) {
      const key = pendingUploadedBlob ? 'uploadedPending' : 'uploadedActive';
      dom.uploadedFileInfo.textContent = t(key, { name: state.settings.uploadedFileName });
    } else {
      dom.uploadedFileInfo.textContent = t('uploadHint');
    }
  }

  function clearUploadMetaState() {
    pendingUploadedBlob = null;
    state.settings.uploadedFileName = '';
    state.settings.uploadedToken = '';
    syncUploadedFileInfoUi();
  }

  async function syncIdbWallpaperOnCommit() {
    if (state.settings.wallpaperUrl === 'idb://custom_upload') {
      if (pendingUploadedBlob) {
        await saveUploadedBlobToIdb(pendingUploadedBlob);
        pendingUploadedBlob = null;
      }
    } else {
      pendingUploadedBlob = null;
      await deleteUploadedBlobFromIdb();
    }
    syncUploadedFileInfoUi();
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getAnimDuration() {
    return prefersReducedMotion() ? 0 : (Number(state.settings.animSpeed) || 380);
  }

  /* Startup Entrance Animation: runs on leaf elements only, cleans up immediately after completion */
  function playStartupAnimation() {
    clearTimeout(startupTimer);
    dom.body.removeAttribute('data-entering');
    const mode = state.settings.startupAnim || 'scale';
    if (mode === 'none' || prefersReducedMotion()) return;

    void dom.body.offsetWidth;
    dom.body.setAttribute('data-entering', mode);
    const totalMs = Math.round(getAnimDuration() * 1.5) + 60;
    startupTimer = setTimeout(() => {
      dom.body.removeAttribute('data-entering');
    }, totalMs);
  }

  /* Smooth animated enable/disable section transition with timer tracking so rapid clicks never race */
  function animateSectionToggle(el, shouldShow) {
    if (!el) return;
    const prev = sectionAnimState.get(el);
    if (prev && prev.timer) {
      clearTimeout(prev.timer);
    }

    const dur = Math.round(getAnimDuration() * 0.72);
    if (dur === 0) {
      el.style.cssText = '';
      el.hidden = !shouldShow;
      sectionAnimState.set(el, { state: shouldShow ? 'shown' : 'hidden', timer: null });
      return;
    }

    if (shouldShow) {
      if (!el.hidden && (!prev || prev.state !== 'hiding')) return;
      el.hidden = false;
      el.style.transition = 'none';
      el.style.overflow = 'hidden';
      el.style.height = 'auto';
      const targetH = el.scrollHeight;
      el.style.height = '0px';
      el.style.opacity = '0';
      el.style.transform = 'scale(0.96) translateY(-6px)';
      void el.offsetHeight;
      el.style.transition = `height ${dur}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${dur}ms ease-out, transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.height = `${targetH}px`;
      el.style.opacity = '1';
      el.style.transform = 'none';

      const timer = setTimeout(() => {
        el.style.cssText = '';
        sectionAnimState.set(el, { state: 'shown', timer: null });
      }, dur + 25);
      sectionAnimState.set(el, { state: 'showing', timer });
    } else {
      if (el.hidden || (prev && prev.state === 'hiding')) return;
      const startH = el.offsetHeight;
      el.style.transition = 'none';
      el.style.overflow = 'hidden';
      el.style.height = `${startH}px`;
      el.style.opacity = '1';
      el.style.transform = 'none';
      void el.offsetHeight;
      el.style.transition = `height ${dur}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${Math.round(dur * 0.8)}ms ease-out, transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.height = '0px';
      el.style.opacity = '0';
      el.style.transform = 'scale(0.96) translateY(-6px)';

      const timer = setTimeout(() => {
        el.hidden = true;
        el.style.cssText = '';
        sectionAnimState.set(el, { state: 'hidden', timer: null });
      }, dur + 25);
      sectionAnimState.set(el, { state: 'hiding', timer });
    }
  }

  function animateOpenOverlay(el, backdropEl) {
    if (backdropEl) {
      backdropEl.hidden = false;
      void backdropEl.offsetWidth;
      backdropEl.classList.add('is-open');
    }
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('is-open');
  }

  function animateCloseOverlay(el, backdropEl, onClosed) {
    el.classList.remove('is-open');
    if (backdropEl) backdropEl.classList.remove('is-open');
    const delay = Math.round(getAnimDuration() * 0.7);
    setTimeout(() => {
      if (!el.classList.contains('is-open')) {
        el.hidden = true;
        if (backdropEl) backdropEl.hidden = true;
        if (onClosed) onClosed();
      }
    }, delay);
  }

  /* Bilingual DOM synchronization (ID | EN) */
  function applyTranslations() {
    const lang = state.settings.lang === 'en' ? 'en' : 'id';
    dom.html.setAttribute('lang', lang);

    document.querySelectorAll('[data-setting-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.settingLang === lang));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        const val = t(key);
        el.setAttribute('aria-label', val);
        if (el.hasAttribute('title')) el.setAttribute('title', val);
      }
    });

    syncUploadedFileInfoUi();

    const inheritOption = dom.sitePaddingSelect.querySelector('option[value="inherit"]');
    if (inheritOption) {
      const styleNames = {
        glass: 'Glass',
        surface: 'Surface',
        minimal: t('optNoBox')
      };
      inheritOption.textContent = t('inheritPadFmt', { style: styleNames[state.settings.paddingStyle] || 'Glass' });
    }

    const addLabelEl = dom.shortcutsGrid.querySelector('.shortcut-item--add .tile-label');
    if (addLabelEl) addLabelEl.textContent = t('addTileLabel');

    markSettingsDirtyState();
    renderSearchEngineTrigger();
    tickClock();
  }

  function extractDomain(urlStr) {
    try {
      const probe = (urlStr || '').replace(/%s|\{query\}/gi, 'test');
      return new URL(probe).hostname.replace(/^www\./i, '');
    } catch {
      return '';
    }
  }

  function svgToDataUri(svgMarkup) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  }

  /* Authentic product-specific vector icons for subdomain/path apps that otherwise collapse to generic root favicons */
  const PRODUCT_ICON_SVGS = {
    gmail: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#4285F4" d="M6 14.5V36a4 4 0 0 0 4 4h5V21.2L6 14.5Z"/>' +
        '<path fill="#34A853" d="M42 14.5 33 21.2V40h5a4 4 0 0 0 4-4V14.5Z"/>' +
        '<path fill="#C5221F" d="M6 12.8v1.7l9 6.7V10.4l-2.6-1.9A4 4 0 0 0 6 11.7v1.1Z"/>' +
        '<path fill="#FBBC04" d="M33 10.4v10.8l9-6.7v-2.8a4 4 0 0 0-6.4-3.2L33 10.4Z"/>' +
        '<polygon fill="#EA4335" points="15,10.4 24,17.1 33,10.4 33,21.2 24,27.9 15,21.2"/>' +
      '</svg>'
    ),
    gdrive: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -6 95.3 90">' +
        '<path fill="#0066DA" d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z"/>' +
        '<path fill="#00AC47" d="M43.65 25 29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3L1.2 48.5A9.06 9.06 0 0 0 0 53h27.5z"/>' +
        '<path fill="#EA4335" d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z"/>' +
        '<path fill="#00832D" d="M43.65 25 57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"/>' +
        '<path fill="#2684FC" d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"/>' +
        '<path fill="#FFBA00" d="M73.4 26.5 60.7 4.5c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z"/>' +
      '</svg>'
    ),
    gdocs: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#4285F4" d="M12 4h16l10 10v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/>' +
        '<path fill="#A1C2FA" d="M28 4v10h10L28 4Z"/>' +
        '<path fill="#FFF" d="M15 22h18v2.6H15zm0 5.5h18v2.6H15zm0 5.5h12v2.6H15z"/>' +
      '</svg>'
    ),
    gsheets: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#0F9D58" d="M12 4h16l10 10v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/>' +
        '<path fill="#87CEAC" d="M28 4v10h10L28 4Z"/>' +
        '<path fill="#FFF" d="M14.5 21h19v14h-19v-14Zm2.5 2.5v3.3h5.8v-3.3H17Zm8.2 0v3.3H31v-3.3h-5.8ZM17 29.2v3.3h5.8v-3.3H17Zm8.2 0v3.3H31v-3.3h-5.8Z"/>' +
      '</svg>'
    ),
    gslides: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#F4B400" d="M12 4h16l10 10v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/>' +
        '<path fill="#FDE293" d="M28 4v10h10L28 4Z"/>' +
        '<rect x="14" y="21" width="20" height="13" rx="1.6" fill="none" stroke="#FFF" stroke-width="2.8"/>' +
      '</svg>'
    ),
    gforms: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#7248B9" d="M12 4h16l10 10v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/>' +
        '<path fill="#C6B3E6" d="M28 4v10h10L28 4Z"/>' +
        '<circle cx="16.5" cy="23" r="1.7" fill="#FFF"/><rect x="20.5" y="21.7" width="12.5" height="2.6" fill="#FFF"/>' +
        '<circle cx="16.5" cy="28.5" r="1.7" fill="#FFF"/><rect x="20.5" y="27.2" width="12.5" height="2.6" fill="#FFF"/>' +
        '<circle cx="16.5" cy="34" r="1.7" fill="#FFF"/><rect x="20.5" y="32.7" width="12.5" height="2.6" fill="#FFF"/>' +
      '</svg>'
    ),
    gcalendar: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#4285F4" d="M11 6h21v9H15v17H6V11a5 5 0 0 1 5-5Z"/>' +
        '<path fill="#FBBC04" d="M32 6h5a5 5 0 0 1 5 5v21h-9V15h-1V6Z"/>' +
        '<path fill="#34A853" d="M6 32h9v10h-4a5 5 0 0 1-5-5v-5Zm9 1h18v9H15v-9Z"/>' +
        '<path fill="#EA4335" d="M33 32h9l-9 10V32Z"/>' +
        '<rect x="15" y="15" width="18" height="18" fill="#FFF"/>' +
        '<path fill="#1A73E8" d="M20.3 27.9c-1.6 0-2.8-.9-3.1-2.2l1.9-.8c.2.7.6 1.2 1.3 1.2.8 0 1.3-.5 1.3-1.2s-.5-1.2-1.4-1.2h-.8v-1.7h.7c.7 0 1.2-.4 1.2-1.1 0-.6-.5-1-1.1-1-.6 0-1.1.4-1.2 1l-1.9-.8c.3-1.2 1.4-2 3.1-2 1.8 0 3.1 1 3.1 2.5 0 1-.5 1.8-1.3 2.1v.1c1 .3 1.6 1.2 1.6 2.3 0 1.7-1.5 2.8-3.4 2.8Zm7.3-.2v-6.9l-1.8 1.2-1-1.5 3.1-2.2h1.8v9.4h-2.1Z"/>' +
      '</svg>'
    ),
    gmeet: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#00832D" d="M27 24l6.5 6.8V17.2L27 24Z"/>' +
        '<path fill="#0066DA" d="M6 32v4a4 4 0 0 0 4 4h6v-8H6Z"/>' +
        '<path fill="#E94235" d="M16 8H10a4 4 0 0 0-4 4v4l10 0V8Z"/>' +
        '<rect x="6" y="16" width="10" height="16" fill="#2684FC"/>' +
        '<path fill="#00AC47" d="M33.5 17.2 41 11.1A2 2 0 0 1 44.2 12.7v22.6a2 2 0 0 1-3.2 1.6l-7.5-6.1V17.2Z"/>' +
        '<path fill="#FFBA00" d="M30 8H16v16h11l6.5-6.8V11.5A3.5 3.5 0 0 0 30 8Z"/>' +
        '<path fill="#00AC47" d="M16 24v16h14a3.5 3.5 0 0 0 3.5-3.5v-5.7L27 24H16Z"/>' +
      '</svg>'
    ),
    gmaps: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#EA4335" d="M24 4c-5.4 0-10.1 2.8-12.7 7.1L20 21.4 28.4 5A14.4 14.4 0 0 0 24 4Z"/>' +
        '<path fill="#4285F4" d="M28.4 5 11.3 11.1A14.6 14.6 0 0 0 9.4 18.4c0 3.6 1.2 6.6 3.3 9.4l15.7-18.6c1.9-1.9 3.6-2.9 0-4.2Z"/>' +
        '<path fill="#FBBC04" d="M12.7 27.8c2.2 2.9 4.9 5.9 7.3 9.5l15.9-18.9c0-5.4-2.9-10.4-7.5-13.4L12.7 27.8Z"/>' +
        '<path fill="#34A853" d="M35.9 18.4 20 37.3c1.6 2.5 2.9 5 3.4 6.3a.7.7 0 0 0 1.3 0c1.9-4.9 13.9-16.4 13.9-25.2h-2.7Z"/>' +
        '<circle cx="24" cy="18.4" r="5.4" fill="#FFF"/>' +
      '</svg>'
    ),
    gphotos: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#FBBC04" d="M14 13a10 10 0 0 1 10 10v1H5a1 1 0 0 1-1-1 10 10 0 0 1 10-10Z"/>' +
        '<path fill="#EA4335" d="M35 14a10 10 0 0 1-10 10h-1V5a1 1 0 0 1 1-1 10 10 0 0 1 10 10Z"/>' +
        '<path fill="#4285F4" d="M34 35a10 10 0 0 1-10-10v-1h19a1 1 0 0 1 1 1 10 10 0 0 1-10 10Z"/>' +
        '<path fill="#34A853" d="M13 34a10 10 0 0 1 10-10h1v19a1 1 0 0 1-1 1 10 10 0 0 1-10-10Z"/>' +
      '</svg>'
    ),
    gkeep: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<path fill="#FBBC04" d="M12 4h16l10 10v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/>' +
        '<path fill="#FDE293" d="M28 4v10h10L28 4Z"/>' +
        '<path fill="#FFF" d="M24 18a6.5 6.5 0 0 0-4 11.6V33h8v-3.4A6.5 6.5 0 0 0 24 18Zm-3 17h6v2.2h-6V35Z"/>' +
      '</svg>'
    ),
    gemini: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<defs><linearGradient id="gm" x1="6" y1="42" x2="42" y2="6" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#1C7EFF"/><stop offset="0.52" stop-color="#9B72CB"/><stop offset="1" stop-color="#D96570"/>' +
        '</linearGradient></defs>' +
        '<path fill="url(#gm)" d="M24 4c1.3 10.6 9.4 18.7 20 20-10.6 1.3-18.7 9.4-20 20-1.3-10.6-9.4-18.7-20-20 10.6-1.3 18.7-9.4 20-20Z"/>' +
      '</svg>'
    ),
    ytmusic: svgToDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' +
        '<circle cx="24" cy="24" r="20" fill="#FF0000"/>' +
        '<circle cx="24" cy="24" r="11.5" fill="none" stroke="#FFF" stroke-width="2.2"/>' +
        '<polygon fill="#FFF" points="21,18.5 30,24 21,29.5"/>' +
      '</svg>'
    )
  };

  function resolveKnownProductApp(urlStr) {
    try {
      const probe = (urlStr || '').replace(/%s|\{query\}/gi, 'test');
      const withProto = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(probe) ? probe : `https://${probe}`;
      const parsed = new URL(withProto);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      const path = parsed.pathname.toLowerCase();

      if (host === 'mail.google.com' || host === 'gmail.com' || (host === 'google.com' && path.startsWith('/gmail'))) {
        return { title: 'Gmail', icon: PRODUCT_ICON_SVGS.gmail };
      }
      if (host === 'drive.google.com' || (host === 'google.com' && path.startsWith('/drive'))) {
        return { title: 'Google Drive', icon: PRODUCT_ICON_SVGS.gdrive };
      }
      if (host === 'docs.google.com') {
        if (path.startsWith('/spreadsheets')) return { title: 'Google Sheets', icon: PRODUCT_ICON_SVGS.gsheets };
        if (path.startsWith('/presentation')) return { title: 'Google Slides', icon: PRODUCT_ICON_SVGS.gslides };
        if (path.startsWith('/forms')) return { title: 'Google Forms', icon: PRODUCT_ICON_SVGS.gforms };
        return { title: 'Google Docs', icon: PRODUCT_ICON_SVGS.gdocs };
      }
      if (host === 'sheets.google.com') return { title: 'Google Sheets', icon: PRODUCT_ICON_SVGS.gsheets };
      if (host === 'slides.google.com') return { title: 'Google Slides', icon: PRODUCT_ICON_SVGS.gslides };
      if (host === 'forms.google.com' || host === 'forms.gle') return { title: 'Google Forms', icon: PRODUCT_ICON_SVGS.gforms };
      if (host === 'calendar.google.com' || (host === 'google.com' && path.startsWith('/calendar'))) {
        return { title: 'Google Calendar', icon: PRODUCT_ICON_SVGS.gcalendar };
      }
      if (host === 'meet.google.com') return { title: 'Google Meet', icon: PRODUCT_ICON_SVGS.gmeet };
      if (host === 'maps.google.com' || (host.endsWith('google.com') && path.startsWith('/maps'))) {
        return { title: 'Google Maps', icon: PRODUCT_ICON_SVGS.gmaps };
      }
      if (host === 'photos.google.com') return { title: 'Google Photos', icon: PRODUCT_ICON_SVGS.gphotos };
      if (host === 'keep.google.com') return { title: 'Google Keep', icon: PRODUCT_ICON_SVGS.gkeep };
      if (host === 'gemini.google.com') return { title: 'Gemini', icon: PRODUCT_ICON_SVGS.gemini };
      if (host === 'music.youtube.com') return { title: 'YouTube Music', icon: PRODUCT_ICON_SVGS.ytmusic };
    } catch {
      // Ignore unparseable URLs.
    }
    return null;
  }

  function deriveSiteTitle(urlStr) {
    const known = resolveKnownProductApp(urlStr);
    if (known && known.title) return known.title;
    const domain = extractDomain(urlStr);
    if (!domain) return 'Website';
    const parts = domain.split('.');
    const root = (parts.length > 2 && ['mail', 'app', 'web', 'my', 'portal'].includes(parts[0]))
      ? parts[1]
      : parts[0];
    return root.charAt(0).toUpperCase() + root.slice(1);
  }

  function getMonogram(name, urlStr) {
    const clean = (name || deriveSiteTitle(urlStr) || 'W').trim();
    return clean.charAt(0).toUpperCase() || 'W';
  }

  function buildFaviconCandidates(urlStr, customIcon) {
    const list = [];
    if (customIcon && customIcon.trim()) {
      list.push(customIcon.trim());
    }
    const known = resolveKnownProductApp(urlStr);
    if (known && known.icon) {
      list.push(known.icon);
    }
    const domain = extractDomain(urlStr);
    if (domain) {
      const probe = (urlStr || '').replace(/%s|\{query\}/gi, 'test');
      const fullProbe = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(probe) ? probe : `https://${probe}`;
      list.push(`https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(fullProbe)}`);
      list.push(`https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`);
      try {
        const origin = new URL(fullProbe).origin;
        list.push(`${origin}/favicon.ico`);
      } catch {
        // Ignore invalid origin fallback.
      }
    }
    return list.filter((u) => !failedIconUrls.has(u));
  }

  let iconAttachSeq = 0;

  function attachIconWithFallback(imgEl, fallbackEl, candidates, onResolved) {
    const reqToken = String(++iconAttachSeq);
    imgEl.dataset.iconReqId = reqToken;
    let idx = 0;

    function tryNext() {
      if (imgEl.dataset.iconReqId !== reqToken) return;
      if (idx >= candidates.length) {
        imgEl.hidden = true;
        if (fallbackEl) fallbackEl.hidden = false;
        if (onResolved) onResolved(false);
        return;
      }
      const candidate = candidates[idx++];
      imgEl.onload = () => {
        if (imgEl.dataset.iconReqId !== reqToken) return;
        const isSvgData = candidate.startsWith('data:image/svg+xml');
        if (!isSvgData && imgEl.naturalWidth === 0) {
          failedIconUrls.add(candidate);
          tryNext();
          return;
        }
        imgEl.hidden = false;
        if (fallbackEl) fallbackEl.hidden = true;
        if (onResolved) onResolved(true);
      };
      imgEl.onerror = () => {
        if (imgEl.dataset.iconReqId !== reqToken) return;
        failedIconUrls.add(candidate);
        tryNext();
      };
      imgEl.src = candidate;
    }
    tryNext();
  }

  /* Realtime local clock & date widget (pauses when tab is hidden to save CPU) */
  function formatTimezoneLabel(locale) {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const shortParts = new Intl.DateTimeFormat(locale, { timeZoneName: 'short' }).formatToParts(new Date());
      const tzShort = (shortParts.find((p) => p.type === 'timeZoneName') || {}).value || '';
      if (tz) {
        const city = tz.split('/').pop().replace(/_/g, ' ');
        return tzShort ? `${city} (${tzShort})` : city;
      }
      return tzShort || 'Local';
    } catch {
      return 'Local';
    }
  }

  function tickClock() {
    clearTimeout(clockTimer);
    if (!state.settings.showClock || document.hidden) return;

    const now = new Date();
    const s = state.settings;
    const navLocale = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : 'en-US';
    const locale = s.lang === 'en' ? (/^id\b/i.test(navLocale) ? 'en-US' : navLocale) : 'id-ID';
    try {
      const timeFmt = new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: s.clockSeconds ? '2-digit' : undefined,
        hour12: !s.clock24h
      });
      const dateFmt = new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      dom.clockTime.textContent = timeFmt.format(now).replace(/\./g, ':');
      dom.clockDate.textContent = dateFmt.format(now);
      dom.clockZone.textContent = formatTimezoneLabel(locale);
    } catch {
      dom.clockTime.textContent = now.toLocaleTimeString();
      dom.clockDate.textContent = now.toLocaleDateString();
    }

    const delay = 1000 - (Date.now() % 1000);
    clockTimer = setTimeout(tickClock, delay);
  }

  function syncCssVariables() {
    const s = state.settings;
    const st = dom.html.style;

    dom.html.setAttribute('data-theme', s.theme);
    dom.html.setAttribute('data-glass-tint', s.glassTint || 'dark');
    dom.html.setAttribute('data-font', s.font);

    st.setProperty('--anim-speed', `${Number(s.animSpeed) || 380}ms`);

    st.setProperty('--glass-blur', `${Number(s.glassBlur) ?? 22}px`);
    st.setProperty('--glass-alpha', ((Number(s.glassOpacity) ?? 30) / 100).toFixed(2));
    st.setProperty('--glass-saturate', `${Number(s.glassSaturate) || 165}%`);
    st.setProperty('--glass-border-alpha', ((Number(s.glassBorder) ?? 28) / 100).toFixed(2));

    st.setProperty('--clock-size', `${Number(s.clockSize) || 52}px`);

    st.setProperty('--search-width', `${Number(s.searchWidth) || 460}px`);
    st.setProperty('--search-height', `${Number(s.searchHeight) || 44}px`);
    st.setProperty('--search-pad', `${Number(s.searchPad) ?? 5}px`);
    st.setProperty('--search-radius', `${Number(s.searchRadius) ?? 28}px`);

    st.setProperty('--bm-height', `${Number(s.bookmarkHeight) || 34}px`);
    st.setProperty('--bm-pad', `${Number(s.bookmarkPad) ?? 10}px`);
    st.setProperty('--bm-radius', `${Number(s.bookmarkRadius) ?? 24}px`);
    st.setProperty('--bm-font', `${Number(s.bookmarkFont) || 12}px`);

    st.setProperty('--tile-gap', `${Number(s.iconGap) ?? 16}px`);
    st.setProperty('--tile-pad', `${Number(s.iconPadding) ?? 10}px`);
    st.setProperty('--tile-icon-size', `${Number(s.iconSize) || 26}px`);
    st.setProperty('--tile-radius', `${Number(s.iconRadius) ?? 14}px`);

    st.setProperty('--wallpaper-dim', ((Number(s.wallpaperDim) ?? 34) / 100).toFixed(2));

    dom.body.setAttribute('data-hide-labels', String(!s.showSiteLabels));
  }

  function getRangeControls() {
    return [
      { el: dom.animSpeedRange, out: dom.animSpeedOutput, key: 'animSpeed', unit: ' ms' },
      { el: dom.glassBlurRange, out: dom.glassBlurOutput, key: 'glassBlur', unit: ' px' },
      { el: dom.glassOpacityRange, out: dom.glassOpacityOutput, key: 'glassOpacity', unit: '%' },
      { el: dom.glassSaturateRange, out: dom.glassSaturateOutput, key: 'glassSaturate', unit: '%' },
      { el: dom.glassBorderRange, out: dom.glassBorderOutput, key: 'glassBorder', unit: '%' },
      { el: dom.clockSizeRange, out: dom.clockSizeOutput, key: 'clockSize', unit: ' px' },
      { el: dom.searchWidthRange, out: dom.searchWidthOutput, key: 'searchWidth', unit: ' px' },
      { el: dom.searchHeightRange, out: dom.searchHeightOutput, key: 'searchHeight', unit: ' px' },
      { el: dom.searchPadRange, out: dom.searchPadOutput, key: 'searchPad', unit: ' px' },
      { el: dom.searchRadiusRange, out: dom.searchRadiusOutput, key: 'searchRadius', unit: ' px' },
      { el: dom.bookmarkHeightRange, out: dom.bookmarkHeightOutput, key: 'bookmarkHeight', unit: ' px', onAfterInput: hideBookmarkLiquidHighlight },
      { el: dom.bookmarkPadRange, out: dom.bookmarkPadOutput, key: 'bookmarkPad', unit: ' px', onAfterInput: hideBookmarkLiquidHighlight },
      { el: dom.bookmarkRadiusRange, out: dom.bookmarkRadiusOutput, key: 'bookmarkRadius', unit: ' px' },
      { el: dom.bookmarkFontRange, out: dom.bookmarkFontOutput, key: 'bookmarkFont', unit: ' px', onAfterInput: hideBookmarkLiquidHighlight },
      { el: dom.iconGapRange, out: dom.iconGapOutput, key: 'iconGap', unit: ' px' },
      { el: dom.iconPaddingRange, out: dom.iconPaddingOutput, key: 'iconPadding', unit: ' px' },
      { el: dom.iconSizeRange, out: dom.iconSizeOutput, key: 'iconSize', unit: ' px', onAfterInput: renderShortcuts },
      { el: dom.iconRadiusRange, out: dom.iconRadiusOutput, key: 'iconRadius', unit: ' px' },
      { el: dom.wallpaperDimRange, out: dom.wallpaperDimOutput, key: 'wallpaperDim', unit: '%' }
    ];
  }

  function applySettingsToView(updateWallpaper = false, animateToggles = false) {
    const s = state.settings;
    syncCssVariables();

    document.querySelectorAll('[data-setting-theme]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.settingTheme === s.theme));
    });
    document.querySelectorAll('[data-setting-tint]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.settingTint === (s.glassTint || 'dark')));
    });
    document.querySelectorAll('[data-setting-pad]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.settingPad === s.paddingStyle));
    });

    dom.startupAnimSelect.value = s.startupAnim || 'scale';

    if (animateToggles) {
      animateSectionToggle(dom.glassCompositionPanel, s.theme === 'glass');
    } else {
      dom.glassCompositionPanel.hidden = s.theme !== 'glass';
    }

    getRangeControls().forEach(({ el, out, key, unit }) => {
      const val = s[key];
      el.value = String(val);
      out.textContent = `${val}${unit}`;
    });

    dom.fontSelect.value = s.font;

    dom.toggleClock.checked = Boolean(s.showClock);
    dom.quickToggleClock.checked = Boolean(s.showClock);
    dom.toggleClock24h.checked = Boolean(s.clock24h);
    dom.toggleClockSeconds.checked = Boolean(s.clockSeconds);
    dom.quickToggleSeconds.checked = Boolean(s.clockSeconds);

    dom.toggleSearchPreview.checked = Boolean(s.showSearch);
    dom.quickToggleSearch.checked = Boolean(s.showSearch);
    dom.toggleBookmarks.checked = Boolean(s.showBookmarks);
    dom.quickToggleBookmarks.checked = Boolean(s.showBookmarks);

    dom.searchAnimSelect.value = s.searchBorderAnim || 'always';
    dom.searchForm.setAttribute('data-border-anim', s.searchBorderAnim || 'always');

    dom.bookmarkPositionSelect.value = s.bookmarkPosition;
    dom.bookmarkDisplaySelect.value = s.bookmarkDisplay || 'both';

    dom.toggleSiteLabels.checked = Boolean(s.showSiteLabels);
    if (dom.autoHoverHint) {
      dom.autoHoverHint.hidden = Boolean(s.showSiteLabels);
    }
    dom.toggleAddTile.checked = Boolean(s.showAddTile);

    if (animateToggles) {
      animateSectionToggle(dom.clockWidget, Boolean(s.showClock));
      animateSectionToggle(dom.searchSection, Boolean(s.showSearch));
    } else {
      dom.clockWidget.hidden = !s.showClock;
      dom.searchSection.hidden = !s.showSearch;
    }

    if (s.showClock) tickClock();
    else clearTimeout(clockTimer);

    applyBookmarkPlacement(animateToggles);
    renderBookmarks();
    renderShortcuts();
    applyTranslations();

    if (updateWallpaper) {
      restoreOrApplyWallpaper(false);
    }
  }

  function markSettingsDirtyState() {
    const currentSnapshot = JSON.stringify(state.settings);
    settingsDirty = currentSnapshot !== savedSettingsSnapshot;
    if (settingsDirty) {
      dom.unsavedIndicator.textContent = t('unsavedDirty');
      dom.unsavedIndicator.setAttribute('data-dirty', 'true');
    } else {
      dom.unsavedIndicator.textContent = t('savedClean');
      dom.unsavedIndicator.removeAttribute('data-dirty');
    }
  }

  function commitImmediateSettingChange() {
    savedSettingsSnapshot = JSON.stringify(state.settings);
    settingsDirty = false;
    persistState();
    markSettingsDirtyState();
  }

  /* Floating Bookmark Navbar */
  function applyBookmarkPlacement(animate = false) {
    const s = state.settings;
    const targetHost = s.bookmarkPosition === 'above-icons' ? dom.inlineBookmarkHost : dom.topBookmarkHost;
    const otherHost = s.bookmarkPosition === 'above-icons' ? dom.topBookmarkHost : dom.inlineBookmarkHost;

    otherHost.style.cssText = '';
    otherHost.hidden = true;
    if (dom.bookmarkBar.parentElement !== targetHost) {
      targetHost.appendChild(dom.bookmarkBar);
    }

    if (animate) {
      animateSectionToggle(targetHost, Boolean(s.showBookmarks));
    } else {
      targetHost.hidden = !s.showBookmarks;
    }
  }

  function moveBookmarkLiquidHighlight(itemEl) {
    if (!itemEl || !dom.bookmarkLiquidBg || !dom.bookmarkPill) return;
    const pillRect = dom.bookmarkPill.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    const x = itemRect.left - pillRect.left - dom.bookmarkPill.clientLeft;
    const y = itemRect.top - pillRect.top - dom.bookmarkPill.clientTop;
    dom.bookmarkLiquidBg.style.width = `${itemRect.width}px`;
    dom.bookmarkLiquidBg.style.height = `${itemRect.height}px`;
    dom.bookmarkLiquidBg.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    dom.bookmarkLiquidBg.style.opacity = '1';
  }

  function hideBookmarkLiquidHighlight() {
    if (dom.bookmarkLiquidBg) {
      dom.bookmarkLiquidBg.style.opacity = '0';
    }
  }

  function renderBookmarks() {
    dom.bookmarkList.innerHTML = '';
    const list = state.bookmarks || [];
    const displayMode = state.settings.bookmarkDisplay || 'both';
    dom.bookmarkEmpty.hidden = list.length > 0;
    hideBookmarkLiquidHighlight();

    list.forEach((bm) => {
      const li = document.createElement('li');
      li.className = 'bookmark-item';
      li.dataset.bookmarkId = bm.id;

      const link = document.createElement('a');
      link.className = 'bookmark-link';
      link.href = bm.url;
      link.title = `${bm.title} (${bm.url})`;
      link.setAttribute('aria-label', bm.title);

      if (displayMode !== 'text') {
        const icon = document.createElement('img');
        icon.className = 'bookmark-favicon';
        icon.width = 15;
        icon.height = 15;
        icon.alt = '';
        attachIconWithFallback(icon, null, buildFaviconCandidates(bm.url, ''));
        link.appendChild(icon);
      }

      if (displayMode !== 'icon') {
        const span = document.createElement('span');
        span.className = 'bookmark-link__title';
        span.textContent = bm.title;
        link.appendChild(span);
      }

      li.addEventListener('mouseenter', () => moveBookmarkLiquidHighlight(li));
      li.addEventListener('focusin', () => moveBookmarkLiquidHighlight(li));

      li.appendChild(link);
      dom.bookmarkList.appendChild(li);
    });
  }

  function createManagerRowElement({ title, subtitle, iconUrl, onEdit, onDelete }) {
    const li = document.createElement('li');
    li.className = 'manager-row';

    const info = document.createElement('div');
    info.className = 'manager-row__info';

    const icon = document.createElement('img');
    icon.className = 'manager-row__icon';
    icon.width = 16;
    icon.height = 16;
    icon.alt = '';
    attachIconWithFallback(icon, null, buildFaviconCandidates(iconUrl, ''));

    const textWrap = document.createElement('div');
    textWrap.className = 'manager-row__text';

    const titleEl = document.createElement('span');
    titleEl.className = 'manager-row__title';
    titleEl.textContent = title;

    const subEl = document.createElement('span');
    subEl.className = 'manager-row__sub';
    subEl.textContent = subtitle;

    textWrap.appendChild(titleEl);
    textWrap.appendChild(subEl);
    info.appendChild(icon);
    info.appendChild(textWrap);

    const actions = document.createElement('div');
    actions.className = 'manager-row__actions';

    if (onEdit) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'manager-icon-btn';
      editBtn.setAttribute('aria-label', `Edit ${title}`);
      editBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>';
      editBtn.addEventListener('click', () => onEdit(editBtn));
      actions.appendChild(editBtn);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'manager-icon-btn manager-icon-btn--danger';
    delBtn.setAttribute('aria-label', `${t('btnDelete')} ${title}`);
    delBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
    delBtn.addEventListener('click', onDelete);
    actions.appendChild(delBtn);

    li.appendChild(info);
    li.appendChild(actions);
    return li;
  }

  function renderSettingsBookmarkManager() {
    dom.settingsBookmarkList.innerHTML = '';
    const list = state.bookmarks || [];
    dom.settingsBookmarkEmpty.hidden = list.length > 0;

    list.forEach((bm) => {
      dom.settingsBookmarkList.appendChild(
        createManagerRowElement({
          title: bm.title,
          subtitle: extractDomain(bm.url) || bm.url,
          iconUrl: bm.url,
          onEdit: (btn) => openBookmarkModal(bm, btn),
          onDelete: () => deleteBookmarkById(bm.id)
        })
      );
    });
  }

  function deleteBookmarkById(bmId) {
    const target = state.bookmarks.find((b) => b.id === bmId);
    state.bookmarks = state.bookmarks.filter((b) => b.id !== bmId);
    persistState();
    renderBookmarks();
    renderSettingsBookmarkManager();
    if (target) showToast(t('toastBmDeleted', { name: target.title }));
  }

  function importBrowserBookmarks({ replaceWhenEmpty = false, notify = false } = {}) {
    if (typeof chrome === 'undefined' || !chrome.bookmarks || !chrome.bookmarks.getTree) {
      return;
    }
    chrome.bookmarks.getTree((nodes) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      if (!Array.isArray(nodes) || !nodes.length) return;
      if (replaceWhenEmpty && state.bookmarks.length > 0) return;

      const rootChildren = Array.isArray(nodes[0] && nodes[0].children) ? nodes[0].children : nodes;
      const barNodes = rootChildren.filter(
        (n) => n && (n.id === '1' || /bookmark/i.test(n.title || ''))
      );
      const otherNodes = rootChildren.filter((n) => !barNodes.includes(n));
      const orderedRoots = [...barNodes, ...otherNodes];

      const existingUrls = new Set(
        replaceWhenEmpty ? [] : (state.bookmarks || []).map((b) => normalizeHttpUrl(b.url)).filter(Boolean)
      );
      const collected = [];

      function walk(items) {
        for (const item of items) {
          if (collected.length >= 12) break;
          if (item && item.url) {
            const safeUrl = normalizeHttpUrl(item.url);
            if (safeUrl && !existingUrls.has(safeUrl)) {
              existingUrls.add(safeUrl);
              collected.push({
                id: `ext-bm-${item.id || collected.length}-${Date.now()}`,
                title: (item.title && item.title.trim()) ? item.title.trim() : deriveSiteTitle(safeUrl),
                url: safeUrl
              });
            }
          }
          if (item && item.children) walk(item.children);
        }
      }

      walk(orderedRoots);

      if (collected.length > 0) {
        state.bookmarks = replaceWhenEmpty ? collected : [...(state.bookmarks || []), ...collected];
        persistState();
        renderBookmarks();
        if (!dom.settingsDrawer.hidden) renderSettingsBookmarkManager();
        if (notify) showToast(t('toastBmSynced', { count: collected.length }));
      } else if (notify) {
        showToast(t('toastBmSyncNone'));
      }
    });
  }

  /* Built-in + Custom Search Engines */
  function getAllEngines() {
    return [...BUILTIN_ENGINES, ...(state.customEngines || [])];
  }

  function getActiveEngine() {
    const all = getAllEngines();
    return all.find((e) => e.id === state.settings.searchEngine) || BUILTIN_ENGINES[0];
  }

  function buildSearchQueryUrl(engine, query) {
    const encoded = encodeURIComponent(query);
    const tpl = engine.urlTemplate || engine.url || 'https://www.google.com/search?q=%s';
    if (/%s/i.test(tpl)) return tpl.replace(/%s/gi, encoded);
    if (/\{query\}/i.test(tpl)) return tpl.replace(/\{query\}/gi, encoded);
    return `${tpl}${encoded}`;
  }

  function populateEngineBadgeIcon(containerEl, engine) {
    containerEl.innerHTML = '';
    if (engine.svg) {
      containerEl.innerHTML = engine.svg;
      return;
    }
    const img = document.createElement('img');
    img.width = 15;
    img.height = 15;
    img.alt = '';
    img.hidden = true;

    const fallback = document.createElement('span');
    fallback.textContent = getMonogram(engine.name, engine.urlTemplate);

    attachIconWithFallback(img, fallback, buildFaviconCandidates(engine.urlTemplate, ''));
    containerEl.appendChild(img);
    containerEl.appendChild(fallback);
  }

  function renderSearchEngineTrigger() {
    const engine = getActiveEngine();
    populateEngineBadgeIcon(dom.engineIconSlot, engine);
    dom.engineTrigger.setAttribute('aria-label', t('engineBtnAria', { engine: engine.name }));
    dom.engineTrigger.title = t('engineBtnTitle', { engine: engine.name });
    dom.searchInput.placeholder = t('searchPlaceholder', { engine: engine.name });
    renderSearchEngineMenu();
  }

  function renderSearchEngineMenu() {
    dom.engineListbox.innerHTML = '';
    const activeId = getActiveEngine().id;
    const all = getAllEngines();

    all.forEach((engine) => {
      const li = document.createElement('li');
      li.className = 'engine-option';
      li.setAttribute('role', 'option');
      li.setAttribute('tabindex', '0');
      li.dataset.engineId = engine.id;
      li.setAttribute('aria-selected', String(engine.id === activeId));

      const left = document.createElement('span');
      left.className = 'engine-option__left';

      const badge = document.createElement('span');
      badge.className = 'engine-mini-badge';
      badge.setAttribute('aria-hidden', 'true');
      populateEngineBadgeIcon(badge, engine);

      const label = document.createElement('span');
      label.className = 'engine-option__name';
      label.textContent = engine.name;

      left.appendChild(badge);
      left.appendChild(label);
      li.appendChild(left);

      if (engine.id === activeId) {
        const check = document.createElement('span');
        check.setAttribute('aria-hidden', 'true');
        check.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        li.appendChild(check);
      }

      li.addEventListener('click', () => selectSearchEngine(engine.id));
      li.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectSearchEngine(engine.id);
        } else if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          const next = li.nextElementSibling || dom.engineListbox.firstElementChild;
          if (next) next.focus();
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          const prev = li.previousElementSibling || dom.engineListbox.lastElementChild;
          if (prev) prev.focus();
        }
      });

      dom.engineListbox.appendChild(li);
    });
  }

  function renderCustomEnginesManager() {
    const customs = state.customEngines || [];
    dom.customEnginesPanel.hidden = customs.length === 0;
    dom.customEnginesList.innerHTML = '';

    customs.forEach((eng) => {
      dom.customEnginesList.appendChild(
        createManagerRowElement({
          title: eng.name,
          subtitle: eng.urlTemplate,
          iconUrl: eng.urlTemplate,
          onEdit: null,
          onDelete: () => {
            state.customEngines = state.customEngines.filter((item) => item.id !== eng.id);
            if (state.settings.searchEngine === eng.id) {
              state.settings.searchEngine = 'google';
              savedSettingsSnapshot = JSON.stringify(state.settings);
            }
            persistState();
            renderSearchEngineTrigger();
            renderCustomEnginesManager();
            showToast(t('toastEngineDeleted', { name: eng.name }));
          }
        })
      );
    });
  }

  function selectSearchEngine(engineId) {
    state.settings.searchEngine = engineId;
    commitImmediateSettingChange();
    renderSearchEngineTrigger();
    closeEngineMenu();
    dom.searchInput.focus();
  }

  function toggleEngineMenu() {
    const isHidden = dom.engineDropdown.hidden;
    if (isHidden) {
      closeWidgetPopover();
      closeContextMenu();
      dom.engineDropdown.hidden = false;
      dom.engineTrigger.setAttribute('aria-expanded', 'true');
      const selected = dom.engineListbox.querySelector('[aria-selected="true"]') || dom.engineListbox.firstElementChild;
      if (selected) selected.focus();
    } else {
      closeEngineMenu();
    }
  }

  function closeEngineMenu() {
    if (!dom.engineDropdown.hidden) {
      dom.engineDropdown.hidden = true;
      dom.engineTrigger.setAttribute('aria-expanded', 'false');
    }
  }

  function executeSearchQuery(rawQuery) {
    const query = (rawQuery || '').trim();
    if (!query) {
      dom.searchFeedback.hidden = false;
      dom.searchFeedback.textContent = t('searchEmptyAlert');
      dom.searchInput.focus();
      return;
    }
    dom.searchFeedback.hidden = true;

    const looksLikeDirectUrl =
      /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(query) ||
      (/^[^\s]+\.[^\s]{2,}$/.test(query) && !query.includes(' '));

    if (looksLikeDirectUrl) {
      const direct = normalizeUrl(query);
      if (direct) {
        window.location.assign(direct);
        return;
      }
    }

    const engine = getActiveEngine();
    window.location.assign(buildSearchQueryUrl(engine, query));
  }

  /* Shortcuts Grid */
  function resolvePaddingClass(sitePaddingStyle) {
    const mode = (!sitePaddingStyle || sitePaddingStyle === 'inherit')
      ? state.settings.paddingStyle
      : sitePaddingStyle;
    if (mode === 'surface') return 'tile-icon-box--surface';
    if (mode === 'minimal') return 'tile-icon-box--minimal';
    return 'tile-icon-box--glass';
  }

  function renderShortcuts() {
    dom.shortcutsGrid.innerHTML = '';
    const sites = state.sites || [];
    const iconPx = Number(state.settings.iconSize) || 26;

    if (sites.length === 0 && !state.settings.showAddTile) {
      dom.shortcutsEmpty.hidden = false;
      return;
    }
    dom.shortcutsEmpty.hidden = true;

    sites.forEach((site) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'shortcut-item';
      wrapper.dataset.siteId = site.id;

      const link = document.createElement('a');
      link.className = 'tile-link';
      link.href = site.url;
      link.setAttribute('aria-label', site.name);

      const box = document.createElement('div');
      box.className = `tile-icon-box ${resolvePaddingClass(site.paddingStyle)}`;

      const img = document.createElement('img');
      img.className = 'tile-favicon';
      img.width = iconPx;
      img.height = iconPx;
      img.alt = '';
      img.decoding = 'async';
      img.hidden = true;

      const fallback = document.createElement('span');
      fallback.className = 'tile-monogram';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = getMonogram(site.name, site.url);

      attachIconWithFallback(img, fallback, buildFaviconCandidates(site.url, site.customIcon));

      box.appendChild(img);
      box.appendChild(fallback);
      link.appendChild(box);

      const label = document.createElement('span');
      label.className = 'tile-label';
      label.textContent = site.name;
      if (state.settings.showSiteLabels && site.showLabel === false) {
        label.hidden = true;
      }
      link.appendChild(label);

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'tile-edit-btn';
      editBtn.setAttribute('aria-label', `Edit ${site.name}`);
      editBtn.title = `Edit ${site.name}`;
      editBtn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>';
      editBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        openSiteModal(site, editBtn);
      });

      wrapper.appendChild(link);
      wrapper.appendChild(editBtn);
      dom.shortcutsGrid.appendChild(wrapper);
    });

    const addWrapper = document.createElement('div');
    addWrapper.className = 'shortcut-item shortcut-item--add';
    if (!state.settings.showAddTile) {
      addWrapper.hidden = true;
    }

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'tile-add-trigger';
    addBtn.setAttribute('aria-label', t('addSiteAria'));

    const box = document.createElement('div');
    box.className = `tile-icon-box ${resolvePaddingClass('inherit')}`;
    box.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
    addBtn.appendChild(box);

    const label = document.createElement('span');
    label.className = 'tile-label';
    label.textContent = t('addTileLabel');
    addBtn.appendChild(label);

    addBtn.addEventListener('click', () => openSiteModal(null, addBtn));
    addWrapper.appendChild(addBtn);
    dom.shortcutsGrid.appendChild(addWrapper);
  }

  function toggleAddTileSmoothly(show) {
    clearTimeout(addTileAnimTimer);
    const addWrapper = dom.shortcutsGrid.querySelector('.shortcut-item--add');
    if (!addWrapper) {
      renderShortcuts();
      return;
    }
    const dur = Math.round(getAnimDuration() * 0.65);
    if (show) {
      dom.shortcutsEmpty.hidden = true;
      addWrapper.hidden = false;
      addWrapper.classList.add('is-hidden-anim');
      void addWrapper.offsetWidth;
      addWrapper.classList.remove('is-hidden-anim');
    } else {
      addWrapper.classList.add('is-hidden-anim');
      addTileAnimTimer = setTimeout(() => {
        if (!state.settings.showAddTile) {
          addWrapper.hidden = true;
          dom.shortcutsEmpty.hidden = state.sites.length > 0;
        }
      }, dur);
    }
  }

  function deleteSiteById(siteId) {
    const target = state.sites.find((s) => s.id === siteId);
    state.sites = state.sites.filter((s) => s.id !== siteId);
    persistState();
    renderShortcuts();
    if (target) showToast(t('toastSiteDeleted', { name: target.name }));
  }

  /* Universal Custom Glass Context Menu (supports Search Input, Text Inputs, Tiles, Bookmarks, and Canvas) */
  function copyTextToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(t('toastCopied', { label })),
        () => showToast(t('toastCopyFail'))
      );
    } else {
      showToast(t('toastCopyFail'));
    }
  }

  function insertAtInputSelection(inputEl, textToInsert) {
    const val = inputEl.value || '';
    const start = typeof inputEl.selectionStart === 'number' ? inputEl.selectionStart : val.length;
    const end = typeof inputEl.selectionEnd === 'number' ? inputEl.selectionEnd : val.length;
    inputEl.value = val.slice(0, start) + textToInsert + val.slice(end);
    const caret = start + textToInsert.length;
    try {
      inputEl.setSelectionRange(caret, caret);
    } catch {
      // Some input types like url/email may not support setSelectionRange in all engines.
    }
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    inputEl.focus();
  }

  function buildInputContextMenuItems(inputEl, isSearchInput) {
    const val = inputEl.value || '';
    let selStart = 0;
    let selEnd = 0;
    try {
      selStart = typeof inputEl.selectionStart === 'number' ? inputEl.selectionStart : 0;
      selEnd = typeof inputEl.selectionEnd === 'number' ? inputEl.selectionEnd : 0;
    } catch {
      selStart = 0;
      selEnd = 0;
    }
    const selectedText = selEnd > selStart ? val.slice(selStart, selEnd) : '';

    const items = [
      {
        label: t('ctxCut'),
        hint: 'Ctrl+X',
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
        action: () => {
          const targetTxt = selectedText || val;
          if (!targetTxt) return;
          copyTextToClipboard(targetTxt, 'Text');
          if (selectedText) {
            insertAtInputSelection(inputEl, '');
          } else {
            inputEl.value = '';
            inputEl.dispatchEvent(new Event('input', { bubbles: true }));
            inputEl.focus();
          }
        }
      },
      {
        label: t('ctxCopy'),
        hint: 'Ctrl+C',
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
        action: () => {
          const targetTxt = selectedText || val;
          if (targetTxt) copyTextToClipboard(targetTxt, 'Text');
        }
      },
      {
        label: t('ctxPaste'),
        hint: 'Ctrl+V',
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
        action: async () => {
          try {
            const clip = await navigator.clipboard.readText();
            if (clip) insertAtInputSelection(inputEl, clip);
          } catch {
            showToast(t('toastPasteFail'));
            inputEl.focus();
          }
        }
      }
    ];

    if (isSearchInput) {
      items.push({
        label: t('ctxPasteSearch'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        action: async () => {
          try {
            const clip = await navigator.clipboard.readText();
            if (clip && clip.trim()) {
              inputEl.value = clip.trim();
              executeSearchQuery(inputEl.value);
            }
          } catch {
            showToast(t('toastPasteFail'));
            inputEl.focus();
          }
        }
      });
    }

    items.push(
      { separator: true },
      {
        label: t('ctxSelectAll'),
        hint: 'Ctrl+A',
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8"/></svg>',
        action: () => {
          inputEl.focus();
          inputEl.select();
        }
      },
      {
        label: t('ctxClearText'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
        action: () => {
          inputEl.value = '';
          inputEl.dispatchEvent(new Event('input', { bubbles: true }));
          inputEl.focus();
        }
      }
    );

    if (isSearchInput) {
      items.push(
        { separator: true },
        {
          label: t('ctxSwitchEngine'),
          icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
          submenu: buildEngineSubmenuItems()
        }
      );
    }

    return items;
  }

  function buildContextMenuItems(targetEl) {
    const textInput = targetEl.closest('input[type="search"], input[type="text"], input[type="url"], textarea');
    if (textInput) {
      return buildInputContextMenuItems(textInput, textInput === dom.searchInput);
    }

    if (targetEl.closest('#search-form')) {
      return buildInputContextMenuItems(dom.searchInput, true);
    }

    const siteHolder = targetEl.closest('[data-site-id]');
    if (siteHolder) {
      const site = state.sites.find((s) => s.id === siteHolder.dataset.siteId);
      if (site) {
        return [
          {
            label: t('ctxOpen', { name: site.name }),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
            action: () => window.location.assign(site.url)
          },
          {
            label: t('ctxOpenNewTab'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
            action: () => window.open(site.url, '_blank', 'noopener,noreferrer')
          },
          {
            label: t('ctxCopyUrl'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
            action: () => copyTextToClipboard(site.url, 'URL')
          },
          { separator: true },
          {
            label: t('ctxEditSite'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
            action: () => openSiteModal(site, siteHolder)
          },
          {
            label: t('ctxDeleteSite'),
            danger: true,
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
            action: () => deleteSiteById(site.id)
          }
        ];
      }
    }

    const bmHolder = targetEl.closest('[data-bookmark-id]');
    if (bmHolder) {
      const bm = state.bookmarks.find((b) => b.id === bmHolder.dataset.bookmarkId);
      if (bm) {
        return [
          {
            label: t('ctxOpen', { name: bm.title }),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
            action: () => window.location.assign(bm.url)
          },
          {
            label: t('ctxOpenNewTab'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
            action: () => window.open(bm.url, '_blank', 'noopener,noreferrer')
          },
          {
            label: t('ctxCopyUrl'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
            action: () => copyTextToClipboard(bm.url, 'URL')
          },
          { separator: true },
          {
            label: t('ctxEditBm'),
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
            action: () => openBookmarkModal(bm, bmHolder)
          },
          {
            label: t('ctxDeleteBm'),
            danger: true,
            icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
            action: () => deleteBookmarkById(bm.id)
          }
        ];
      }
    }

    const animActive = state.settings.searchBorderAnim !== 'off';
    return [
      {
        label: t('ctxReload'),
        hint: 'Ctrl+R',
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',
        action: () => window.location.reload()
      },
      { separator: true },
      {
        label: t('ctxAddSite'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
        action: () => openSiteModal(null, dom.quickAddSiteBtn)
      },
      {
        label: t('ctxAddBm'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
        action: () => openBookmarkModal(null, dom.openBookmarkModalBtn)
      },
      {
        label: t('ctxSwitchEngine'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        submenu: buildEngineSubmenuItems()
      },
      {
        label: t('ctxAddEngine'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
        action: () => openEngineModal(dom.engineTrigger)
      },
      { separator: true },
      {
        label: t('ctxRandomWall'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
        action: () => generateFreshUnsplashWallpaper({ immediate: true })
      },
      {
        label: animActive ? t('ctxDisableBorder') : t('ctxEnableBorder'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/></svg>',
        action: () => {
          state.settings.searchBorderAnim = animActive ? 'off' : 'always';
          applySettingsToView(false, false);
          commitImmediateSettingChange();
        }
      },
      { separator: true },
      {
        label: t('ctxSettings'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
        action: () => openSettingsDrawer(dom.openSettingsBtn)
      }
    ];
  }

  let submenuCloseTimer = null;

  function buildEngineSubmenuItems() {
    const activeId = getActiveEngine().id;
    const list = getAllEngines().map((engine) => ({
      label: engine.name,
      engineObj: engine,
      checked: engine.id === activeId,
      action: () => {
        selectSearchEngine(engine.id);
        showToast(t('toastEngineSwitched', { name: engine.name }));
      }
    }));

    list.push(
      { separator: true },
      {
        label: t('ctxAddEngine'),
        icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
        action: () => openEngineModal(dom.engineTrigger)
      }
    );

    return list;
  }

  function closeContextSubmenu() {
    clearTimeout(submenuCloseTimer);
    if (dom.contextSubmenu && !dom.contextSubmenu.hidden) {
      dom.contextSubmenu.hidden = true;
    }
    dom.contextMenu.querySelectorAll('[data-submenu-open="true"]').forEach((el) => {
      el.removeAttribute('data-submenu-open');
      el.setAttribute('aria-expanded', 'false');
    });
  }

  function openContextSubmenu(parentBtn, subItems, focusFirst = false) {
    if (!dom.contextSubmenu) return;
    clearTimeout(submenuCloseTimer);

    dom.contextMenu.querySelectorAll('[data-submenu-open="true"]').forEach((el) => {
      if (el !== parentBtn) {
        el.removeAttribute('data-submenu-open');
        el.setAttribute('aria-expanded', 'false');
      }
    });

    parentBtn.setAttribute('data-submenu-open', 'true');
    parentBtn.setAttribute('aria-expanded', 'true');
    dom.contextSubmenu.innerHTML = '';

    subItems.forEach((sub) => {
      if (sub.separator) {
        const sep = document.createElement('div');
        sep.className = 'ctx-sep';
        sep.setAttribute('role', 'separator');
        dom.contextSubmenu.appendChild(sep);
        return;
      }

      const subBtn = document.createElement('button');
      subBtn.type = 'button';
      subBtn.className = 'ctx-item';
      subBtn.setAttribute('role', sub.checked !== undefined ? 'menuitemradio' : 'menuitem');
      if (sub.checked !== undefined) {
        subBtn.setAttribute('aria-checked', String(Boolean(sub.checked)));
      }

      const left = document.createElement('span');
      left.className = 'ctx-item__left';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'ctx-item__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      if (sub.engineObj) {
        populateEngineBadgeIcon(iconWrap, sub.engineObj);
      } else {
        iconWrap.innerHTML = sub.icon || '';
      }

      const labelSpan = document.createElement('span');
      labelSpan.className = 'ctx-item__label';
      labelSpan.textContent = sub.label;

      left.appendChild(iconWrap);
      left.appendChild(labelSpan);
      subBtn.appendChild(left);

      if (sub.checked) {
        const check = document.createElement('span');
        check.className = 'ctx-item__hint';
        check.setAttribute('aria-hidden', 'true');
        check.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        subBtn.appendChild(check);
      }

      subBtn.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
      });

      subBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closeContextMenu();
        sub.action();
      });

      subBtn.addEventListener('keydown', (ev) => {
        const subButtons = Array.from(dom.contextSubmenu.querySelectorAll('.ctx-item'));
        const sIdx = subButtons.indexOf(subBtn);
        if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          const next = subButtons[(sIdx + 1) % subButtons.length];
          if (next) next.focus();
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          const prev = subButtons[(sIdx - 1 + subButtons.length) % subButtons.length];
          if (prev) prev.focus();
        } else if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          closeContextSubmenu();
          parentBtn.focus();
        }
      });

      dom.contextSubmenu.appendChild(subBtn);
    });

    dom.contextSubmenu.hidden = false;
    const menuRect = dom.contextMenu.getBoundingClientRect();
    const triggerRect = parentBtn.getBoundingClientRect();
    const subRect = dom.contextSubmenu.getBoundingClientRect();

    let posX = menuRect.right + 6;
    if (posX + subRect.width > window.innerWidth - 8) {
      posX = Math.max(8, menuRect.left - subRect.width - 6);
    }
    const maxY = Math.max(8, window.innerHeight - subRect.height - 8);
    const posY = Math.min(Math.max(8, triggerRect.top - 6), maxY);

    dom.contextSubmenu.style.left = `${posX}px`;
    dom.contextSubmenu.style.top = `${posY}px`;

    if (focusFirst) {
      const targetFocus =
        dom.contextSubmenu.querySelector('[aria-checked="true"]') ||
        dom.contextSubmenu.querySelector('.ctx-item');
      if (targetFocus) targetFocus.focus();
    }
  }

  let lastContextTriggerEl = null;

  function openContextMenu(clientX, clientY, targetEl) {
    lastContextTriggerEl = targetEl;
    closeEngineMenu();
    closeWidgetPopover();
    closeContextSubmenu();

    const items = buildContextMenuItems(targetEl);
    dom.contextMenu.innerHTML = '';

    items.forEach((item) => {
      if (item.separator) {
        const sep = document.createElement('div');
        sep.className = 'ctx-sep';
        sep.setAttribute('role', 'separator');
        dom.contextMenu.appendChild(sep);
        return;
      }

      const hasSubmenu = Array.isArray(item.submenu) && item.submenu.length > 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ctx-item${item.danger ? ' ctx-item--danger' : ''}`;
      btn.setAttribute('role', 'menuitem');
      if (hasSubmenu) {
        btn.setAttribute('aria-haspopup', 'menu');
        btn.setAttribute('aria-expanded', 'false');
      }

      const left = document.createElement('span');
      left.className = 'ctx-item__left';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'ctx-item__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML = item.icon || '';

      const labelSpan = document.createElement('span');
      labelSpan.className = 'ctx-item__label';
      labelSpan.textContent = item.label;

      left.appendChild(iconWrap);
      left.appendChild(labelSpan);
      btn.appendChild(left);

      if (hasSubmenu) {
        const arrow = document.createElement('span');
        arrow.className = 'ctx-item__hint';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
        btn.appendChild(arrow);
      } else if (item.hint) {
        const hint = document.createElement('span');
        hint.className = 'ctx-item__hint';
        hint.textContent = item.hint;
        btn.appendChild(hint);
      }

      btn.addEventListener('mousedown', (ev) => {
        // Preserve text selection inside inputs when clicking Cut/Copy.
        ev.preventDefault();
      });

      if (hasSubmenu) {
        btn.addEventListener('mouseenter', () => {
          openContextSubmenu(btn, item.submenu, false);
        });
        btn.addEventListener('focus', () => {
          openContextSubmenu(btn, item.submenu, false);
        });
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openContextSubmenu(btn, item.submenu, true);
        });
      } else {
        btn.addEventListener('mouseenter', () => {
          clearTimeout(submenuCloseTimer);
          submenuCloseTimer = setTimeout(() => {
            closeContextSubmenu();
          }, 95);
        });
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeContextMenu();
          item.action();
        });
      }

      btn.addEventListener('keydown', (ev) => {
        const buttons = Array.from(dom.contextMenu.querySelectorAll('.ctx-item'));
        const idx = buttons.indexOf(btn);
        if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          const next = buttons[(idx + 1) % buttons.length];
          if (next) next.focus();
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          const prev = buttons[(idx - 1 + buttons.length) % buttons.length];
          if (prev) prev.focus();
        } else if (hasSubmenu && (ev.key === 'ArrowRight' || ev.key === 'Enter' || ev.key === ' ')) {
          ev.preventDefault();
          openContextSubmenu(btn, item.submenu, true);
        }
      });

      dom.contextMenu.appendChild(btn);
    });

    dom.contextMenu.hidden = false;
    const rect = dom.contextMenu.getBoundingClientRect();
    const maxX = Math.max(8, window.innerWidth - rect.width - 8);
    const maxY = Math.max(8, window.innerHeight - rect.height - 8);
    dom.contextMenu.style.left = `${Math.min(Math.max(8, clientX), maxX)}px`;
    dom.contextMenu.style.top = `${Math.min(Math.max(8, clientY), maxY)}px`;
  }

  function closeContextMenu(restoreFocus = false) {
    closeContextSubmenu();
    if (!dom.contextMenu.hidden) {
      dom.contextMenu.hidden = true;
      if (restoreFocus && lastContextTriggerEl && typeof lastContextTriggerEl.focus === 'function') {
        lastContextTriggerEl.focus();
      }
    }
  }

  /* Wallpapers: Offline (5 SVGs), Expanded Unsplash Links, Generate, & Local Upload */
  let wallpaperProbeSeq = 0;

  async function cacheWallpaperIfSupported(urlStr) {
    if (!urlStr || urlStr.startsWith('assets/') || urlStr.startsWith('blob:') || urlStr.startsWith('idb://')) return;
    if (!('caches' in window)) return;
    try {
      const cache = await caches.open(APP_CACHE_NAME);
      const existing = await cache.match(urlStr);
      if (!existing) {
        const response = await fetch(urlStr, { mode: 'no-cors' });
        await cache.put(urlStr, response);
      }
    } catch {
      // Non-fatal on cross-origin or offline network.
    }
  }

  function transitionWallpaperSrc(targetUrl) {
    if (dom.wallpaperImg.getAttribute('src') === targetUrl) return;
    dom.wallpaperImg.classList.add('is-switching');
    dom.wallpaperImg.src = targetUrl;
    requestAnimationFrame(() => {
      setTimeout(() => dom.wallpaperImg.classList.remove('is-switching'), 60);
    });
  }

  async function restoreOrApplyWallpaper(showLoadingFeedback = false) {
    const s = state.settings;
    if (s.wallpaperUrl === 'idb://custom_upload') {
      try {
        const blob = pendingUploadedBlob || (await loadUploadedBlobFromIdb());
        if (blob) {
          const prevBlobUrl = activeUploadedBlobUrl;
          const nextBlobUrl = URL.createObjectURL(blob);
          const mySeq = ++wallpaperProbeSeq;
          const probe = new Image();

          probe.onload = () => {
            if (mySeq !== wallpaperProbeSeq) {
              URL.revokeObjectURL(nextBlobUrl);
              return;
            }
            activeUploadedBlobUrl = nextBlobUrl;
            transitionWallpaperSrc(nextBlobUrl);
            if (prevBlobUrl && prevBlobUrl !== nextBlobUrl) {
              URL.revokeObjectURL(prevBlobUrl);
            }
            updateWallpaperAttribution(s.wallpaperCredit || 'Local Upload', '');
            syncUploadedFileInfoUi();
            if (dom.wallpaperStatus) dom.wallpaperStatus.hidden = true;
          };

          probe.onerror = () => {
            URL.revokeObjectURL(nextBlobUrl);
            if (mySeq !== wallpaperProbeSeq) return;
            s.wallpaperUrl = 'assets/dune-default.svg';
            s.wallpaperCredit = 'Offline / Dune Noir';
            s.wallpaperCreditUrl = '';
            clearUploadMetaState();
            applyWallpaperView(s.wallpaperUrl, s.wallpaperCredit, s.wallpaperCreditUrl, false);
          };

          probe.src = nextBlobUrl;
          return;
        }
      } catch {
        // Fallback cleanly to default offline SVG if IndexedDB entry is absent or unreadable.
      }
      s.wallpaperUrl = 'assets/dune-default.svg';
      s.wallpaperCredit = 'Offline / Dune Noir';
      s.wallpaperCreditUrl = '';
      clearUploadMetaState();
    }
    applyWallpaperView(s.wallpaperUrl, s.wallpaperCredit, s.wallpaperCreditUrl, showLoadingFeedback);
  }

  function applyWallpaperView(urlStr, creditText, creditUrl, showLoadingFeedback = true, callbacks = null) {
    const targetUrl = urlStr || 'assets/dune-default.svg';
    const mySeq = ++wallpaperProbeSeq;

    if (showLoadingFeedback && !targetUrl.startsWith('assets/') && !targetUrl.startsWith('blob:')) {
      dom.wallpaperStatus.hidden = false;
      dom.wallpaperStatus.textContent = t('wallLoading');
    }

    const probe = new Image();
    probe.onload = () => {
      if (mySeq !== wallpaperProbeSeq) return;
      transitionWallpaperSrc(targetUrl);
      if (!targetUrl.startsWith('blob:')) {
        revokeActiveUploadedBlob();
      }
      updateWallpaperAttribution(creditText, creditUrl);
      if (callbacks && callbacks.onLoad) callbacks.onLoad();
      if (showLoadingFeedback) {
        dom.wallpaperStatus.hidden = false;
        dom.wallpaperStatus.textContent = t('wallApplied');
      }
      cacheWallpaperIfSupported(targetUrl).then(() => {
        if (!dom.settingsDrawer.hidden) updateCacheMetrics();
      });
      if (!dom.settingsDrawer.hidden) renderWallpaperGallery();
    };
    probe.onerror = () => {
      if (mySeq !== wallpaperProbeSeq) return;
      if (callbacks && callbacks.onError) callbacks.onError();
      const fallbackOff = WALLPAPER_CATALOG.offline[0];
      if (!dom.wallpaperImg.getAttribute('src')) {
        dom.wallpaperImg.src = fallbackOff.full;
      }
      dom.wallpaperStatus.hidden = false;
      dom.wallpaperStatus.textContent = t('wallFailed');
    };
    probe.src = targetUrl;
  }

  function selectNonUploadWallpaper(item, { commitImmediate = false, showFeedback = true } = {}) {
    clearUploadMetaState();
    if (item.category) {
      state.settings.wallpaperCategory = item.category;
    }
    state.settings.wallpaperUrl = item.full;
    state.settings.wallpaperCredit = item.credit;
    state.settings.wallpaperCreditUrl = item.creditUrl || '';
    applyWallpaperView(item.full, item.credit, item.creditUrl || '', showFeedback);
    if (!dom.settingsDrawer.hidden) renderWallpaperGallery();
    if (commitImmediate) {
      deleteUploadedBlobFromIdb();
      commitImmediateSettingChange();
    } else {
      markSettingsDirtyState();
    }
  }

  function generateFreshUnsplashWallpaper(options = {}) {
    const onlineCats = ['dark', 'architecture', 'nature', 'abstract', 'monochrome'];
    const targetCat = onlineCats.includes(activeWallpaperCategory)
      ? activeWallpaperCategory
      : onlineCats[Math.floor(Math.random() * onlineCats.length)];

    activeWallpaperCategory = targetCat;
    const pool = WALLPAPER_CATALOG[targetCat] || WALLPAPER_CATALOG.nature;
    const candidates = pool.filter((item) => item.full !== state.settings.wallpaperUrl);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    if (!chosen) return;

    const chosenIdx = pool.indexOf(chosen);
    galleryBatchOffset = Math.floor(Math.max(0, chosenIdx) / 4) * 4;

    selectNonUploadWallpaper(
      { ...chosen, category: targetCat },
      { commitImmediate: Boolean(options.immediate), showFeedback: true }
    );
  }

  function updateWallpaperAttribution(creditText, creditUrl) {
    dom.wallpaperAttr.innerHTML = '';
    const label = creditText || 'Wallpaper';
    if (creditUrl) {
      const link = document.createElement('a');
      link.href = creditUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      dom.wallpaperAttr.appendChild(link);
    } else {
      dom.wallpaperAttr.textContent = label;
    }
  }

  /* Lightweight Gallery: renders 4-5 cards per batch ONLY when Settings drawer is open */
  function renderWallpaperGallery() {
    if (dom.settingsDrawer.hidden) return;
    dom.wallpaperGrid.innerHTML = '';
    const allItems = WALLPAPER_CATALOG[activeWallpaperCategory] || WALLPAPER_CATALOG.offline;

    document.querySelectorAll('#wallpaper-categories [role="tab"]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.category === activeWallpaperCategory));
    });

    const isOfflineCat = activeWallpaperCategory === 'offline';
    dom.shuffleBatchBtn.parentElement.hidden = isOfflineCat || allItems.length <= 4;

    let visibleItems = allItems;
    if (!isOfflineCat && allItems.length > 4) {
      visibleItems = [];
      for (let i = 0; i < 4; i++) {
        visibleItems.push(allItems[(galleryBatchOffset + i) % allItems.length]);
      }
    }

    visibleItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wallpaper-card';
      const isSelected = state.settings.wallpaperUrl === item.full;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.setAttribute('aria-label', item.title);

      const img = document.createElement('img');
      img.src = item.thumb;
      img.alt = item.title;
      img.width = 240;
      img.height = 150;
      img.loading = 'lazy';
      img.decoding = 'async';

      const caption = document.createElement('span');
      caption.className = 'wallpaper-card__title';
      caption.textContent = item.title;

      btn.appendChild(img);
      btn.appendChild(caption);

      btn.addEventListener('click', () => {
        selectNonUploadWallpaper({ ...item, category: activeWallpaperCategory }, { showFeedback: true });
      });

      dom.wallpaperGrid.appendChild(btn);
    });
  }

  /* Cache Metrics & Clearing */
  async function updateCacheMetrics() {
    let cacheEntries = 0;
    let approxBytes = 0;

    try {
      for (let i = 0; i < sessionStorage.length; i++) {
        const k = sessionStorage.key(i) || '';
        const v = sessionStorage.getItem(k) || '';
        approxBytes += (k.length + v.length) * 2;
      }
    } catch {
      // Ignore restricted sessionStorage.
    }

    if ('caches' in window) {
      try {
        const hasCache = await caches.has(APP_CACHE_NAME);
        if (hasCache) {
          const cache = await caches.open(APP_CACHE_NAME);
          const keys = await cache.keys();
          cacheEntries = keys.length;
          for (const req of keys) {
            const res = await cache.match(req);
            if (res && res.type !== 'opaque') {
              const blob = await res.clone().blob();
              approxBytes += blob.size;
            }
          }
        }
      } catch {
        // Ignore CacheStorage inspection errors on file:// protocol.
      }
    }

    const hasBrowserCacheApi = Boolean(
      typeof chrome !== 'undefined' && chrome.browsingData && chrome.browsingData.removeCache
    );

    dom.cacheScopeDesc.textContent = hasBrowserCacheApi ? t('cacheDescExt') : t('cacheDesc');

    if (approxBytes > 0) {
      const kb = (approxBytes / 1024).toFixed(1);
      dom.cacheUsageLabel.textContent = t('cacheMeasured', { kb, count: cacheEntries });
    } else if (cacheEntries > 0) {
      dom.cacheUsageLabel.textContent = t('cacheCountOnly', { count: cacheEntries });
    } else {
      dom.cacheUsageLabel.textContent = t('cacheCleanZero');
    }
  }

  async function clearApplicationAndBrowserCache() {
    dom.clearCacheBtn.disabled = true;
    dom.clearCacheBtn.textContent = t('btnClearing');
    dom.cacheFeedback.hidden = true;

    let clearedBrowserCache = false;
    try {
      failedIconUrls.clear();
      try {
        sessionStorage.clear();
      } catch {
        // Ignore restricted sessionStorage.
      }

      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(
          names
            .filter((name) => name.startsWith('helium-') || name.startsWith('monolith-'))
            .map((name) => caches.delete(name))
        );
      }

      if (typeof chrome !== 'undefined' && chrome.browsingData && chrome.browsingData.removeCache) {
        await new Promise((resolve) => {
          chrome.browsingData.removeCache({ since: 0 }, () => {
            if (!(chrome.runtime && chrome.runtime.lastError)) {
              clearedBrowserCache = true;
            }
            resolve();
          });
        });
      }

      await updateCacheMetrics();
      dom.cacheFeedback.hidden = false;
      dom.cacheFeedback.textContent = clearedBrowserCache ? t('cacheClearedExt') : t('cacheClearedApp');
      showToast(t('toastCacheCleared'));
    } catch {
      dom.cacheFeedback.hidden = false;
      dom.cacheFeedback.textContent = t('cacheClearedApp');
    } finally {
      dom.clearCacheBtn.disabled = false;
      dom.clearCacheBtn.textContent = t('btnClearCache');
    }
  }

  /* Widget Popover, Settings Sidebar & Modals */
  function toggleWidgetPopover() {
    const isHidden = dom.widgetPopover.hidden;
    if (isHidden) {
      closeEngineMenu();
      closeContextMenu();
      dom.widgetPopover.hidden = false;
      dom.toggleWidgetPopoverBtn.setAttribute('aria-expanded', 'true');
      dom.quickToggleClock.focus();
    } else {
      closeWidgetPopover();
    }
  }

  function closeWidgetPopover() {
    if (!dom.widgetPopover.hidden) {
      dom.widgetPopover.hidden = true;
      dom.toggleWidgetPopoverBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function openSettingsDrawer(triggerEl) {
    lastFocusedTrigger = triggerEl || dom.openSettingsBtn;
    closeEngineMenu();
    closeWidgetPopover();
    closeContextMenu();
    dom.openSettingsBtn.setAttribute('aria-expanded', 'true');
    dom.settingsDrawer.scrollTop = 0;
    dom.settingsDrawer.scrollLeft = 0;
    animateOpenOverlay(dom.settingsDrawer, dom.drawerBackdrop);
    markSettingsDirtyState();
    renderSettingsBookmarkManager();
    renderCustomEnginesManager();
    renderWallpaperGallery();
    updateCacheMetrics();
    dom.closeSettingsBtn.focus();
  }

  function closeSettingsDrawer(revertUnsaved = true) {
    if (dom.settingsDrawer.hidden) return;
    if (revertUnsaved && settingsDirty) {
      try {
        pendingUploadedBlob = null;
        state.settings = JSON.parse(savedSettingsSnapshot);
        settingsDirty = false;
        dom.wallpaperStatus.hidden = true;
        applySettingsToView(true, false);
        showToast(t('toastReverted'));
      } catch {
        // Ignore parse fallback.
      }
    }
    dom.openSettingsBtn.setAttribute('aria-expanded', 'false');
    const restoreEl = lastFocusedTrigger;
    animateCloseOverlay(dom.settingsDrawer, dom.drawerBackdrop, () => {
      if (restoreEl && typeof restoreEl.focus === 'function') restoreEl.focus();
    });
  }

  function openSiteModal(siteToEdit, triggerEl) {
    lastFocusedTrigger = triggerEl || dom.quickAddSiteBtn;
    closeWidgetPopover();
    closeContextMenu();
    dom.siteFormError.hidden = true;

    if (siteToEdit) {
      dom.siteModalTitle.textContent = t('modalEditSite');
      dom.siteEditId.value = siteToEdit.id;
      dom.siteUrlInput.value = siteToEdit.url;
      dom.siteNameInput.value = siteToEdit.name;
      dom.sitePaddingSelect.value = siteToEdit.paddingStyle || 'inherit';
      dom.siteShowLabelInput.checked = siteToEdit.showLabel !== false;
      dom.siteCustomIconInput.value = siteToEdit.customIcon || '';
      dom.deleteSiteBtn.hidden = false;
    } else {
      dom.siteModalTitle.textContent = t('modalAddSite');
      dom.siteEditId.value = '';
      dom.siteForm.reset();
      dom.sitePaddingSelect.value = 'inherit';
      dom.siteShowLabelInput.checked = true;
      dom.deleteSiteBtn.hidden = true;
    }

    updateLiveSiteModalPreview();
    animateOpenOverlay(dom.siteModal, null);
    dom.siteUrlInput.focus();
  }

  function closeSiteModal() {
    if (dom.siteModal.hidden) return;
    const restoreEl = lastFocusedTrigger;
    animateCloseOverlay(dom.siteModal, null, () => {
      if (restoreEl && typeof restoreEl.focus === 'function') restoreEl.focus();
    });
  }

  let previewDebounceTimer = null;
  function updateLiveSiteModalPreview() {
    const rawUrl = dom.siteUrlInput.value.trim();
    const rawName = dom.siteNameInput.value.trim();
    const customIcon = dom.siteCustomIconInput.value.trim();
    const padChoice = dom.sitePaddingSelect.value;
    const showLabel = dom.siteShowLabelInput.checked;

    const iconPx = Number(state.settings.iconSize) || 26;
    dom.sitePreviewImg.width = iconPx;
    dom.sitePreviewImg.height = iconPx;
    dom.sitePreviewBox.className = `tile-icon-box ${resolvePaddingClass(padChoice)}`;
    const normalized = normalizeUrl(rawUrl);
    const displayTitle = rawName || (normalized ? deriveSiteTitle(normalized) : 'Website');

    dom.sitePreviewLabel.textContent = displayTitle;
    dom.sitePreviewLabel.hidden = !showLabel;
    dom.sitePreviewFallback.textContent = getMonogram(rawName, normalized || '');

    if (!normalized) {
      dom.sitePreviewImg.hidden = true;
      dom.sitePreviewFallback.hidden = false;
      dom.faviconDetectStatus.textContent = t('faviconHint');
      return;
    }

    const domain = extractDomain(normalized);
    dom.faviconDetectStatus.textContent = t('faviconDetecting', { domain });

    clearTimeout(previewDebounceTimer);
    previewDebounceTimer = setTimeout(() => {
      const candidates = buildFaviconCandidates(normalized, customIcon);
      attachIconWithFallback(dom.sitePreviewImg, dom.sitePreviewFallback, candidates, (ok) => {
        dom.faviconDetectStatus.textContent = ok
          ? t('faviconOk', { domain })
          : t('faviconFallback', { domain });
      });
    }, 170);
  }

  function openBookmarkModal(bookmarkToEdit, triggerEl) {
    lastFocusedTrigger = triggerEl || dom.openBookmarkModalBtn;
    closeWidgetPopover();
    closeContextMenu();
    dom.bookmarkFormError.hidden = true;

    if (bookmarkToEdit) {
      dom.bookmarkModalTitle.textContent = t('modalEditBm');
      dom.bookmarkEditId.value = bookmarkToEdit.id;
      dom.bookmarkUrlInput.value = bookmarkToEdit.url;
      dom.bookmarkTitleInput.value = bookmarkToEdit.title;
    } else {
      dom.bookmarkModalTitle.textContent = t('modalAddBm');
      dom.bookmarkEditId.value = '';
      dom.bookmarkForm.reset();
    }

    dom.openBookmarkModalBtn.setAttribute('data-open', 'true');
    animateOpenOverlay(dom.bookmarkModal, null);
    dom.bookmarkUrlInput.focus();
  }

  function closeBookmarkModal() {
    if (dom.bookmarkModal.hidden) return;
    dom.openBookmarkModalBtn.setAttribute('data-open', 'false');
    const restoreEl = lastFocusedTrigger;
    animateCloseOverlay(dom.bookmarkModal, null, () => {
      if (restoreEl && typeof restoreEl.focus === 'function') restoreEl.focus();
    });
  }

  function openEngineModal(triggerEl) {
    lastFocusedTrigger = triggerEl || dom.engineTrigger;
    closeEngineMenu();
    closeWidgetPopover();
    closeContextMenu();
    dom.engineForm.reset();
    dom.engineFormError.hidden = true;
    animateOpenOverlay(dom.engineModal, null);
    dom.engineCustomName.focus();
  }

  function closeEngineModal() {
    if (dom.engineModal.hidden) return;
    const restoreEl = lastFocusedTrigger;
    animateCloseOverlay(dom.engineModal, null, () => {
      if (restoreEl && typeof restoreEl.focus === 'function') restoreEl.focus();
    });
  }

  let toastTimer = null;
  function showToast(message) {
    dom.toastRegion.innerHTML = '';
    const item = document.createElement('div');
    item.className = 'toast';
    item.textContent = message;
    dom.toastRegion.appendChild(item);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      item.remove();
    }, 2800);
  }

  function trapDialogFocus(ev, containerEl) {
    if (ev.key !== 'Tab') return;
    const focusables = Array.from(
      containerEl.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);

    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  }

  function bindRangeSetting(rangeEl, outputEl, key, unit, onAfterInput) {
    rangeEl.addEventListener('input', () => {
      state.settings[key] = Number(rangeEl.value);
      outputEl.textContent = `${state.settings[key]}${unit}`;
      syncCssVariables();
      if (onAfterInput) onAfterInput();
      markSettingsDirtyState();
    });
  }

  function applyVisibilityToggle(settingKey, checked, immediate = false) {
    state.settings[settingKey] = Boolean(checked);

    if (settingKey === 'showClock') {
      dom.toggleClock.checked = state.settings.showClock;
      dom.quickToggleClock.checked = state.settings.showClock;
      if (state.settings.showClock) tickClock();
      else clearTimeout(clockTimer);
      animateSectionToggle(dom.clockWidget, state.settings.showClock);
    } else if (settingKey === 'clockSeconds') {
      dom.toggleClockSeconds.checked = state.settings.clockSeconds;
      dom.quickToggleSeconds.checked = state.settings.clockSeconds;
      tickClock();
    } else if (settingKey === 'showSearch') {
      dom.toggleSearchPreview.checked = state.settings.showSearch;
      dom.quickToggleSearch.checked = state.settings.showSearch;
      animateSectionToggle(dom.searchSection, state.settings.showSearch);
    } else if (settingKey === 'showBookmarks') {
      dom.toggleBookmarks.checked = state.settings.showBookmarks;
      dom.quickToggleBookmarks.checked = state.settings.showBookmarks;
      applyBookmarkPlacement(true);
    }

    if (immediate) commitImmediateSettingChange();
    else markSettingsDirtyState();
  }

  function bindEvents() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(clockTimer);
      else if (state.settings.showClock) tickClock();
    });

    dom.bookmarkPill.addEventListener('mouseleave', hideBookmarkLiquidHighlight);
    dom.bookmarkPill.addEventListener('focusout', (ev) => {
      if (!dom.bookmarkPill.contains(ev.relatedTarget)) {
        hideBookmarkLiquidHighlight();
      }
    });

    dom.engineTrigger.addEventListener('click', toggleEngineMenu);
    dom.openEngineModalBtn.addEventListener('click', () => openEngineModal(dom.engineTrigger));
    dom.settingsAddEngineBtn.addEventListener('click', () => openEngineModal(dom.settingsAddEngineBtn));
    dom.toggleWidgetPopoverBtn.addEventListener('click', toggleWidgetPopover);

    /* Universal Custom Glass Context Menu everywhere (including Search Input & Form!) */
    document.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      openContextMenu(ev.clientX, ev.clientY, ev.target);
    });

    if (dom.contextSubmenu) {
      dom.contextSubmenu.addEventListener('mouseenter', () => {
        clearTimeout(submenuCloseTimer);
      });
    }

    document.addEventListener('click', (ev) => {
      if (!dom.engineDropdown.hidden && !ev.target.closest('.search-anchor')) {
        closeEngineMenu();
      }
      if (!dom.widgetPopover.hidden && !ev.target.closest('.dock-cluster')) {
        closeWidgetPopover();
      }
      if (
        !dom.contextMenu.hidden &&
        !ev.target.closest('#context-menu') &&
        !ev.target.closest('#context-submenu')
      ) {
        closeContextMenu();
      }
    });

    window.addEventListener('resize', () => {
      hideBookmarkLiquidHighlight();
      closeContextMenu();
    });

    dom.searchForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      executeSearchQuery(dom.searchInput.value);
    });

    dom.searchInput.addEventListener('input', () => {
      if (!dom.searchFeedback.hidden) dom.searchFeedback.hidden = true;
    });

    /* General / Umum: Language Toggle (ID | EN) & Startup Animation Controls */
    document.querySelectorAll('[data-setting-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.lang = btn.dataset.settingLang;
        applyTranslations();
        renderSettingsBookmarkManager();
        renderCustomEnginesManager();
        updateCacheMetrics();
        markSettingsDirtyState();
      });
    });

    dom.startupAnimSelect.addEventListener('change', () => {
      state.settings.startupAnim = dom.startupAnimSelect.value;
      playStartupAnimation();
      markSettingsDirtyState();
    });

    dom.replayStartupAnimBtn.addEventListener('click', () => {
      playStartupAnimation();
    });

    /* Unified declarative bindings for sliders & mirrored visibility toggles */
    getRangeControls().forEach(({ el, out, key, unit, onAfterInput }) => {
      bindRangeSetting(el, out, key, unit, onAfterInput);
    });

    [
      [dom.quickToggleClock, 'showClock', true],
      [dom.quickToggleSeconds, 'clockSeconds', true],
      [dom.quickToggleSearch, 'showSearch', true],
      [dom.quickToggleBookmarks, 'showBookmarks', true],
      [dom.toggleClock, 'showClock', false],
      [dom.toggleClockSeconds, 'clockSeconds', false],
      [dom.toggleSearchPreview, 'showSearch', false],
      [dom.toggleBookmarks, 'showBookmarks', false]
    ].forEach(([checkboxEl, settingKey, immediate]) => {
      checkboxEl.addEventListener('change', () => {
        applyVisibilityToggle(settingKey, checkboxEl.checked, immediate);
      });
    });

    dom.quickToggleManage.addEventListener('change', () => {
      const active = dom.quickToggleManage.checked;
      dom.body.setAttribute('data-manage-sites', String(active));
      showToast(active ? t('toastEditOn') : t('toastEditOff'));
    });

    dom.quickAddSiteBtn.addEventListener('click', () => openSiteModal(null, dom.quickAddSiteBtn));
    dom.emptyAddSiteBtn.addEventListener('click', () => openSiteModal(null, dom.emptyAddSiteBtn));
    dom.openSettingsBtn.addEventListener('click', () => openSettingsDrawer(dom.openSettingsBtn));
    dom.closeSettingsBtn.addEventListener('click', () => closeSettingsDrawer(true));
    dom.drawerBackdrop.addEventListener('click', () => closeSettingsDrawer(true));

    /* Theme, Glass Composition & Font Settings */
    document.querySelectorAll('[data-setting-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.theme = btn.dataset.settingTheme;
        applySettingsToView(false, true);
        markSettingsDirtyState();
      });
    });

    document.querySelectorAll('[data-setting-tint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.glassTint = btn.dataset.settingTint;
        applySettingsToView(false, false);
        markSettingsDirtyState();
      });
    });

    document.querySelectorAll('[data-setting-pad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.paddingStyle = btn.dataset.settingPad;
        applySettingsToView(false, false);
        markSettingsDirtyState();
      });
    });

    dom.fontSelect.addEventListener('change', () => {
      state.settings.font = dom.fontSelect.value;
      syncCssVariables();
      markSettingsDirtyState();
    });

    dom.toggleClock24h.addEventListener('change', () => {
      state.settings.clock24h = dom.toggleClock24h.checked;
      tickClock();
      markSettingsDirtyState();
    });

    /* Precision Search Form Settings */
    dom.searchAnimSelect.addEventListener('change', () => {
      state.settings.searchBorderAnim = dom.searchAnimSelect.value;
      dom.searchForm.setAttribute('data-border-anim', state.settings.searchBorderAnim);
      markSettingsDirtyState();
    });

    /* Precision Floating Bookmark Settings */
    dom.settingsAddBookmarkBtn.addEventListener('click', () => openBookmarkModal(null, dom.settingsAddBookmarkBtn));
    if (dom.syncBrowserBookmarksBtn) {
      dom.syncBrowserBookmarksBtn.hidden = !(
        typeof chrome !== 'undefined' && chrome.bookmarks && chrome.bookmarks.getTree
      );
      dom.syncBrowserBookmarksBtn.addEventListener('click', () => {
        importBrowserBookmarks({ replaceWhenEmpty: false, notify: true });
      });
    }

    dom.bookmarkPositionSelect.addEventListener('change', () => {
      state.settings.bookmarkPosition = dom.bookmarkPositionSelect.value;
      applyBookmarkPlacement(true);
      hideBookmarkLiquidHighlight();
      markSettingsDirtyState();
    });

    dom.bookmarkDisplaySelect.addEventListener('change', () => {
      state.settings.bookmarkDisplay = dom.bookmarkDisplaySelect.value;
      renderBookmarks();
      markSettingsDirtyState();
    });

    /* Precision Website Icon Settings */
    dom.toggleSiteLabels.addEventListener('change', () => {
      state.settings.showSiteLabels = dom.toggleSiteLabels.checked;
      dom.body.setAttribute('data-hide-labels', String(!state.settings.showSiteLabels));
      if (dom.autoHoverHint) {
        dom.autoHoverHint.hidden = Boolean(state.settings.showSiteLabels);
      }
      renderShortcuts();
      markSettingsDirtyState();
    });

    dom.toggleAddTile.addEventListener('change', () => {
      state.settings.showAddTile = dom.toggleAddTile.checked;
      toggleAddTileSmoothly(state.settings.showAddTile);
      markSettingsDirtyState();
    });

    /* Offline, Unsplash Generate, Load More, & Transactional Local Upload Wallpapers */
    dom.wallpaperCategories.addEventListener('click', (ev) => {
      const tab = ev.target.closest('[role="tab"]');
      if (!tab) return;
      activeWallpaperCategory = tab.dataset.category;
      galleryBatchOffset = 0;
      dom.wallpaperStatus.hidden = true;
      renderWallpaperGallery();
    });

    dom.generateUnsplashBtn.addEventListener('click', () => {
      generateFreshUnsplashWallpaper({ immediate: false });
    });

    dom.shuffleBatchBtn.addEventListener('click', () => {
      const pool = WALLPAPER_CATALOG[activeWallpaperCategory] || [];
      if (pool.length > 4) {
        galleryBatchOffset = (galleryBatchOffset + 4) % pool.length;
        renderWallpaperGallery();
      }
    });

    dom.uploadWallpaperInput.addEventListener('change', async () => {
      const file = dom.uploadWallpaperInput.files && dom.uploadWallpaperInput.files[0];
      if (!file) return;

      const myReq = ++uploadRequestSeq;
      if (dom.uploadTriggerLabel) dom.uploadTriggerLabel.setAttribute('data-loading', 'true');
      dom.wallpaperStatus.hidden = false;
      dom.wallpaperStatus.textContent = t('wallUploadProcessing');

      try {
        const optimizedBlob = await prepareUploadedWallpaperBlob(file);
        if (myReq !== uploadRequestSeq) return;

        const prevBlobUrl = activeUploadedBlobUrl;
        const previewUrl = URL.createObjectURL(optimizedBlob);
        activeUploadedBlobUrl = previewUrl;
        pendingUploadedBlob = optimizedBlob;

        state.settings.wallpaperUrl = 'idb://custom_upload';
        state.settings.uploadedFileName = file.name;
        state.settings.uploadedToken = String(Date.now());
        state.settings.wallpaperCredit = `Local / ${file.name}`;
        state.settings.wallpaperCreditUrl = '';

        wallpaperProbeSeq += 1;
        transitionWallpaperSrc(previewUrl);
        if (prevBlobUrl && prevBlobUrl !== previewUrl) {
          URL.revokeObjectURL(prevBlobUrl);
        }

        dom.wallpaperStatus.hidden = true;
        updateWallpaperAttribution(state.settings.wallpaperCredit, '');
        syncUploadedFileInfoUi();
        renderWallpaperGallery();
        markSettingsDirtyState();
        showToast(t('toastUploadOk'));
      } catch (err) {
        if (myReq !== uploadRequestSeq) return;
        dom.wallpaperStatus.hidden = false;
        dom.wallpaperStatus.textContent = (err && err.message === 'ERR_UPLOAD_TOO_LARGE')
          ? t('wallUploadTooLarge')
          : t('wallUploadInvalid');
      } finally {
        if (dom.uploadTriggerLabel) dom.uploadTriggerLabel.removeAttribute('data-loading');
        dom.uploadWallpaperInput.value = '';
      }
    });

    dom.applyCustomWallpaperBtn.addEventListener('click', () => {
      const raw = dom.customWallpaperUrl.value.trim();
      const normalized = normalizeUrl(raw);
      if (!normalized) {
        dom.wallpaperStatus.hidden = false;
        dom.wallpaperStatus.textContent = t('wallInvalidUrl');
        dom.customWallpaperUrl.focus();
        return;
      }

      const credit = `Custom / ${extractDomain(normalized)}`;
      applyWallpaperView(normalized, credit, normalized, true, {
        onLoad: () => {
          clearUploadMetaState();
          state.settings.wallpaperUrl = normalized;
          state.settings.wallpaperCredit = credit;
          state.settings.wallpaperCreditUrl = normalized;
          renderWallpaperGallery();
          markSettingsDirtyState();
        },
        onError: () => {
          dom.customWallpaperUrl.focus();
        }
      });
    });

    if (dom.exportBackupBtn) {
      dom.exportBackupBtn.addEventListener('click', () => {
        exportHeliumDatabase();
      });
    }

    if (dom.importBackupBtn) {
      dom.importBackupBtn.addEventListener('click', () => {
        triggerImportBackupDialog();
      });
    }

    if (dom.importBackupFile) {
      dom.importBackupFile.addEventListener('change', async () => {
        const file = dom.importBackupFile.files && dom.importBackupFile.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          await applyImportedBackupText(text);
        } catch {
          dom.backupFeedback.hidden = false;
          dom.backupFeedback.textContent = t('errImportInvalid');
        } finally {
          dom.importBackupFile.value = '';
        }
      });
    }

    dom.clearCacheBtn.addEventListener('click', clearApplicationAndBrowserCache);

    dom.saveSettingsBtn.addEventListener('click', async () => {
      await syncIdbWallpaperOnCommit();
      savedSettingsSnapshot = JSON.stringify(state.settings);
      settingsDirty = false;
      persistState();
      markSettingsDirtyState();
      showToast(t('toastSaved'));
    });

    dom.resetSettingsBtn.addEventListener('click', async () => {
      const fresh = createDefaultState();
      pendingUploadedBlob = null;
      await deleteUploadedBlobFromIdb();
      state.settings = fresh.settings;
      activeWallpaperCategory = state.settings.wallpaperCategory;
      galleryBatchOffset = 0;
      dom.customWallpaperUrl.value = '';
      dom.wallpaperStatus.hidden = true;
      dom.backupFeedback.hidden = true;
      dom.cacheFeedback.hidden = true;
      savedSettingsSnapshot = JSON.stringify(state.settings);
      settingsDirty = false;
      persistState();
      applySettingsToView(true, false);
      renderWallpaperGallery();
      markSettingsDirtyState();
      showToast(t('toastReset'));
    });

    /* Add/Edit Site Modal */
    [dom.siteUrlInput, dom.siteNameInput, dom.siteCustomIconInput].forEach((el) => {
      el.addEventListener('input', updateLiveSiteModalPreview);
    });
    [dom.sitePaddingSelect, dom.siteShowLabelInput].forEach((el) => {
      el.addEventListener('change', updateLiveSiteModalPreview);
    });

    dom.closeSiteModalBtn.addEventListener('click', closeSiteModal);
    dom.cancelSiteModalBtn.addEventListener('click', closeSiteModal);
    dom.siteModal.addEventListener('click', (ev) => {
      if (ev.target === dom.siteModal) closeSiteModal();
    });

    dom.siteForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const normalizedUrl = normalizeUrl(dom.siteUrlInput.value);
      if (!normalizedUrl) {
        dom.siteFormError.hidden = false;
        dom.siteFormError.textContent = t('errInvalidSiteUrl');
        dom.siteUrlInput.focus();
        return;
      }

      const customIconRaw = dom.siteCustomIconInput.value.trim();
      let normalizedCustomIcon = '';
      if (customIconRaw) {
        normalizedCustomIcon = normalizeUrl(customIconRaw) || '';
        if (!normalizedCustomIcon) {
          dom.siteFormError.hidden = false;
          dom.siteFormError.textContent = t('errInvalidIconUrl');
          dom.siteCustomIconInput.focus();
          return;
        }
      }

      const finalName = dom.siteNameInput.value.trim() || deriveSiteTitle(normalizedUrl);
      const editId = dom.siteEditId.value;
      const payload = {
        id: editId || `site-${Date.now()}`,
        name: finalName,
        url: normalizedUrl,
        customIcon: normalizedCustomIcon,
        paddingStyle: dom.sitePaddingSelect.value,
        showLabel: dom.siteShowLabelInput.checked
      };

      if (editId) {
        state.sites = state.sites.map((item) => (item.id === editId ? payload : item));
        showToast(t('toastSiteUpdated', { name: finalName }));
      } else {
        state.sites.push(payload);
        showToast(t('toastSiteAdded', { name: finalName }));
      }

      persistState();
      renderShortcuts();
      closeSiteModal();
    });

    dom.deleteSiteBtn.addEventListener('click', () => {
      const editId = dom.siteEditId.value;
      if (!editId) return;
      deleteSiteById(editId);
      closeSiteModal();
    });

    /* Add/Edit Bookmark Modal */
    dom.openBookmarkModalBtn.addEventListener('click', () => openBookmarkModal(null, dom.openBookmarkModalBtn));
    dom.closeBookmarkModalBtn.addEventListener('click', closeBookmarkModal);
    dom.cancelBookmarkModalBtn.addEventListener('click', closeBookmarkModal);
    dom.bookmarkModal.addEventListener('click', (ev) => {
      if (ev.target === dom.bookmarkModal) closeBookmarkModal();
    });

    dom.bookmarkForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const normalizedUrl = normalizeUrl(dom.bookmarkUrlInput.value);
      if (!normalizedUrl) {
        dom.bookmarkFormError.hidden = false;
        dom.bookmarkFormError.textContent = t('errInvalidBmUrl');
        dom.bookmarkUrlInput.focus();
        return;
      }
      const title = dom.bookmarkTitleInput.value.trim() || deriveSiteTitle(normalizedUrl);
      const editId = dom.bookmarkEditId.value;

      if (editId) {
        state.bookmarks = state.bookmarks.map((b) =>
          b.id === editId ? { ...b, title, url: normalizedUrl } : b
        );
        showToast(t('toastBmUpdated', { name: title }));
      } else {
        state.bookmarks.push({
          id: `bm-${Date.now()}`,
          title,
          url: normalizedUrl
        });
        showToast(t('toastBmAdded', { name: title }));
      }

      persistState();
      renderBookmarks();
      if (!dom.settingsDrawer.hidden) renderSettingsBookmarkManager();
      closeBookmarkModal();
    });

    /* Add Custom Search Engine Modal */
    dom.closeEngineModalBtn.addEventListener('click', closeEngineModal);
    dom.cancelEngineModalBtn.addEventListener('click', closeEngineModal);
    dom.engineModal.addEventListener('click', (ev) => {
      if (ev.target === dom.engineModal) closeEngineModal();
    });

    dom.engineForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = dom.engineCustomName.value.trim();
      if (!name) {
        dom.engineFormError.hidden = false;
        dom.engineFormError.textContent = t('errEmptyEngineName');
        dom.engineCustomName.focus();
        return;
      }

      const normalizedTpl = normalizeEngineUrl(dom.engineCustomUrl.value);
      if (!normalizedTpl) {
        dom.engineFormError.hidden = false;
        dom.engineFormError.textContent = t('errInvalidEngineUrl');
        dom.engineCustomUrl.focus();
        return;
      }

      const newEngine = {
        id: `custom-eng-${Date.now()}`,
        name,
        urlTemplate: normalizedTpl,
        isCustom: true
      };

      state.customEngines = [...(state.customEngines || []), newEngine];
      state.settings.searchEngine = newEngine.id;
      savedSettingsSnapshot = JSON.stringify(state.settings);
      persistState();
      renderSearchEngineTrigger();
      if (!dom.settingsDrawer.hidden) renderCustomEnginesManager();
      closeEngineModal();
      showToast(t('toastEngineAdded', { name }));
    });

    /* Global Keyboard Shortcuts & Escape Handling */
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (!dom.contextMenu.hidden) {
          ev.preventDefault();
          closeContextMenu(true);
          return;
        }
        if (!dom.engineModal.hidden) {
          ev.preventDefault();
          closeEngineModal();
          return;
        }
        if (!dom.siteModal.hidden) {
          ev.preventDefault();
          closeSiteModal();
          return;
        }
        if (!dom.bookmarkModal.hidden) {
          ev.preventDefault();
          closeBookmarkModal();
          return;
        }
        if (!dom.engineDropdown.hidden) {
          ev.preventDefault();
          closeEngineMenu();
          dom.engineTrigger.focus();
          return;
        }
        if (!dom.widgetPopover.hidden) {
          ev.preventDefault();
          closeWidgetPopover();
          dom.toggleWidgetPopoverBtn.focus();
          return;
        }
        if (!dom.settingsDrawer.hidden) {
          ev.preventDefault();
          closeSettingsDrawer(true);
          return;
        }
      }

      if (!dom.engineModal.hidden) {
        trapDialogFocus(ev, dom.engineModal);
      } else if (!dom.siteModal.hidden) {
        trapDialogFocus(ev, dom.siteModal);
      } else if (!dom.bookmarkModal.hidden) {
        trapDialogFocus(ev, dom.bookmarkModal);
      } else if (!dom.settingsDrawer.hidden) {
        trapDialogFocus(ev, dom.settingsDrawer);
      } else if (
        ev.key === '/' &&
        state.settings.showSearch &&
        document.activeElement &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
      ) {
        ev.preventDefault();
        dom.searchInput.focus();
      }
    });
  }

  async function init() {
    const hadLocalStorage = Boolean(localStorage.getItem(STORAGE_KEY));
    applySettingsToView(true, false);
    playStartupAnimation();
    bindEvents();
    const restoredFromDb = await hydrateFromHeliumDatabase();
    if (!hadLocalStorage && !restoredFromDb) {
      importBrowserBookmarks({ replaceWhenEmpty: true, notify: false });
    }
  }

  init();
})();
