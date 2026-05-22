// ===== UTILITY FUNCTIONS =====

// FNV-1a hash function
function fnv1aHash(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

// Mulberry32 PRNG
function mulberry32(seed) {
    return function() {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

// ===== GAME DATA =====

const BEAST_TYPES = {
    FIRE: { name: 'Fire', color: '#ff4444', emoji: '🔥' },
    WATER: { name: 'Water', color: '#4444ff', emoji: '💧' },
    GRASS: { name: 'Grass', color: '#44ff44', emoji: '🌿' },
    ELECTRIC: { name: 'Electric', color: '#ffff44', emoji: '⚡' },
    DARK: { name: 'Dark', color: '#8844ff', emoji: '🌙' },
    LIGHT: { name: 'Light', color: '#ffdd44', emoji: '✨' },
    DRAGON: { name: 'Dragon', color: '#ff44ff', emoji: '🐉' },
    ICE: { name: 'Ice', color: '#44ffff', emoji: '❄️' }
};

const BEAST_TEMPLATES = [
    { name: 'Flamewing', sprite: '🦅', type: 'FIRE', baseHp: 80, baseAtk: 90, baseDef: 60, skill: 'Inferno Blast' },
    { name: 'Aquafin', sprite: '🐋', type: 'WATER', baseHp: 100, baseAtk: 70, baseDef: 80, skill: 'Tidal Wave' },
    { name: 'Leafclaw', sprite: '🦖', type: 'GRASS', baseHp: 90, baseAtk: 75, baseDef: 85, skill: 'Solar Beam' },
    { name: 'Voltiger', sprite: '🐯', type: 'ELECTRIC', baseHp: 75, baseAtk: 95, baseDef: 55, skill: 'Thunder Strike' },
    { name: 'Shadowfang', sprite: '🐺', type: 'DARK', baseHp: 85, baseAtk: 85, baseDef: 70, skill: 'Dark Pulse' },
    { name: 'Luminos', sprite: '🦄', type: 'LIGHT', baseHp: 95, baseAtk: 80, baseDef: 75, skill: 'Holy Light' },
    { name: 'Drakonis', sprite: '🐲', type: 'DRAGON', baseHp: 110, baseAtk: 100, baseDef: 90, skill: 'Dragon Rage' },
    { name: 'Frostbite', sprite: '🐻‍❄️', type: 'ICE', baseHp: 95, baseAtk: 85, baseDef: 80, skill: 'Blizzard' },
    { name: 'Magmor', sprite: '🦏', type: 'FIRE', baseHp: 105, baseAtk: 85, baseDef: 95, skill: 'Lava Burst' },
    { name: 'Tidecaller', sprite: '🐙', type: 'WATER', baseHp: 90, baseAtk: 80, baseDef: 85, skill: 'Whirlpool' },
    { name: 'Vinelash', sprite: '🦂', type: 'GRASS', baseHp: 80, baseAtk: 85, baseDef: 75, skill: 'Vine Whip' },
    { name: 'Sparkwing', sprite: '🦜', type: 'ELECTRIC', baseHp: 70, baseAtk: 100, baseDef: 50, skill: 'Lightning Bolt' },
    { name: 'Nightshade', sprite: '🦇', type: 'DARK', baseHp: 75, baseAtk: 90, baseDef: 65, skill: 'Shadow Claw' },
    { name: 'Radiance', sprite: '🦢', type: 'LIGHT', baseHp: 85, baseAtk: 85, baseDef: 80, skill: 'Divine Ray' },
    { name: 'Wyrmling', sprite: '🦎', type: 'DRAGON', baseHp: 100, baseAtk: 95, baseDef: 85, skill: 'Dragon Breath' },
    { name: 'Glacius', sprite: '🦭', type: 'ICE', baseHp: 90, baseAtk: 80, baseDef: 90, skill: 'Ice Shard' }
];

// ===== GAME STATE =====

let gameState = {
    wallet: '',
    gold: 1000,
    gems: 50,
    beasts: [],
    selectedBeast: null,
    inBattle: false,
    currentEnemy: null,
    playerBattleBeast: null,
    battleLog: []
};

// ===== BEAST GENERATION =====

function generateBeast(wallet, index = 0) {
    const seed = fnv1aHash(wallet + index);
    const rng = mulberry32(seed);
    
    const template = BEAST_TEMPLATES[Math.floor(rng() * BEAST_TEMPLATES.length)];
    const level = 1 + Math.floor(rng() * 5);
    
    const beast = {
        id: `${wallet.slice(0, 8)}-${index}`,
        name: template.name,
        sprite: template.sprite,
        type: template.type,
        level: level,
        exp: 0,
        maxExp: level * 100,
        hp: template.baseHp + (level - 1) * 10,
        maxHp: template.baseHp + (level - 1) * 10,
        atk: template.baseAtk + (level - 1) * 5,
        def: template.baseDef + (level - 1) * 5,
        skill: template.skill,
        price: 500 + level * 200
    };
    
    return beast;
}

function generateWildBeast() {
    const template = BEAST_TEMPLATES[Math.floor(Math.random() * BEAST_TEMPLATES.length)];
    const level = 1 + Math.floor(Math.random() * 10);
    
    return {
        id: 'wild-' + Date.now(),
        name: template.name,
        sprite: template.sprite,
        type: template.type,
        level: level,
        hp: template.baseHp + (level - 1) * 10,
        maxHp: template.baseHp + (level - 1) * 10,
        atk: template.baseAtk + (level - 1) * 5,
        def: template.baseDef + (level - 1) * 5,
        skill: template.skill,
        price: 500 + level * 200
    };
}

// ===== UI FUNCTIONS =====

function updateStats() {
    document.getElementById('gold').textContent = gameState.gold;
    document.getElementById('gems').textContent = gameState.gems;
}

function renderBeastCollection() {
    const container = document.getElementById('monster-collection');
    container.innerHTML = '';
    
    gameState.beasts.forEach(beast => {
        const card = document.createElement('div');
        card.className = 'monster-card';
        if (gameState.selectedBeast && gameState.selectedBeast.id === beast.id) {
            card.classList.add('selected');
        }
        
        card.innerHTML = `
            <div class="monster-type">${BEAST_TYPES[beast.type].emoji}</div>
            <div class="monster-sprite">${beast.sprite}</div>
            <div class="monster-name">${beast.name}</div>
            <div class="monster-level">Lv ${beast.level}</div>
        `;
        
        card.addEventListener('click', () => selectBeast(beast));
        container.appendChild(card);
    });
}

function selectBeast(beast) {
    gameState.selectedBeast = beast;
    renderBeastCollection();
    renderBeastDetails();
    
    document.getElementById('breed-btn').disabled = false;
    document.getElementById('evolve-btn').disabled = beast.level < 10;
    document.getElementById('sell-btn').disabled = false;
}

function renderBeastDetails() {
    const container = document.getElementById('beast-details');
    
    if (!gameState.selectedBeast) {
        container.innerHTML = '<div class="no-selection">Select a beast to view details</div>';
        return;
    }
    
    const beast = gameState.selectedBeast;
    const typeInfo = BEAST_TYPES[beast.type];
    
    container.innerHTML = `
        <div class="detail-sprite">${beast.sprite}</div>
        <div class="detail-section">
            <div class="detail-label">Name</div>
            <div class="detail-value">${beast.name}</div>
        </div>
        <div class="detail-section">
            <div class="detail-label">Type</div>
            <div class="detail-value">${typeInfo.emoji} ${typeInfo.name}</div>
        </div>
        <div class="detail-section">
            <div class="detail-label">Level</div>
            <div class="detail-value">${beast.level} (${beast.exp}/${beast.maxExp} EXP)</div>
        </div>
        <div class="detail-section">
            <div class="detail-label">Special Skill</div>
            <div class="detail-value">${beast.skill}</div>
        </div>
        <div class="detail-section">
            <div class="detail-label">Stats</div>
            <div class="stats-grid">
                <div class="stat-box">
                    <div class="stat-label">HP</div>
                    <div class="stat-value">${beast.hp}/${beast.maxHp}</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label">ATK</div>
                    <div class="stat-value">${beast.atk}</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label">DEF</div>
                    <div class="stat-value">${beast.def}</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label">Value</div>
                    <div class="stat-value">${beast.price}💰</div>
                </div>
            </div>
        </div>
    `;
}

// ===== CANVAS RENDERING =====

function drawExploreScene() {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw gradient sky
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#2d1b4e');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);
    
    // Draw stars
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 50; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = (i * 73.3) % (canvas.height * 0.6);
        ctx.fillRect(x, y, 2, 2);
    }
    
    // Draw ground
    ctx.fillStyle = '#2a4a2a';
    ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);
    
    // Draw grass
    ctx.fillStyle = '#3a5a3a';
    for (let i = 0; i < 20; i++) {
        const x = (i * 30) % canvas.width;
        const y = canvas.height * 0.6 + (i * 7) % 20;
        ctx.fillRect(x, y, 3, 10);
    }
    
    // Draw text
    ctx.fillStyle = '#00ff88';
    ctx.font = 'bold 24px "Courier New"';
    ctx.textAlign = 'center';
    ctx.fillText('EXPLORE THE WILD', canvas.width / 2, canvas.height / 2 - 20);
    
    ctx.font = '16px "Courier New"';
    ctx.fillStyle = '#aaaaaa';
    ctx.fillText('Click "Explore" to encounter wild beasts', canvas.width / 2, canvas.height / 2 + 20);
}

function drawBattleScene(playerBeast, enemyBeast) {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw battle background
    const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width);
    gradient.addColorStop(0, '#3a2a5a');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw player beast (left side)
    ctx.font = '80px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(playerBeast.sprite, canvas.width * 0.25, canvas.height * 0.5);
    
    // Draw enemy beast (right side)
    ctx.fillText(enemyBeast.sprite, canvas.width * 0.75, canvas.height * 0.5);
    
    // Draw VS text
    ctx.font = 'bold 40px "Courier New"';
    ctx.fillStyle = '#ff00ff';
    ctx.shadowColor = '#ff00ff';
    ctx.shadowBlur = 20;
    ctx.fillText('VS', canvas.width / 2, canvas.height * 0.3);
    ctx.shadowBlur = 0;
}

