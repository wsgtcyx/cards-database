import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Lapras",
        fr: "Lokhlass",
        es: "Lapras",
        it: "Lapras",
        de: "Lapras",
        "pt-br": "Lapras",
        "zh-tw": "拉普拉斯",
        ja: "ラプラス",
        ko: "라프라스"
    },
    illustrator: "kodama",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 100,
    types: [
        "Water"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Lightning",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Tornado Shot",
                fr: "Tir Tornade",
                es: "Disparo Tornado",
                it: "Colpo Tornado",
                de: "Tornadoschuss",
                "pt-br": "Disparo de Tornado",
                "zh-tw": "龍捲射擊",
                ja: "トルネードショット",
                ko: "토네이도숏"
            },
            cost: [
                "Water",
                "Water"
            ],
            damage: 40,
            effect: {
                en: "Discard a {W} Energy from this Pokémon, and this attack also does 30 damage to 1 of your opponent's Benched Pokémon.",
                fr: "Défaussez une Énergie {W} de ce Pokémon. Cette attaque inflige aussi 30 dégâts à un des Pokémon de Banc de votre adversaire.",
                es: "Descarta 1 Energía {W} de este Pokémon, y este ataque también hace 30 puntos de daño a 1 de los Pokémon en Banca de tu rival.",
                it: "Rimuovi un'Energia {W} da questo Pokémon. Questo attacco infligge anche 30 danni a uno dei Pokémon nella panchina del tuo avversario.",
                de: "Lege 1 {W}-Energie von diesem Pokémon auf deinen Ablagestapel, und diese Attacke fügt auch 1 Pokémon auf der Bank deines Gegners 30 Schadenspunkte zu.",
                "pt-br": "Descarte 1 Energia {W} deste Pokémon, e este ataque também causa 30 pontos de dano a 1 dos Pokémon no Banco do seu oponente.",
                "zh-tw": "將這隻寶可夢身上的1個{W}能量丟棄，對手的1隻備戰寶可夢也受到30點傷害。",
                ja: "このポケモンから{W}エネルギーを1個トラッシュし、相手のベンチポケモン1匹にも30ダメージ。",
                ko: "이 포켓몬에서 {W}에너지를 1개 트래쉬하고 상대의 벤치 포켓몬 1마리에게도 30데미지를 준다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It ferries people across the sea on its back. It may sing an enchanting cry if it is in a good mood.",
        fr: "Il traverse les mers en transportant les gens sur son dos. Il semblerait qu’il chante un air agréable quand il est de bonne humeur.",
        es: "Surca los mares transportando gente sobre el lomo. Al parecer, a veces entona un melodioso canto si está de buen humor.",
        it: "Trasporta la gente per il mare sul suo dorso. Se è di buon umore emette un verso dolce e melodioso.",
        de: "Es trägt Menschen auf seinem Rücken übers Meer. Wenn es gut gelaunt ist, stimmt es anscheinend manchmal ein entzückendes Lied an.",
        "pt-br": "Cruza os mares transportando pessoas em suas costas. Pode entoar uma melodia encantadora quando está de bom humor.",
        "zh-tw": "會把人類載在背上渡過大海。據說在牠心情好的時候，還會用美妙的叫聲來唱歌。",
        ja: "人を 背中に乗せて 海を行く。機嫌がいいと きれいな 鳴き声で歌うことも あるらしい。",
        ko: "사람을 등에 태우고 바다를 건넌다. 기분이 좋으면 아름다운 목소리로 노래를 하기도 하는 듯하다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/022",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/022",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/022",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/022",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/022",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/022",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/022",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/022",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/022"
    }
};

export default card;
