# CryptoBeasts

A blockchain-inspired pixel art monster RPG where you catch, train, battle, and trade unique beasts. Your wallet address determines your unique starter beast through deterministic generation.

## Features

### Core Gameplay
- **Explore & Catch**: Encounter wild beasts in the wilderness and catch them with strategic timing
- **Turn-Based Combat**: Battle system with attack, special skills, and tactical decisions
- **Beast Collection**: Build your team with 16+ unique beast types across 8 elemental categories
- **Training & Evolution**: Level up beasts through battles, evolve them at level 10 for massive stat boosts

### GameFi Mechanics
- **Deterministic Generation**: Your wallet address generates a unique starter beast (same wallet = same starter)
- **Resource Farming**: Gather gold and gems through farming activities
- **Marketplace**: Buy and sell beasts with dynamic pricing based on level and stats
- **Breeding System**: Combine beasts to create new offspring (costs 500 gold)
- **Economy**: Earn gold through battles, spend on evolution, breeding, and marketplace trades

### Beast Types
- 🔥 **Fire** - High attack, aggressive playstyle
- 💧 **Water** - Balanced stats, defensive capabilities
- 🌿 **Grass** - High defense, sustain-focused
- ⚡ **Electric** - Speed and burst damage
- 🌙 **Dark** - Mysterious powers, balanced offense
- ✨ **Light** - Holy abilities, support-oriented
- 🐉 **Dragon** - Legendary power, highest stats
- ❄️ **Ice** - Control and crowd control abilities

### Special Skills
Each beast has a unique special skill that deals 1.5x damage:
- Inferno Blast, Tidal Wave, Solar Beam, Thunder Strike
- Dark Pulse, Holy Light, Dragon Rage, Blizzard
- And more...

## How to Play

1. **Enter Your Wallet**: Input your wallet address (or try demo wallets) to generate your unique starter beast
2. **Explore**: Click "Explore" to encounter wild beasts in the wilderness
3. **Battle**: Use Attack for consistent damage, Special Skill for burst, or attempt to Catch
4. **Catch Strategy**: Lower the enemy's HP first - catch rate increases as HP decreases
5. **Farm Resources**: Click "Farm Resources" to gather gold and gems between battles
6. **Build Your Team**: Visit the Marketplace to buy additional beasts or breed your own
7. **Evolve**: Level beasts to 10+ and evolve them for massive stat increases (prefix: "Mega")
8. **Trade**: Sell beasts you don't need for gold to fund your collection

## Technical Details

### Architecture
- **Pure Static Site**: Single HTML file + CSS + JavaScript (zero dependencies)
- **Canvas Rendering**: Pixel art aesthetic with 2D canvas for battle scenes
- **Deterministic PRNG**: FNV-1a hash + Mulberry32 for reproducible beast generation
- **Local State**: All game state managed in-memory (no backend required)

### Algorithms
- **Hash Function**: FNV-1a (Fowler-Noll-Vo) for wallet address hashing
- **PRNG**: Mulberry32 seeded PRNG for deterministic randomness
- **Damage Calculation**: `(ATK - DEF * 0.5) * variance(0.85-1.15)`
- **Catch Rate**: `0.3 + (1 - currentHP/maxHP) * 0.5` (30-80% based on HP)
- **Level Scaling**: Linear stat growth (+10 HP, +5 ATK/DEF per level)

### Game Balance
- Starting gold: 1000, gems: 50
- Battle rewards: 50-250 gold, 30-130 EXP (scales with enemy level)
- Farming: 30-80 gold per action, 30% chance for 1-3 gems
- Breeding cost: 500 gold
- Evolution cost: 1000 gold (requires level 10+)
- Marketplace: Dynamic pricing (500 + level * 200 gold)

## Demo Wallets

Try these pre-configured wallets to see different starter beasts:
- `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb` - Dragon Master
- `0x1234567890abcdef1234567890abcdef12345678` - Phoenix Trainer
- `0xabcdefabcdefabcdefabcdefabcdefabcdefabcd` - Beast Collector

## Development

### Local Testing
```bash
# Serve locally
python3 -m http.server 8000

# Open browser
open http://localhost:8000
```

### Deployment
Deploy to any static hosting (GitHub Pages, Vercel, Netlify):
```bash
# GitHub Pages
git add -A
git commit -m "feat: CryptoBeasts GameFi RPG"
git push origin main

# Enable Pages in repo settings
```

## Game Tips

1. **Catch Low HP Beasts**: Wait until enemy HP is below 50% before attempting catch
2. **Level Your Starter**: Your first beast is free - invest in leveling it before buying more
3. **Farm Before Marketplace**: Gather gold through farming and battles before shopping
4. **Evolve Strategically**: Evolution is expensive (1000g) - save for your best beasts
5. **Breed for Variety**: Breeding costs less than marketplace and adds collection diversity
6. **Don't Sell Your Last Beast**: You need at least one beast to continue playing

## Roadmap

Future enhancements:
- [ ] Beast abilities with cooldowns
- [ ] PvP battle system
- [ ] Leaderboards and achievements
- [ ] NFT integration for true ownership
- [ ] Multiplayer trading
- [ ] Quest system with story mode
- [ ] Rare shiny variants
- [ ] Seasonal events

## License

MIT License - feel free to fork, modify, and build upon this project.

## Credits

Built with vanilla JavaScript, HTML5 Canvas, and CSS3. No frameworks, no dependencies, just pure web technology.