// ===== BATTLE SYSTEM =====

function startBattle() {
    if (gameState.beasts.length === 0) {
        alert('You need at least one beast to battle!');
        return;
    }
    
    gameState.inBattle = true;
    gameState.currentEnemy = generateWildBeast();
    gameState.playerBattleBeast = gameState.selectedBeast || gameState.beasts[0];
    gameState.battleLog = [];
    
    // Reset HP
    gameState.playerBattleBeast.hp = gameState.playerBattleBeast.maxHp;
    
    drawBattleScene(gameState.playerBattleBeast, gameState.currentEnemy);
    
    document.getElementById('battle-ui').classList.remove('hidden');
    updateBattleUI();
    addBattleLog(`A wild ${gameState.currentEnemy.name} appeared!`);
}

function updateBattleUI() {
    const player = gameState.playerBattleBeast;
    const enemy = gameState.currentEnemy;
    
    document.getElementById('player-beast-name').textContent = `${player.name} (Lv ${player.level})`;
    document.getElementById('player-hp').textContent = `${player.hp}/${player.maxHp}`;
    document.getElementById('player-health').style.width = `${(player.hp / player.maxHp) * 100}%`;
    
    document.getElementById('enemy-beast-name').textContent = `${enemy.name} (Lv ${enemy.level})`;
    document.getElementById('enemy-hp').textContent = `${enemy.hp}/${enemy.maxHp}`;
    document.getElementById('enemy-health').style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;
}

