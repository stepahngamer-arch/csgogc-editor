(function() {
    'use strict';

    const URLS = {
        skins: { local: 'skins.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/skins.json' },
        baseWeapons: { local: 'base_weapons.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/base_weapons.json' },
        agents: { local: 'agents.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/agents.json' },
        stickers: { local: 'stickers.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/stickers.json' },
        crates: { local: 'crates.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/crates.json' },
        graffiti: { local: 'graffiti.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/graffiti.json' },
        patches: { local: 'patches.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/patches.json' },
        collectibles: { local: 'collectibles.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/collectibles.json' },
        musicKits: { local: 'music_kits.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/music_kits.json' },
        keys: { local: 'keys.json', remote: 'https://cdn.jsdelivr.net/gh/ByMykel/CSGO-API@main/public/api/en/keys.json' },
        images: { local: null, remote: 'https://cdn.jsdelivr.net/gh/ByMykel/counter-strike-image-tracker@main/static/images.json' }
    };

    const WEAR_FLOAT = { 'Factory New': 0.035, 'Minimal Wear': 0.11, 'Field-Tested': 0.265, 'Well-Worn': 0.415, 'Battle-Scarred': 0.725 };

    const WEAPON_DEF_INDEX = {
        'weapon_deagle': 1, 'weapon_elite': 2, 'weapon_fiveseven': 3, 'weapon_glock': 4,
        'weapon_ak47': 7, 'weapon_aug': 8, 'weapon_awp': 9, 'weapon_famas': 10,
        'weapon_g3sg1': 11, 'weapon_galilar': 13, 'weapon_m249': 14, 'weapon_m4a1': 16,
        'weapon_mac10': 17, 'weapon_p90': 19, 'weapon_mp5sd': 23, 'weapon_ump45': 24,
        'weapon_xm1014': 25, 'weapon_bizon': 26, 'weapon_mag7': 27, 'weapon_negev': 28,
        'weapon_sawedoff': 29, 'weapon_tec9': 30, 'weapon_taser': 31, 'weapon_hkp2000': 32,
        'weapon_mp7': 33, 'weapon_mp9': 34, 'weapon_nova': 35, 'weapon_p250': 36,
        'weapon_scar20': 38, 'weapon_sg556': 39, 'weapon_ssg08': 40, 'weapon_knife': 42,
        'weapon_m4a1_silencer': 60, 'weapon_usp_silencer': 61, 'weapon_cz75a': 63,
        'weapon_revolver': 64, 'weapon_bayonet': 500, 'weapon_knife_css': 503,
        'weapon_knife_flip': 505, 'weapon_knife_gut': 506, 'weapon_knife_karambit': 507,
        'weapon_knife_m9_bayonet': 508, 'weapon_knife_tactical': 509,
        'weapon_knife_falchion': 512, 'weapon_knife_survival_bowie': 514,
        'weapon_knife_butterfly': 515, 'weapon_knife_push': 516, 'weapon_knife_cord': 517,
        'weapon_knife_canis': 518, 'weapon_knife_ursus': 519,
        'weapon_knife_gypsy_jackknife': 520, 'weapon_knife_outdoor': 521,
        'weapon_knife_stiletto': 522, 'weapon_knife_widowmaker': 523,
        'weapon_knife_skeleton': 525, 'weapon_knife_kukri': 526, 'weapon_gloves': 0
    };

    const GLOVE_DEF_INDEX = {
        'Bloodhound Gloves': 5027,
        'Sport Gloves': 5030,
        'Driver Gloves': 5031,
        'Hand Wraps': 5032,
        'Moto Gloves': 5033,
        'Specialist Gloves': 5034,
        'Hydra Gloves': 5035,
        'Broken Fang Gloves': 5036
    };

    const WEAPON_NAME_TO_CMD = {
        'AK-47': 'weapon_ak47', 'AWP': 'weapon_awp', 'M4A4': 'weapon_m4a1',
        'M4A1-S': 'weapon_m4a1_silencer', 'Desert Eagle': 'weapon_deagle',
        'USP-S': 'weapon_usp_silencer', 'Glock-18': 'weapon_glock',
        'P250': 'weapon_p250', 'Five-SeveN': 'weapon_fiveseven', 'Tec-9': 'weapon_tec9',
        'MP9': 'weapon_mp9', 'MP7': 'weapon_mp7', 'UMP-45': 'weapon_ump45',
        'P90': 'weapon_p90', 'Nova': 'weapon_nova', 'XM1014': 'weapon_xm1014',
        'MAG-7': 'weapon_mag7', 'Sawed-Off': 'weapon_sawedoff', 'SSG 08': 'weapon_ssg08',
        'SG 553': 'weapon_sg556', 'AUG': 'weapon_aug', 'FAMAS': 'weapon_famas',
        'Galil AR': 'weapon_galilar', 'G3SG1': 'weapon_g3sg1', 'SCAR-20': 'weapon_scar20',
        'PP-Bizon': 'weapon_bizon', 'MAC-10': 'weapon_mac10', 'Negev': 'weapon_negev',
        'M249': 'weapon_m249', 'Dual Berettas': 'weapon_elite', 'CZ75-Auto': 'weapon_cz75a',
        'R8 Revolver': 'weapon_revolver', 'Zeus x27': 'weapon_taser',
        'MP5-SD': 'weapon_mp5sd', 'P2000': 'weapon_hkp2000',
        'Karambit': 'weapon_knife_karambit', 'Bayonet': 'weapon_bayonet',
        'Butterfly Knife': 'weapon_knife_butterfly', 'Flip Knife': 'weapon_knife_flip',
        'Gut Knife': 'weapon_knife_gut', 'Huntsman Knife': 'weapon_knife_tactical',
        'Falchion Knife': 'weapon_knife_falchion',
        'Bowie Knife': 'weapon_knife_survival_bowie',
        'Shadow Daggers': 'weapon_knife_push', 'Talon Knife': 'weapon_knife_widowmaker',
        'Ursus Knife': 'weapon_knife_ursus',
        'Navaja Knife': 'weapon_knife_gypsy_jackknife',
        'Stiletto Knife': 'weapon_knife_stiletto', 'Classic Knife': 'weapon_knife_css',
        'Paracord Knife': 'weapon_knife_cord', 'Survival Knife': 'weapon_knife_canis',
        'Nomad Knife': 'weapon_knife_outdoor', 'Skeleton Knife': 'weapon_knife_skeleton',
        'Kukri Knife': 'weapon_knife_kukri',
        'M9 Bayonet': 'weapon_knife_m9_bayonet'
    };

    const TAB_LABELS = {
        skins: 'Оружие', knives: 'Нож', gloves: 'Перч.', agents: 'Агент',
        stickers: 'Накл.', graffiti: 'Графф.', patches: 'Нашив.',
        medals: 'Медаль', music: 'Музыка', crates: 'Кейс', keys: 'Ключ'
    };

    let db = {
        skins: [], knives: [], gloves: [], agents: [],
        stickers: [], crates: [], graffiti: [], patches: [],
        medals: [], music: [], keys: []
    };
    let inventory = [];
    let currentTab = 'skins';
    let currentWeapon = 'all';
    let searchQuery = '';
    let currentModalItem = null;
    let renderedCount = 0;
    const BATCH_SIZE = 100;
    let currentFilteredList = [];

    // Запоминаем последние выбранные настройки качества/экипировки между окнами
    const lastSettings = {
        wear: 'Field-Tested',
        float: WEAR_FLOAT['Field-Tested'],
        statTrak: false,
        equipCT: false,
        equipT: false
    };

    const els = {
        gridContainer: document.getElementById('gridContainer'),
        loadMoreBtn: document.getElementById('loadMoreBtn'),
        loadMoreContainer: document.getElementById('loadMoreContainer'),
        weaponSelect: document.getElementById('weaponSelect'),
        subBar: document.getElementById('subBar'),
        inventoryList: document.getElementById('inventoryList'),
        invCount: document.getElementById('invCount'),
        searchInput: document.getElementById('searchInput'),
        tabContainer: document.getElementById('tabContainer'),
        downloadBtn: document.getElementById('downloadBtn'),
        importBtn: document.getElementById('importBtn'),
        importFile: document.getElementById('importFile'),
        clearBtn: document.getElementById('clearBtn'),
        modalOverlay: document.getElementById('modalOverlay'),
        modalTitle: document.getElementById('modalTitle'),
        modalMeta: document.getElementById('modalMeta'),
        weaponSettings: document.getElementById('weaponSettings'),
        equipSettings: document.getElementById('equipSettings'),
        wearSelect: document.getElementById('wearSelect'),
        floatInput: document.getElementById('floatInput'),
        statTrakCheck: document.getElementById('statTrakCheck'),
        customNameInput: document.getElementById('customNameInput'),
        equipCT: document.getElementById('equipCT'),
        equipT: document.getElementById('equipT'),
        previewBox: document.getElementById('previewBox'),
        cancelBtn: document.getElementById('cancelBtn'),
        addBtn: document.getElementById('addBtn'),
        loading: document.getElementById('loading'),
        loadingText: document.getElementById('loading-text')
    };

    async function fetchWithTimeout(resource, options = {}) {
        const { timeout = 15000, ...fetchOptions } = options;
        const controller = new AbortController();
        const timerId = setTimeout(() => controller.abort(), timeout);
        try {
            const response = await fetch(resource, { ...fetchOptions, signal: controller.signal });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response;
        } finally { clearTimeout(timerId); }
    }

    async function fetchSmart(urlObj) {
        if (urlObj.local) {
            try {
                const res = await fetch(urlObj.local);
                if (res.ok) return await res.json();
            } catch (e) { /* ignore */ }
        }
        const res = await fetchWithTimeout(urlObj.remote, { timeout: 20000 });
        return await res.json();
    }

    function isValidDefIndex(defIndex) {
        if (defIndex === null || defIndex === undefined) return false;
        const n = Number(defIndex);
        return Number.isFinite(n) && n > 0;
    }

    function sanitizeFloat(value) {
        let f = parseFloat(value);
        if (isNaN(f)) return 0.001;
        if (f < 0) return 0.001;
        if (f > 1) return 1.0;
        return f;
    }

    function wearFromFloat(f) {
        if (f < 0.07) return 'Factory New';
        if (f < 0.15) return 'Minimal Wear';
        if (f < 0.38) return 'Field-Tested';
        if (f < 0.45) return 'Well-Worn';
        return 'Battle-Scarred';
    }

    function rarityToNumber(r) {
        if (typeof r === 'object' && r.name) r = r.name;
        const v = String(r || 'Default').toLowerCase();
        if (v.includes('contraband')) return 7;
        if (v.includes('covert')) return 6;
        if (v.includes('classified')) return 5;
        if (v.includes('restricted')) return 4;
        if (v.includes('mil-spec') || v.includes('mil spec')) return 3;
        if (v.includes('industrial')) return 2;
        if (v.includes('consumer')) return 1;
        if (v.includes('ancient') || v.includes('extraordinary')) return 7;
        return 0;
    }

    function getRarityColor(r) {
        if (!r) return '#ccc';
        if (typeof r === 'object' && r.name) r = r.name;
        const s = String(r).toLowerCase();
        if (s.includes('covert')) return 'var(--covert)';
        if (s.includes('classified')) return 'var(--classified)';
        if (s.includes('restricted')) return 'var(--restricted)';
        if (s.includes('mil-spec')) return 'var(--mil-spec)';
        if (s.includes('industrial')) return 'var(--industrial)';
        if (s.includes('consumer')) return 'var(--consumer)';
        if (s.includes('ancient') || s.includes('extraordinary')) return 'var(--ancient)';
        if (s.includes('contraband')) return 'var(--contraband)';
        return '#ccc';
    }

    function getRarityClass(r) {
        if (!r) return 'rarity-Default';
        if (typeof r === 'object' && r.name) r = r.name;
        const s = String(r).toLowerCase();
        if (s.includes('covert')) return 'rarity-Covert';
        if (s.includes('classified')) return 'rarity-Classified';
        if (s.includes('restricted')) return 'rarity-Restricted';
        if (s.includes('mil-spec')) return 'rarity-Mil-Spec';
        if (s.includes('industrial')) return 'rarity-Industrial';
        if (s.includes('consumer')) return 'rarity-Consumer';
        if (s.includes('ancient') || s.includes('extraordinary')) return 'rarity-Ancient';
        if (s.includes('contraband')) return 'rarity-Contraband';
        return 'rarity-Default';
    }

    function parseGloveName(key) {
        const parts = key.split('/');
        if (parts.length < 3) return null;
        const raw = parts[parts.length - 1];
        const match = raw.match(/^(sporty|slick|leather|specialist|bloodhound|hydra|brokenfang|studded|motorized|sport)_(.+)$/i);
        if (match) {
            const typeMap = {
                sporty: 'Sport Gloves', slick: 'Driver Gloves', leather: 'Hand Wraps',
                specialist: 'Specialist Gloves', bloodhound: 'Bloodhound Gloves',
                hydra: 'Hydra Gloves', brokenfang: 'Broken Fang Gloves',
                studded: 'Moto Gloves', motorized: 'Moto Gloves', sport: 'Sport Gloves'
            };
            const type = typeMap[match[1].toLowerCase()] || match[1];
            const name = match[2].replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            return `★ ${type} | ${name}`;
        }
        return `★ ${raw.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}`;
    }

    function getWeaponCmdFromName(name) {
        if (!name) return null;
        const clean = name
            .replace(/^★\s*/, '')
            .replace(/^StatTrak™\s*/i, '')
            .replace(/^Souvenir\s*/i, '')
            .replace(/^StatTrak\s*/i, '')
            .trim();

        const base = clean.split('|')[0].trim();
        const lowerBase = base.toLowerCase();

        for (const key of Object.keys(WEAPON_NAME_TO_CMD)) {
            if (key.toLowerCase() === lowerBase) return WEAPON_NAME_TO_CMD[key];
        }
        for (const key of Object.keys(WEAPON_NAME_TO_CMD)) {
            if (lowerBase === key.toLowerCase() || lowerBase.startsWith(key.toLowerCase() + ' ')) {
                return WEAPON_NAME_TO_CMD[key];
            }
        }
        if (/gloves|hand wraps/i.test(clean)) return 'weapon_gloves';
        return null;
    }

    function isGloveItemName(name) {
        if (!name) return false;
        return /gloves|hand wraps/i.test(name);
    }

    function isKnifeItem(name) {
        if (!name) return false;
        if (name.includes('★')) return true;

        const clean = name
            .replace(/^StatTrak™\s*/i, '')
            .replace(/^StatTrak\s*/i, '')
            .replace(/^Souvenir\s*/i, '')
            .trim();

        const base = clean.split('|')[0].trim();
        const cmd = getWeaponCmdFromName(base);
        if (cmd && (cmd.startsWith('weapon_knife') || cmd === 'weapon_bayonet')) return true;
        if (/\b(knife|bayonet|karambit|daggers)\b/i.test(base)) return true;
        return false;
    }

    // Исключаем не-скиновые служебные предметы (C4, гранаты, Medi-Shot/Healthshot, броня и т.п.)
    function isNonSkinnableUtility(name) {
        if (!name) return false;
        return /c4 explosive|decoy grenade|flashbang|high explosive grenade|incendiary grenade|molotov|smoke grenade|kevlar|defuse kit|medi-shot|healthshot|heavy assault suit/i.test(name);
    }

    function resolveDefIndex(s, isGloves) {
        let defIndex = WEAPON_DEF_INDEX[getWeaponCmdFromName(s.name)];
        if (!isValidDefIndex(defIndex) && s.weapon?.id) {
            defIndex = WEAPON_DEF_INDEX[s.weapon.id];
        }
        if (!isValidDefIndex(defIndex)) defIndex = s.def_index;
        if (!isValidDefIndex(defIndex)) defIndex = s.weapon?.weapon_id;
        if (!isValidDefIndex(defIndex)) defIndex = s.weapon_id;
        if (isGloves && !isValidDefIndex(defIndex)) {
            for (const [gName, gId] of Object.entries(GLOVE_DEF_INDEX)) {
                if (s.name.includes(gName)) { defIndex = gId; break; }
            }
        }
        return Number(defIndex) || 0;
    }

    async function loadData() {
        try {
            els.loadingText.textContent = 'Загрузка баз данных...';
            const reqs = [
                fetchSmart(URLS.skins), fetchSmart(URLS.baseWeapons), fetchSmart(URLS.agents),
                fetchSmart(URLS.stickers), fetchSmart(URLS.crates), fetchSmart(URLS.images),
                fetchSmart(URLS.graffiti), fetchSmart(URLS.patches), fetchSmart(URLS.collectibles),
                fetchSmart(URLS.musicKits), fetchSmart(URLS.keys)
            ];
            const results = await Promise.allSettled(reqs);

            if (results[0].status === 'fulfilled' && Array.isArray(results[0].value)) {
                results[0].value.forEach(s => {
                    if (!s || !s.name || !s.image) return;
                    if (isNonSkinnableUtility(s.name) || s.weapon?.id === 'weapon_healthshot') return;
                    const isGloves = isGloveItemName(s.name);
                    const isKnife = !isGloves && isKnifeItem(s.name);
                    const target = isGloves ? db.gloves : (isKnife ? db.knives : db.skins);
                    const defIndex = resolveDefIndex(s, isGloves);
                    target.push({
                        id: s.id || s.name,
                        name: s.name,
                        image: s.image,
                        rarity: s.rarity?.name || 'Default',
                        defIndex: Number(defIndex) || 0,
                        weaponName: getWeaponCmdFromName(s.name),
                        paintIndex: Number(s.paint_index) || 0,
                        seed: s.pattern?.seed ?? 0,
                        category: isGloves ? 'gloves' : (isKnife ? 'knife' : 'weapon')
                    });
                });
            }

            if (results[1].status === 'fulfilled' && Array.isArray(results[1].value)) {
                results[1].value.forEach(bw => {
                    if (!bw || !bw.name || !bw.image) return;
                    if (isNonSkinnableUtility(bw.name) || bw.weapon?.id === 'weapon_healthshot' || bw.id === 'weapon_healthshot') return;
                    const isGloves = isGloveItemName(bw.name);
                    const isKnife = !isGloves && isKnifeItem(bw.name);
                    const target = isGloves ? db.gloves : (isKnife ? db.knives : db.skins);
                    if (!target.find(x => x.name === bw.name)) {
                        const defIndex = resolveDefIndex(bw, isGloves);
                        target.push({
                            id: bw.id || bw.name,
                            name: bw.name,
                            image: bw.image,
                            rarity: 'Default',
                            defIndex: Number(defIndex) || 0,
                            weaponName: getWeaponCmdFromName(bw.name),
                            paintIndex: Number(bw.paint_index) || 0,
                            seed: 0,
                            category: isGloves ? 'gloves' : (isKnife ? 'knife' : 'weapon')
                        });
                    }
                });
            }

            if (results[2].status === 'fulfilled' && Array.isArray(results[2].value)) {
                results[2].value.forEach(a => {
                    if (a && a.name && a.image) {
                        db.agents.push({
                            id: a.id || a.name,
                            name: a.name,
                            image: a.image,
                            rarity: a.rarity?.name || 'Default',
                            defIndex: Number(a.def_index) || 0,
                            category: 'agents',
                            team: a.team?.name || a.team?.id || null
                        });
                    }
                });
            }

            if (results[3].status === 'fulfilled' && Array.isArray(results[3].value)) {
                results[3].value.forEach(s => {
                    if (s && s.name && s.image) {
                        db.stickers.push({
                            id: s.id || s.name,
                            name: s.name,
                            image: s.image,
                            rarity: s.rarity?.name || 'Default',
                            defIndex: Number(s.def_index) || 0,
                            category: 'stickers'
                        });
                    }
                });
            }

            if (results[4].status === 'fulfilled' && Array.isArray(results[4].value)) {
                results[4].value.forEach(c => {
                    if (c && c.name && c.image) {
                        db.crates.push({
                            id: c.id || c.name,
                            name: c.name,
                            image: c.image,
                            rarity: c.rarity?.name || 'Default',
                            defIndex: Number(c.def_index) || 0,
                            category: 'crates'
                        });
                    }
                });
            }

            if (results[5].status === 'fulfilled' && results[5].value) {
                const imgMap = results[5].value;
                Object.keys(imgMap).forEach(key => {
                    if (key.startsWith('econ/gloves/')) {
                        const name = parseGloveName(key);
                        if (name && !db.gloves.find(x => x.name === name)) {
                            let gloveDefIndex = 0;
                            for (const [gName, gId] of Object.entries(GLOVE_DEF_INDEX)) {
                                if (name.includes(gName)) { gloveDefIndex = gId; break; }
                            }
                            db.gloves.push({
                                id: 'glove_' + key,
                                name: name,
                                image: imgMap[key],
                                rarity: 'Ancient',
                                defIndex: Number(gloveDefIndex) || 0,
                                weaponName: 'weapon_gloves',
                                paintIndex: 0,
                                category: 'gloves'
                            });
                        }
                    }
                });
            }

            if (results[6].status === 'fulfilled' && Array.isArray(results[6].value)) {
                results[6].value.forEach(g => {
                    if (g && g.name && g.image) {
                        db.graffiti.push({
                            id: g.id || g.name,
                            name: g.name,
                            image: g.image,
                            rarity: g.rarity?.name || 'Default',
                            defIndex: Number(g.def_index) || 0,
                            category: 'graffiti'
                        });
                    }
                });
            }

            if (results[7].status === 'fulfilled' && Array.isArray(results[7].value)) {
                results[7].value.forEach(p => {
                    if (p && p.name && p.image) {
                        db.patches.push({
                            id: p.id || p.name,
                            name: p.name,
                            image: p.image,
                            rarity: p.rarity?.name || 'Default',
                            defIndex: Number(p.def_index) || 0,
                            category: 'patches'
                        });
                    }
                });
            }

            if (results[8].status === 'fulfilled' && Array.isArray(results[8].value)) {
                results[8].value.forEach(c => {
                    if (c && c.name && c.image) {
                        db.medals.push({
                            id: c.id || c.name,
                            name: c.name,
                            image: c.image,
                            rarity: c.rarity?.name || 'Default',
                            defIndex: Number(c.def_index) || 0,
                            category: 'medals',
                            type: c.type || null
                        });
                    }
                });
            }

            if (results[9].status === 'fulfilled' && Array.isArray(results[9].value)) {
                results[9].value.forEach(m => {
                    if (m && m.name && m.image) {
                        db.music.push({
                            id: m.id || m.name,
                            name: m.name,
                            image: m.image,
                            rarity: m.rarity?.name || 'Default',
                            defIndex: Number(m.def_index) || 0,
                            category: 'music'
                        });
                    }
                });
            }

            if (results[10].status === 'fulfilled' && Array.isArray(results[10].value)) {
                results[10].value.forEach(k => {
                    if (k && k.name && k.image) {
                        db.keys.push({
                            id: k.id || k.name,
                            name: k.name,
                            image: k.image,
                            rarity: k.rarity?.name || 'Default',
                            defIndex: Number(k.def_index) || 0,
                            category: 'keys'
                        });
                    }
                });
            }

            populateWeaponDropdown();
            switchTab('skins');
        } catch (e) {
            console.error(e);
            els.loadingText.textContent = 'Ошибка загрузки. Проверьте интернет.';
        } finally {
            setTimeout(() => { els.loading.classList.add('hidden'); }, 500);
        }
    }

    function populateWeaponDropdown() {
        const weapons = new Set();

        db.skins.forEach(s => {
            if (!s.name) return;
            const base = s.name.split('|')[0].trim();
            if (isKnifeItem(base) || isGloveItemName(base) || isNonSkinnableUtility(base)) return;
            weapons.add(base);
        });

        els.weaponSelect.innerHTML = '<option value="all">Все оружие</option>';
        Array.from(weapons).sort().forEach(w => {
            const opt = document.createElement('option');
            opt.value = w;
            opt.textContent = w;
            els.weaponSelect.appendChild(opt);
        });
    }

    function getSourceByTab(tab) {
        switch (tab) {
            case 'skins': return db.skins;
            case 'knives': return db.knives;
            case 'gloves': return db.gloves;
            case 'agents': return db.agents;
            case 'stickers': return db.stickers;
            case 'graffiti': return db.graffiti;
            case 'patches': return db.patches;
            case 'medals': return db.medals;
            case 'music': return db.music;
            case 'crates': return db.crates;
            case 'keys': return db.keys;
            default: return [];
        }
    }

    function switchTab(tab) {
        currentTab = tab;
        currentWeapon = 'all';
        searchQuery = '';
        els.searchInput.value = '';
        els.tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        els.subBar.style.display = tab === 'skins' ? 'flex' : 'none';
        els.weaponSelect.value = 'all';
        renderGrid(true);
    }

    function renderGrid(reset = false) {
        if (reset) {
            renderedCount = 0;
            els.gridContainer.innerHTML = '';
        }

        let source = getSourceByTab(currentTab);

        if (currentTab === 'skins') {
            source = source.filter(item =>
                !isKnifeItem(item.name) &&
                !isGloveItemName(item.name) &&
                !isNonSkinnableUtility(item.name)
            );
        }

        currentFilteredList = source.filter(item => {
            if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            if (currentTab === 'skins' && currentWeapon !== 'all' && !item.name.startsWith(currentWeapon + ' |')) return false;
            return true;
        });

        currentFilteredList.sort((a, b) => a.name.localeCompare(b.name));

        if (currentFilteredList.length === 0) {
            if (reset) {
                els.gridContainer.innerHTML = '<p style="color: #555; grid-column: 1/-1; text-align: center; padding: 40px;">Ничего не найдено</p>';
            }
            els.loadMoreContainer.style.display = 'none';
            return;
        }

        const nextBatch = currentFilteredList.slice(renderedCount, renderedCount + BATCH_SIZE);
        const fragment = document.createDocumentFragment();

        nextBatch.forEach(item => {
            const card = document.createElement('div');
            card.className = `skin-card ${getRarityClass(item.rarity)}`;
            const typeLabel = TAB_LABELS[currentTab] || 'Предмет';

            card.innerHTML = `
                <div class="img-wrapper"><img src="${item.image}" loading="lazy" alt=""></div>
                <div class="info">
                    <div class="name" title="${item.name}">${item.name}</div>
                    <div class="rarity-line">
                        <span class="rarity" style="color: ${getRarityColor(item.rarity)};">${item.rarity}</span>
                        <span class="type-tag">${typeLabel}</span>
                    </div>
                </div>`;
            card.addEventListener('click', () => openModal(item));
            fragment.appendChild(card);
        });

        els.gridContainer.appendChild(fragment);
        renderedCount += nextBatch.length;
        els.loadMoreContainer.style.display = renderedCount < currentFilteredList.length ? 'flex' : 'none';
    }

    els.tabContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) switchTab(e.target.dataset.tab);
    });
    els.weaponSelect.addEventListener('change', (e) => {
        currentWeapon = e.target.value;
        renderGrid(true);
    });
    els.searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid(true);
    });
    els.loadMoreBtn.addEventListener('click', () => renderGrid(false));

    function getCategoryFlags(item) {
        const isWeaponLike = ['weapon', 'knife', 'gloves'].includes(item.category);
        const isEquipable = ['weapon', 'knife', 'gloves', 'agents', 'custom'].includes(item.category);
        return { isWeaponLike, isEquipable };
    }

    function saveLastSettings() {
        lastSettings.wear = els.wearSelect.value || 'Field-Tested';
        const f = parseFloat(els.floatInput.value);
        lastSettings.float = !isNaN(f) ? f : (WEAR_FLOAT[lastSettings.wear] ?? 0.265);
        lastSettings.statTrak = els.statTrakCheck.checked;
        lastSettings.equipCT = els.equipCT.checked;
        lastSettings.equipT = els.equipT.checked;
    }

    function openModal(item) {
        currentModalItem = item;
        els.modalTitle.textContent = item.name;
        els.modalMeta.innerHTML = `<span style="color: ${getRarityColor(item.rarity)};">${item.rarity}</span> · def_index: ${item.defIndex || '?'}`;

        const { isWeaponLike, isEquipable } = getCategoryFlags(item);
        els.weaponSettings.style.display = isWeaponLike ? 'block' : 'none';
        els.equipSettings.style.display = isEquipable ? 'block' : 'none';

        const validDef = isValidDefIndex(item.defIndex);
        els.addBtn.disabled = !validDef;
        els.addBtn.style.opacity = validDef ? '1' : '0.4';
        els.addBtn.title = validDef ? '' : 'У предмета отсутствует корректный def_index — добавление невозможно';

        if (isWeaponLike) {
            const wear = lastSettings.wear || 'Field-Tested';
            els.wearSelect.value = wear;
            const f = Number.isFinite(Number(lastSettings.float))
                ? Number(lastSettings.float)
                : (WEAR_FLOAT[wear] ?? 0.265);
            els.floatInput.value = f.toFixed(4);

            // У перчаток нет StatTrak в игре — принудительно выключаем
            els.statTrakCheck.checked = item.category === 'gloves' ? false : Boolean(lastSettings.statTrak);
            els.customNameInput.value = '';
        } else {
            els.customNameInput.value = '';
            els.statTrakCheck.checked = false;
        }

        // Восстанавливаем последние выбранные CT/T
        els.equipCT.checked = Boolean(lastSettings.equipCT);
        els.equipT.checked = Boolean(lastSettings.equipT);
        els.equipCT.disabled = false;
        els.equipT.disabled = false;
        els.equipCT.parentElement.style.opacity = '1';
        els.equipT.parentElement.style.opacity = '1';

        const tOnly = [4, 13, 39, 11, 17, 30, 29, 7];
        const ctOnly = [61, 32, 3, 34, 10, 16, 60, 8, 38, 27];
        if (tOnly.includes(item.defIndex)) {
            els.equipCT.disabled = true;
            els.equipCT.checked = false;
            els.equipCT.parentElement.style.opacity = '0.3';
        }
        if (ctOnly.includes(item.defIndex)) {
            els.equipT.disabled = true;
            els.equipT.checked = false;
            els.equipT.parentElement.style.opacity = '0.3';
        }

        if (item.category === 'agents' && item.team) {
            const t = String(item.team).toLowerCase();
            if (t.includes('terrorist')) {
                els.equipCT.disabled = true;
                els.equipCT.checked = false;
                els.equipCT.parentElement.style.opacity = '0.3';
            } else if (t.includes('counter')) {
                els.equipT.disabled = true;
                els.equipT.checked = false;
                els.equipT.parentElement.style.opacity = '0.3';
            }
        }

        updatePreview();
        els.modalOverlay.classList.add('active');
    }

    els.wearSelect.addEventListener('change', () => {
        const preset = WEAR_FLOAT[els.wearSelect.value];
        if (preset !== undefined) els.floatInput.value = preset.toFixed(4);
        saveLastSettings();
        updatePreview();
    });

    els.floatInput.addEventListener('input', () => {
        const f = parseFloat(els.floatInput.value);
        if (!isNaN(f) && f >= 0 && f <= 1) {
            els.wearSelect.value = wearFromFloat(f);
        }
        saveLastSettings();
        updatePreview();
    });

    els.statTrakCheck.addEventListener('change', () => {
        saveLastSettings();
        updatePreview();
    });

    els.customNameInput.addEventListener('input', updatePreview);

    els.equipCT.addEventListener('change', () => {
        saveLastSettings();
        updatePreview();
    });

    els.equipT.addEventListener('change', () => {
        saveLastSettings();
        updatePreview();
    });

    function getItemQuality(entry) {
        if (entry.statTrak) return 9;
        if (entry.item.category === 'knife' || entry.item.category === 'gloves') return 3;
        return 4;
    }

    function getItemRarityNumber(item) {
        if (item._isCustom && item._raw && item._raw.rarity !== undefined) {
            return parseInt(item._raw.rarity, 10) || 0;
        }
        return rarityToNumber(item.rarity);
    }

    function getEquipSlot(item) {
        if (item.category === 'knife' || item.category === 'gloves') return 0;
        if (item.category === 'agents') return 38;
        if (item.category === 'weapon') {
            const defIndex = Number(item.defIndex);
            const pistols = [1, 2, 3, 4, 30, 32, 36, 61, 63, 64];
            if (pistols.includes(defIndex)) return 2;
            return 1;
        }
        if (item._isCustom && item._raw && item._raw.equipSlot !== undefined) {
            return item._raw.equipSlot;
        }
        return 1;
    }

    function buildItemBlock(entry, itemNumber) {
        const item = entry.item;
        if (!item || !isValidDefIndex(item.defIndex)) return '';

        const defIndex = Number(item.defIndex);
        const isCustom = item._isCustom && item._raw;
        const isWeaponLike = ['weapon', 'knife', 'gloves'].includes(item.category);

        if (isCustom) {
            const raw = item._raw;
            let block = `\t"${itemNumber}"\n\t{\n`;
            block += `\t\t"inventory"\t\t"${itemNumber}"\n`;
            block += `\t\t"def_index"\t\t"${defIndex}"\n`;
            block += `\t\t"level"\t\t"${raw.level ?? '1'}"\n`;
            block += `\t\t"quality"\t\t"${raw.quality ?? '4'}"\n`;
            block += `\t\t"flags"\t\t"${raw.flags ?? '0'}"\n`;
            block += `\t\t"origin"\t\t"${raw.origin ?? '8'}"\n`;
            block += `\t\t"in_use"\t\t"${raw.in_use ?? '0'}"\n`;
            block += `\t\t"rarity"\t\t"${raw.rarity ?? '0'}"\n`;
            if (entry.customName) block += `\t\t"custom_name"\t\t"${entry.customName}"\n`;
            if (raw.attributes && Object.keys(raw.attributes).length > 0) {
                block += `\t\t"attributes"\n\t\t{\n`;
                for (const [k, v] of Object.entries(raw.attributes)) {
                    block += `\t\t\t"${k}"\t\t"${v}"\n`;
                }
                block += `\t\t}\n`;
            }
            if (entry.equipCT || entry.equipT) {
                const slot = raw.equipSlot ?? 1;
                block += `\t\t"equipped_state"\n\t\t{\n`;
                if (entry.equipCT) block += `\t\t\t"3"\t\t"${slot}"\n`;
                if (entry.equipT) block += `\t\t\t"2"\t\t"${slot}"\n`;
                block += `\t\t}\n`;
            }
            block += `\t}\n`;
            return block;
        }

        let block = `\t"${itemNumber}"\n\t{\n`;
        block += `\t\t"inventory"\t\t"${itemNumber}"\n`;
        block += `\t\t"def_index"\t\t"${defIndex}"\n`;
        block += `\t\t"level"\t\t"1"\n`;
        block += `\t\t"quality"\t\t"${getItemQuality(entry)}"\n`;
        block += `\t\t"flags"\t\t"0"\n`;
        block += `\t\t"origin"\t\t"8"\n`;
        block += `\t\t"in_use"\t\t"0"\n`;
        block += `\t\t"rarity"\t\t"${getItemRarityNumber(item)}"\n`;
        if (entry.customName) block += `\t\t"custom_name"\t\t"${entry.customName}"\n`;

        if (isWeaponLike) {
            const safeFloat = sanitizeFloat(entry.float);
            block += `\t\t"attributes"\n\t\t{\n`;
            block += `\t\t\t"6"\t\t"${Number(item.paintIndex) || 0}.000000"\n`;
            block += `\t\t\t"8"\t\t"${safeFloat.toFixed(6)}"\n`;
            if (entry.statTrak) {
                block += `\t\t\t"80"\t\t"0.000000"\n`;
                block += `\t\t\t"81"\t\t"0.000000"\n`;
            }
            block += `\t\t}\n`;
        }

        if (entry.equipCT || entry.equipT) {
            const slot = getEquipSlot(item);
            block += `\t\t"equipped_state"\n\t\t{\n`;
            if (entry.equipCT) block += `\t\t\t"3"\t\t"${slot}"\n`;
            if (entry.equipT) block += `\t\t\t"2"\t\t"${slot}"\n`;
            block += `\t\t}\n`;
        }

        block += `\t}\n`;
        return block;
    }

    function buildPreviewEntry() {
        if (!currentModalItem) return null;
        const { isWeaponLike } = getCategoryFlags(currentModalItem);
        let floatVal = parseFloat(els.floatInput.value);
        if (isNaN(floatVal)) {
            floatVal = WEAR_FLOAT[els.wearSelect.value] ?? 0.265;
        }
        return {
            item: currentModalItem,
            float: isWeaponLike ? floatVal : null,
            statTrak: isWeaponLike ? els.statTrakCheck.checked : false,
            customName: els.customNameInput.value.trim(),
            equipCT: els.equipCT.checked,
            equipT: els.equipT.checked
        };
    }

    function updatePreview() {
        if (!currentModalItem) return;
        const entry = buildPreviewEntry();
        const itemNumber = inventory.length + 1;
        els.previewBox.textContent = buildItemBlock(entry, itemNumber) || '—';
    }

    function closeModal() {
        els.modalOverlay.classList.remove('active');
        currentModalItem = null;
    }

    els.cancelBtn.addEventListener('click', closeModal);
    els.modalOverlay.addEventListener('click', (e) => {
        if (e.target === els.modalOverlay) closeModal();
    });

    els.addBtn.addEventListener('click', () => {
        if (!currentModalItem) return;
        if (!isValidDefIndex(currentModalItem.defIndex)) {
            alert(`Предмет "${currentModalItem.name}" не имеет корректного def_index и не может быть добавлен.`);
            return;
        }
        saveLastSettings();
        const entry = buildPreviewEntry();
        if (!entry) return;
        inventory.push(entry);
        renderInventory();
        closeModal();
    });

    function renderItemImage(item) {
        if (item.image) {
            return `<img src="${item.image}" alt="">`;
        }
        return `<div class="image-fallback">?</div>`;
    }

    function renderInventory() {
        els.invCount.textContent = inventory.length;
        if (inventory.length === 0) {
            els.inventoryList.innerHTML = '<div class="empty-state"><div class="empty-icon">＋</div><strong>Пусто</strong></div>';
            return;
        }
        els.inventoryList.innerHTML = '';
        inventory.forEach((entry, idx) => {
            const div = document.createElement('div');
            div.className = 'inv-item';

            const tags = [];
            if (entry.statTrak) tags.push('ST');
            if (entry.equipCT) tags.push('CT');
            if (entry.equipT) tags.push('T');
            const subText = tags.join(', ');

            const displayName = entry.customName ? `★ ${entry.customName}` : entry.item.name;
            const floatText = entry.float !== null && entry.float !== undefined
                ? Number(entry.float).toFixed(4)
                : '—';

            div.innerHTML = `
                ${renderItemImage(entry.item)}
                <div class="inv-info">
                    <div class="inv-name" title="${displayName}">${displayName}</div>
                    <div class="inv-wear">
                        <span style="color: ${getRarityColor(entry.item.rarity)};">${subText}</span>
                        <span class="float-val">${floatText}</span>
                    </div>
                </div>
                <button class="remove-btn" data-index="${idx}">✕</button>`;
            els.inventoryList.appendChild(div);
        });

        els.inventoryList.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                inventory.splice(parseInt(e.target.dataset.index, 10), 1);
                renderInventory();
            });
        });
    }

    els.downloadBtn.addEventListener('click', () => {
        if (inventory.length === 0) return alert('Инвентарь пуст.');

        let content = '"items"\n{\n';
        let defaultEquips = '"default_equips"\n{\n';
        let hasDefaultEquips = false;
        let writtenCount = 0;
        let skippedCount = 0;

        inventory.forEach((entry) => {
            const item = entry.item;
            if (!item) { skippedCount++; return; }
            if (!isValidDefIndex(item.defIndex)) {
                skippedCount++;
                return;
            }

            const itemNumber = writtenCount + 1;
            content += buildItemBlock(entry, itemNumber);
            writtenCount++;

            if (entry.equipCT || entry.equipT) {
                hasDefaultEquips = true;
                const defIndex = Number(item.defIndex);
                const slot = getEquipSlot(item);
                if (entry.equipCT) {
                    defaultEquips += `\t"${defIndex}"\n\t{\n\t\t"class_id"\t\t"3"\n\t\t"slot_id"\t\t"${slot}"\n\t}\n`;
                }
                if (entry.equipT) {
                    defaultEquips += `\t"${defIndex}"\n\t{\n\t\t"class_id"\t\t"2"\n\t\t"slot_id"\t\t"${slot}"\n\t}\n`;
                }
            }
        });

        if (writtenCount === 0) {
            alert(`Все предметы (${skippedCount}) содержат некорректный def_index и были пропущены. Файл не создан.`);
            return;
        }

        content += '}\n';
        if (hasDefaultEquips) content += defaultEquips + '}\n';

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'inventory.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    function parseKV(text) {
        let i = 0;
        const n = text.length;

        function skipWs() {
            while (i < n) {
                const c = text[i];
                if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }
                if (c === '/' && text[i + 1] === '/') {
                    while (i < n && text[i] !== '\n') i++;
                    continue;
                }
                break;
            }
        }

        function readQuoted() {
            i++;
            let s = '';
            while (i < n && text[i] !== '"') {
                if (text[i] === '\\' && i + 1 < n) { i++; s += text[i]; }
                else s += text[i];
                i++;
            }
            i++;
            return s;
        }

        function readUnquoted() {
            let s = '';
            while (i < n && !/[\s{}"]/.test(text[i])) {
                if (text[i] === '/' && text[i + 1] === '/') break;
                s += text[i];
                i++;
            }
            return s;
        }

        function parseBlock() {
            const entries = [];
            while (true) {
                skipWs();
                if (i >= n) break;
                if (text[i] === '}') { i++; break; }

                let key;
                if (text[i] === '"') {
                    key = readQuoted();
                } else if (text[i] === '{') {
                    i++;
                    continue;
                } else {
                    key = readUnquoted();
                    if (!key) { i++; continue; }
                }

                skipWs();
                if (i >= n) break;

                let value;
                if (text[i] === '{') {
                    i++;
                    value = parseBlock();
                } else if (text[i] === '"') {
                    value = readQuoted();
                } else {
                    value = readUnquoted();
                }
                entries.push({ key, value });
            }
            return entries;
        }

        skipWs();
        return parseBlock();
    }

    function extractItems(parsed) {
        const itemsBlock = parsed.find(e => e.key === 'items');
        if (!itemsBlock || !Array.isArray(itemsBlock.value)) return [];
        return itemsBlock.value.map(itemEntry => {
            const data = {};
            for (const field of itemEntry.value) {
                if (field.key === 'attributes' && Array.isArray(field.value)) {
                    const attrs = {};
                    for (const a of field.value) attrs[a.key] = a.value;
                    data.attributes = attrs;
                } else if (field.key === 'equipped_state' && Array.isArray(field.value)) {
                    const eq = {};
                    for (const e of field.value) eq[e.key] = e.value;
                    data.equipped_state = eq;
                } else {
                    data[field.key] = field.value;
                }
            }
            return data;
        });
    }

    function extractDefaultEquips(parsed) {
        const block = parsed.find(e => e.key === 'default_equips');
        if (!block || !Array.isArray(block.value)) return [];
        return block.value.map(eqEntry => {
            const data = { defIndex: parseInt(eqEntry.key, 10) };
            for (const field of eqEntry.value) {
                data[field.key] = field.value;
            }
            return data;
        });
    }

    function findInDB(defIndex, paintIndex) {
        const d = Number(defIndex) || 0;
        const p = Number(paintIndex) || 0;

        for (const cat of ['skins', 'knives', 'gloves']) {
            const match = db[cat].find(x => Number(x.defIndex) === d && Number(x.paintIndex) === p);
            if (match) return { item: match, category: cat };
        }

        for (const cat of ['agents', 'stickers', 'crates', 'graffiti', 'patches', 'medals', 'music', 'keys']) {
            const match = db[cat].find(x => Number(x.defIndex) === d);
            if (match) return { item: match, category: cat };
        }

        if (p === 0) {
            const match = db.gloves.find(x => Number(x.defIndex) === d);
            if (match) return { item: match, category: 'gloves' };
        }

        return null;
    }

    function reconstructEntry(itemData, defaultEquips) {
        const defIndex = parseInt(itemData.def_index, 10);
        if (!defIndex) return null;

        const paintIndex = itemData.attributes && itemData.attributes['6'] !== undefined
            ? (parseInt(itemData.attributes['6'], 10) || 0)
            : 0;

        const floatVal = itemData.attributes && itemData.attributes['8'] !== undefined
            ? parseFloat(itemData.attributes['8'])
            : null;

        const quality = parseInt(itemData.quality, 10);
        const statTrak = quality === 9 || (itemData.attributes && '80' in itemData.attributes);
        const customName = itemData.custom_name || '';

        let equipCT = false;
        let equipT = false;
        let equipSlot = null;

        if (itemData.equipped_state) {
            if ('3' in itemData.equipped_state) {
                equipCT = true;
                equipSlot = parseInt(itemData.equipped_state['3'], 10);
            }
            if ('2' in itemData.equipped_state) {
                equipT = true;
                equipSlot = parseInt(itemData.equipped_state['2'], 10);
            }
        }

        if (!equipCT && !equipT) {
            for (const eq of defaultEquips) {
                if (eq.defIndex === defIndex) {
                    if (eq.class_id === '3') { equipCT = true; equipSlot = parseInt(eq.slot_id, 10); }
                    if (eq.class_id === '2') { equipT = true; equipSlot = parseInt(eq.slot_id, 10); }
                }
            }
        }

        const found = findInDB(defIndex, paintIndex);

        let item;
        if (found) {
            item = found.item;
        } else {
            item = {
                id: 'custom_' + defIndex + '_' + paintIndex,
                name: `#${defIndex}${paintIndex ? ' · ' + paintIndex : ''} (неизвестный)`,
                image: '',
                rarity: 'Default',
                defIndex: defIndex,
                paintIndex: paintIndex,
                weaponName: null,
                category: 'custom',
                _isCustom: true,
                _raw: {
                    quality: itemData.quality,
                    flags: itemData.flags,
                    origin: itemData.origin,
                    in_use: itemData.in_use,
                    level: itemData.level,
                    rarity: itemData.rarity,
                    attributes: itemData.attributes,
                    equipSlot: equipSlot ?? 1
                }
            };
        }

        return {
            item: item,
            float: floatVal,
            statTrak: statTrak,
            customName: customName,
            equipCT: equipCT,
            equipT: equipT
        };
    }

    async function handleImport(event) {
        const file = event.target.files[0];
        if (!file) return;

        let text;
        try {
            text = await file.text();
        } catch (e) {
            alert('Не удалось прочитать файл: ' + e.message);
            event.target.value = '';
            return;
        }

        if (inventory.length > 0 && !confirm('Заменить текущий инвентарь загруженным файлом?')) {
            event.target.value = '';
            return;
        }

        try {
            const parsed = parseKV(text);
            const items = extractItems(parsed);
            const defaultEquips = extractDefaultEquips(parsed);

            if (items.length === 0) {
                alert('В файле не найдено блока "items" с предметами.');
                event.target.value = '';
                return;
            }

            const newInventory = [];
            let failed = 0;

            for (const itemData of items) {
                try {
                    const entry = reconstructEntry(itemData, defaultEquips);
                    if (entry) newInventory.push(entry);
                    else failed++;
                } catch (e) {
                    console.warn('Ошибка при импорте предмета:', itemData, e);
                    failed++;
                }
            }

            if (newInventory.length === 0) {
                alert('Не удалось импортировать ни одного предмета.');
                event.target.value = '';
                return;
            }

            inventory = newInventory;
            renderInventory();

            const customCount = inventory.filter(e => e.item._isCustom).length;
            let msg = `Импортировано предметов: ${inventory.length}`;
            if (customCount > 0) msg += ` (из них неизвестных: ${customCount})`;
            if (failed > 0) msg += `. Пропущено: ${failed}`;
            console.log(msg);
        } catch (e) {
            console.error(e);
            alert('Ошибка при разборе файла: ' + e.message);
        }

        event.target.value = '';
    }

    els.importBtn.addEventListener('click', () => els.importFile.click());
    els.importFile.addEventListener('change', handleImport);

    els.clearBtn.addEventListener('click', () => {
        if (inventory.length > 0 && confirm('Очистить инвентарь?')) {
            inventory = [];
            renderInventory();
        }
    });

    loadData();
})();
