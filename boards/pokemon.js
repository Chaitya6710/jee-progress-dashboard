
const pokemonDex=[
[1,"Bulbasaur","Common"],[2,"Ivysaur","Uncommon"],[3,"Venusaur","Epic"],[4,"Charmander","Common"],[5,"Charmeleon","Uncommon"],[6,"Charizard","Epic"],[7,"Squirtle","Common"],[8,"Wartortle","Uncommon"],[9,"Blastoise","Epic"],[10,"Caterpie","Common"],
[11,"Metapod","Uncommon"],[12,"Butterfree","Rare"],[13,"Weedle","Common"],[14,"Kakuna","Uncommon"],[15,"Beedrill","Rare"],[16,"Pidgey","Common"],[17,"Pidgeotto","Uncommon"],[18,"Pidgeot","Rare"],[19,"Rattata","Common"],[20,"Raticate","Uncommon"],
[21,"Spearow","Common"],[22,"Fearow","Uncommon"],[23,"Ekans","Common"],[24,"Arbok","Uncommon"],[25,"Pikachu","Uncommon"],[26,"Raichu","Rare"],[27,"Sandshrew","Common"],[28,"Sandslash","Uncommon"],[29,"Nidoran♀","Common"],[30,"Nidorina","Uncommon"],
[31,"Nidoqueen","Rare"],[32,"Nidoran♂","Common"],[33,"Nidorino","Uncommon"],[34,"Nidoking","Rare"],[35,"Clefairy","Uncommon"],[36,"Clefable","Rare"],[37,"Vulpix","Common"],[38,"Ninetales","Rare"],[39,"Jigglypuff","Common"],[40,"Wigglytuff","Uncommon"],
[41,"Zubat","Common"],[42,"Golbat","Uncommon"],[43,"Oddish","Common"],[44,"Gloom","Uncommon"],[45,"Vileplume","Rare"],[46,"Paras","Common"],[47,"Parasect","Uncommon"],[48,"Venonat","Common"],[49,"Venomoth","Uncommon"],[50,"Diglett","Common"],
[51,"Dugtrio","Uncommon"],[52,"Meowth","Common"],[53,"Persian","Uncommon"],[54,"Psyduck","Common"],[55,"Golduck","Uncommon"],[56,"Mankey","Common"],[57,"Primeape","Uncommon"],[58,"Growlithe","Common"],[59,"Arcanine","Epic"],[60,"Poliwag","Common"],
[61,"Poliwhirl","Uncommon"],[62,"Poliwrath","Rare"],[63,"Abra","Common"],[64,"Kadabra","Uncommon"],[65,"Alakazam","Epic"],[66,"Machop","Common"],[67,"Machoke","Uncommon"],[68,"Machamp","Epic"],[69,"Bellsprout","Common"],[70,"Weepinbell","Uncommon"],
[71,"Victreebel","Rare"],[72,"Tentacool","Common"],[73,"Tentacruel","Uncommon"],[74,"Geodude","Common"],[75,"Graveler","Uncommon"],[76,"Golem","Epic"],[77,"Ponyta","Common"],[78,"Rapidash","Uncommon"],[79,"Slowpoke","Common"],[80,"Slowbro","Uncommon"],
[81,"Magnemite","Common"],[82,"Magneton","Uncommon"],[83,"Farfetch'd","Rare"],[84,"Doduo","Common"],[85,"Dodrio","Uncommon"],[86,"Seel","Common"],[87,"Dewgong","Uncommon"],[88,"Grimer","Common"],[89,"Muk","Uncommon"],[90,"Shellder","Common"],
[91,"Cloyster","Rare"],[92,"Gastly","Common"],[93,"Haunter","Uncommon"],[94,"Gengar","Epic"],[95,"Onix","Uncommon"],[96,"Drowzee","Common"],[97,"Hypno","Uncommon"],[98,"Krabby","Common"],[99,"Kingler","Uncommon"],[100,"Voltorb","Common"],
[101,"Electrode","Uncommon"],[102,"Exeggcute","Common"],[103,"Exeggutor","Uncommon"],[104,"Cubone","Common"],[105,"Marowak","Uncommon"],[106,"Hitmonlee","Rare"],[107,"Hitmonchan","Rare"],[108,"Lickitung","Rare"],[109,"Koffing","Common"],[110,"Weezing","Uncommon"],
[111,"Rhyhorn","Common"],[112,"Rhydon","Uncommon"],[113,"Chansey","Epic"],[114,"Tangela","Uncommon"],[115,"Kangaskhan","Epic"],[116,"Horsea","Common"],[117,"Seadra","Uncommon"],[118,"Goldeen","Common"],[119,"Seaking","Uncommon"],[120,"Staryu","Common"],
[121,"Starmie","Rare"],[122,"Mr. Mime","Rare"],[123,"Scyther","Epic"],[124,"Jynx","Rare"],[125,"Electabuzz","Rare"],[126,"Magmar","Rare"],[127,"Pinsir","Epic"],[128,"Tauros","Rare"],[129,"Magikarp","Common"],[130,"Gyarados","Epic"],
[131,"Lapras","Epic"],[132,"Ditto","Rare"],[133,"Eevee","Uncommon"],[134,"Vaporeon","Epic"],[135,"Jolteon","Epic"],[136,"Flareon","Epic"],[137,"Porygon","Epic"],[138,"Omanyte","Rare"],[139,"Omastar","Epic"],[140,"Kabuto","Rare"],
[141,"Kabutops","Epic"],[142,"Aerodactyl","Epic"],[143,"Snorlax","Epic"],[144,"Articuno","Legendary"],[145,"Zapdos","Legendary"],[146,"Moltres","Legendary"],[147,"Dratini","Uncommon"],[148,"Dragonair","Rare"],[149,"Dragonite","Epic"],[150,"Mewtwo","Legendary"],
[151,"Mew","Legendary"]
].map(([id,name,rarity])=>({id,name,rarity}));
// All 151 distinct species are attainable using the existing theory XP budget.
// A shiny counts as its species; old duplicate catches are kept but never required.
const dexById=new Map(pokemonDex.map(p=>[p.id,p]));
const rarities=["Common","Uncommon","Rare","Epic","Legendary"];
const dexSize=pokemonDex.length;
function ownedSpecies(catches){return new Set((catches||[]).filter(c=>c&&dexById.has(Number(c.id))).map(c=>Number(c.id)))}
function rarityWeights(n){return n<=20?[70,25,5,0,0]:n<=45?[50,30,17,3,0]:n<=80?[30,30,28,11,1]:n<=115?[20,25,30,20,5]:[10,20,30,29,11]}
function shinyOdds(n){return Math.min(5,.2+Math.max(0,n-1)*.04)}
function catchOptions(owned){
 const available=pokemonDex.filter(p=>!owned.has(p.id));
 const buckets=rarities.map(r=>available.filter(p=>p.rarity===r));
 let weights=rarityWeights(owned.size+1).map((w,i)=>buckets[i].length?w:0);
 if(!weights.some(Boolean))weights=buckets.map(b=>b.length);
 const total=weights.reduce((a,b)=>a+b,0);
 return {available,buckets,weights,total};
}
function nextSpecies(owned){
 const {available,buckets,weights,total}=catchOptions(owned);
 if(!available.length)return null;
 let roll=Math.random()*total,i=weights.findIndex(w=>(roll-=w)<0);
 const bucket=buckets[i]?.length?buckets[i]:available;
 return bucket[Math.floor(Math.random()*bucket.length)];
}
function catchOddsText(owned){
 if(owned.size>=dexSize)return "Pokédex complete · All "+dexSize+" species discovered!";
 const {weights,total}=catchOptions(owned),odds=i=>total?(100*weights[i]/total).toFixed(1).replace(/\.0$/,"")+"%":"0%";
 return "Next catch: "+odds(2)+" Rare · "+odds(3)+" Epic · "+odds(4)+" Legendary · "+shinyOdds(owned.size+1).toFixed(2)+"% shiny chance";
}
// A slower early collection curve: finishing small tasks alone will not rapidly unlock catches.
// Every completion milestone is integral, and the final milestone is exactly the full syllabus XP.
function dexThreshold(n,maxXP){return n<=0?0:n>=dexSize?maxXP:Math.ceil(maxXP*Math.pow(n/dexSize,.8)-1e-9)}
function dexTarget(xp,maxXP){
 if(maxXP<=0)return 0;
 let lo=0,hi=dexSize;
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(xp>=dexThreshold(mid,maxXP))lo=mid;else hi=mid-1}
 return lo;
}
function dexMilestone(xp,maxXP,catches){
 const owned=ownedSpecies(catches),complete=owned.size>=dexSize;
 if(complete)return {owned,complete,remaining:0,width:100,nextXP:maxXP};
 const nextXP=dexThreshold(owned.size+1,maxXP),previousXP=dexThreshold(owned.size,maxXP);
 return {owned,complete,remaining:Math.max(0,nextXP-xp),width:Math.min(100,Math.max(0,100*(xp-previousXP)/Math.max(1,nextXP-previousXP))),nextXP};
}
// Migrate without discarding existing records. Preserve previous rarity in the backup.
function syncDexRewards(store,xp,maxXP,saveStore){
 if(!Array.isArray(store.catches))store.catches=[];
 let changed=false;
 for(const c of store.catches){
  const current=c&&dexById.get(Number(c.id));
  if(current&&c.rarity!==current.rarity){if(c.originalRarity===undefined)c.originalRarity=c.rarity;c.rarity=current.rarity;changed=true}
 }
 const owned=ownedSpecies(store.catches),target=dexTarget(xp,maxXP),fresh=[];
 while(owned.size<target){
  const p=nextSpecies(owned);if(!p)break;
  const n=owned.size+1,chance=shinyOdds(n);
  const item={...p,level:n+1,shiny:Math.random()*100<chance,shinyChance:chance,capturedAt:new Date().toISOString(),captureId:Date.now().toString(36)+Math.random().toString(36).slice(2,9)};
  store.catches.push(item);fresh.push(item);owned.add(p.id);changed=true;
 }
 const level=Math.max(Number.isFinite(store.claimedLevel)?store.claimedLevel:1,owned.size+1);
 if(store.claimedLevel!==level){store.claimedLevel=level;changed=true}
 if(fresh.length){store.lastCatch=fresh.at(-1);changed=true}
 // Older lastCatch may be a separate object; retain its metadata.
 if(store.lastCatch){const current=dexById.get(Number(store.lastCatch.id));if(current&&store.lastCatch.rarity!==current.rarity){if(store.lastCatch.originalRarity===undefined)store.lastCatch.originalRarity=store.lastCatch.rarity;store.lastCatch.rarity=current.rarity;changed=true}}
 if(changed)saveStore();
 return fresh;
}
function renderRewardMilestone(getEl,store,xp,maxXP,levelName){
 const progress=dexMilestone(xp,maxXP,store.catches),level=Math.max(1,store.claimedLevel||1);
 getEl("xpTotal").textContent=xp+" XP";getEl("levelName").textContent="Level "+level+" · "+levelName(level);
 getEl("levelProgressText").textContent=progress.complete?"Pokédex complete":progress.remaining+" XP to next catch";
 getEl("levelBar").style.width=progress.width+"%";
 getEl("rewardTitle").textContent=progress.complete?"🏆 Pokédex complete!":"Next catch: "+progress.nextXP+" eligible XP";
 getEl("rewardDesc").textContent=progress.complete?"All 151 species discovered. Your collection and study progress are saved.":progress.remaining+" XP to discover another species. No duplicates before completion.";
 getEl("endgameBar").style.width=progress.width+"%";
 getEl("endgameProgress").textContent=progress.owned.size+" / "+dexSize+" species · "+xp+" / "+maxXP+" eligible XP";
 getEl("rewardIcon").textContent=progress.complete?"🏆":level>=7?"👑":level>=4?"🏆":level>=2?"🚀":"🎯";
}