function addBattleLog(message) {
    gameState.battleLog.push(message);
    const logContainer = document.getElementById('battle-log');
    const p = document.createElement('p');
    p.textContent = message;
    logContainer.appendChild(p);
    logContainer.scrollTop = logContainer.scrollHeight;
}

function calculateDamage(attacker, defender) {
    const baseDamage = attacker.atk - defender.def * 0.5;
    const variance = 0.85 + Math.random() * 0.3;
    return Math.max(5, Math.floor(baseDamage * variance));
}

function playerAttack() {
    const player = gameState.playerBattleBeast;
    const enemy = gameState.currentEnemy;
    
    const damage = calculateDamage(player, enemy);
    enemy.hp = Math.max(0, enemy.hp - damage);
    
    addBattleLog(`${player.name} attacks for ${damage} damage!`);
    updateBattleUI();
    
    if (enemy.hp === 0) {
        endBattle(true);
        return;
    }
    
    setTimeout(enemyAttack, 1000);
}

function playerSkill() {
    const player = gameState.playerBattleBeast;
    const enemy = gameState.currentEnemy;
    
    const damage = Math.floor(calculateDamage(player, enemy) * 1.5);
    enemy.hp = Math.max(0, enemy.hp - damage);
    
    addBattleLog(`${player.name} uses ${player.skill} for ${damage} damage!`);
    updateBattleUI();
    
    if (enemy.hp === 0) {
        endBattle(true);
        return;
    }
    
    setTimeout(enemyAttack, 1000);
}

function enemyAttack() {
    const player = gameState.playerBattleBeast;
    const enemy = gameState.currentEnemy;
    
    const damage = calculateDamage(enemy, player);
    player.hp = Math.max(0, player.hp - damage);
    
    addBattleLog(`${enemy.name} attacks for ${damage} damage!`);
    updateBattleUI();
    
    if (player.hp === 0) {
        endBattle(false);
    }
}

function attemptCatch() {
    const enemy = gameState.currentEnemy;
    const catchRate = 0.3 + (1 - enemy.hp / enemy.maxHp) * 0.5;
    
    if (Math.random() < catchRate) {
        enemy.hp = enemy.maxHp;
        gameState.beasts.push(enemy);
        addBattleLog(`Successfully caught ${enemy.name}!`);
        
        setTimeout(() => {
            endBattle(true, true);
        }, 1500);
    } else {
        addBattleLog(`${enemy.name} broke free!`);
        setTimeout(enemyAttack, 1000);
    }
}

function runFromBattle() {
    addBattleLog('You ran away!');
    setTimeout(() => {
        endBattle(false, false);
    }, 1000);
}

function endBattle(victory, caught = false) {
    gameState.inBattle = false;
    
    if (victory && !caught) {
        const goldReward = 50 + gameState.currentEnemy.level * 20;
        const expReward = 30 + gameState.currentEnemy.level * 10;
        
        gameState.gold += goldReward;
        gameState.playerBattleBeast.exp += expReward;
        
        addBattleLog(`Victory! Earned ${goldReward} gold and ${expReward} EXP!`);
        
        // Check level up
        if (gameState.playerBattleBeast.exp >= gameState.playerBattleBeast.maxExp) {
            levelUpBeast(gameState.playerBattleBeast);
        }
    } else if (!victory) {
        addBattleLog('Your beast fainted!');
    }
    
    setTimeout(() => {
        document.getElementById('battle-ui').classList.add('hidden');
        drawExploreScene();
        updateStats();
        renderBeastCollection();
        renderBeastDetails();
    }, 2000);
}

function levelUpBeast(beast) {
    beast.level++;
    beast.exp = 0;
    beast.maxExp = beast.level * 100;
    beast.maxHp += 10;
    beast.hp = beast.maxHp;
    beast.atk += 5;
    beast.def += 5;
    beast.price += 200;
    
    addBattleLog(`${beast.name} leveled up to ${beast.level}!`);
}

// ===== FARMING =====

function farmResources() {
    const goldGain = 30 + Math.floor(Math.random() * 50);
    const gemChance = Math.random();
    
    gameState.gold += goldGain;
    
    let message = `Farmed ${goldGain} gold`;
    
    if (gemChance > 0.7) {
        const gemGain = 1 + Math.floor(Math.random() * 3);
        gameState.gems += gemGain;
        message += ` and ${gemGain} gems`;
    }
    
    message += '!';
    alert(message);
    updateStats();
}

// ===== MARKETPLACE =====

function openMarketplace() {
    const modal = document.getElementById('marketplace-modal');
    const grid = document.getElementById('marketplace-grid');
    
    grid.innerHTML = '';
    
    // Generate 6 random beasts for sale
    for (let i = 0; i < 6; i++) {
        const beast = generateWildBeast();
        
        const item = document.createElement('div');
        item.className = 'marketplace-item';
        item.innerHTML = `
            <div class="marketplace-sprite">${beast.sprite}</div>
            <div class="marketplace-name">${beast.name} (Lv ${beast.level})</div>
            <div class="marketplace-price">${beast.price} 💰</div>
        `;
        
        item.addEventListener('click', () => buyBeast(beast));
        grid.appendChild(item);
    }
    
    modal.classList.remove('hidden');
}

function buyBeast(beast) {
    if (gameState.gold >= beast.price) {
        gameState.gold -= beast.price;
        beast.hp = beast.maxHp;
        gameState.beasts.push(beast);
        
        alert(`Purchased ${beast.name} for ${beast.price} gold!`);
        updateStats();
        renderBeastCollection();
        document.getElementById('marketplace-modal').classList.add('hidden');
    } else {
        alert('Not enough gold!');
    }
}

// ===== BREEDING & EVOLUTION =====

function breedBeasts() {
    if (gameState.beasts.length < 2) {
        alert('You need at least 2 beasts to breed!');
        return;
    }
    
    const cost = 500;
    if (gameState.gold < cost) {
        alert('Not enough gold! Breeding costs 500 gold.');
        return;
    }
    
    gameState.gold -= cost;
    
    // Generate a new beast based on parents
    const parent1 = gameState.beasts[Math.floor(Math.random() * gameState.beasts.length)];
    const parent2 = gameState.beasts[Math.floor(Math.random() * gameState.beasts.length)];
    
    const newBeast = generateBeast(gameState.wallet, gameState.beasts.length);
    newBeast.level = 1;
    
    gameState.beasts.push(newBeast);
    
    alert(`Bred a new ${newBeast.name}!`);
    updateStats();
    renderBeastCollection();
}

function evolveBeast() {
    const beast = gameState.selectedBeast;
    
    if (!beast) {
        alert('Select a beast first!');
        return;
    }
    
    if (beast.level < 10) {
        alert('Beast must be level 10 or higher to evolve!');
        return;
    }
    
    const cost = 1000;
    if (gameState.gold < cost) {
        alert('Not enough gold! Evolution costs 1000 gold.');
        return;
    }
    
    gameState.gold -= cost;
    
    // Evolve the beast
    beast.maxHp += 30;
    beast.hp = beast.maxHp;
    beast.atk += 20;
    beast.def += 20;
    beast.price += 1000;
    beast.name = 'Mega ' + beast.name;
    
    alert(`${beast.name} evolved!`);
    updateStats();
    renderBeastDetails();
}

function sellBeast() {
    const beast = gameState.selectedBeast;
    
    if (!beast) {
        alert('Select a beast first!');
        return;
    }
    
    if (gameState.beasts.length === 1) {
        alert('Cannot sell your last beast!');
        return;
    }
    
    if (confirm(`Sell ${beast.name} for ${beast.price} gold?`)) {
        gameState.gold += beast.price;
        gameState.beasts = gameState.beasts.filter(b => b.id !== beast.id);
        gameState.selectedBeast = null;
        
        updateStats();
        renderBeastCollection();
        renderBeastDetails();
        
        document.getElementById('breed-btn').disabled = true;
        document.getElementById('evolve-btn').disabled = true;
        document.getElementById('sell-btn').disabled = true;
    }
}

// ===== INITIALIZATION =====

function startGame(wallet) {
    gameState.wallet = wallet;
    
    // Generate starter beast
    const starter = generateBeast(wallet, 0);
    gameState.beasts.push(starter);
    
    // Hide modal
    document.getElementById('wallet-modal').classList.add('hidden');
    
    // Initialize UI
    updateStats();
    renderBeastCollection();
    drawExploreScene();
}

// ===== EVENT LISTENERS =====

document.addEventListener('DOMContentLoaded', () => {
    // Wallet modal
    document.querySelectorAll('.demo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('wallet-input').value = btn.dataset.wallet;
        });
    });
    
    document.getElementById('start-game-btn').addEventListener('click', () => {
        const wallet = document.getElementById('wallet-input').value.trim();
        if (wallet.length > 0) {
            startGame(wallet);
        } else {
            alert('Please enter a wallet address!');
        }
    });
    
    // Action buttons
    document.getElementById('explore-btn').addEventListener('click', startBattle);
    document.getElementById('farm-btn').addEventListener('click', farmResources);
    document.getElementById('marketplace-btn').addEventListener('click', openMarketplace);
    document.getElementById('catch-btn').addEventListener('click', startBattle);
    
    // Beast actions
    document.getElementById('breed-btn').addEventListener('click', breedBeasts);
    document.getElementById('evolve-btn').addEventListener('click', evolveBeast);
    document.getElementById('sell-btn').addEventListener('click', sellBeast);
    
    // Battle actions
    document.querySelectorAll('.battle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            
            if (action === 'attack') playerAttack();
            else if (action === 'skill') playerSkill();
            else if (action === 'catch') attemptCatch();
            else if (action === 'run') runFromBattle();
        });
    });
    
    // Marketplace close
    document.querySelector('#marketplace-modal .close-btn').addEventListener('click', () => {
        document.getElementById('marketplace-modal').classList.add('hidden');
    });
});
