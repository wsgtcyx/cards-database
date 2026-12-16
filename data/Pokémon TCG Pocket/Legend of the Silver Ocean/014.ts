import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Mega Delphox ex",
        fr: "Méga-Goupelin-ex",
        es: "Mega-Delphox ex",
        it: "Mega Delphox-ex",
        de: "Mega-Fennexis-ex",
        "pt-br": "Mega Delphox ex",
        "zh-tw": "超級妖火紅狐ex",
        ja: "メガマフォクシーex",
        ko: "메가마폭시 ex"
    },
    illustrator: "Keisuke Azuma",
    rarity: "Four Diamond",
    category: "Pokemon",
    hp: 210,
    types: [
        "Fire",
        "Psychic"
    ],
    stage: "Stage2",
    retreat: 1,
    weaknesses: [
        {
            type: "Water",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Braixen",
        fr: "Roussil",
        es: "Braixen",
        it: "Braixen",
        de: "Rutena",
        "pt-br": "Braixen",
        "zh-tw": "長尾火狐",
        ja: "テールナー",
        ko: "테르나"
    },
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Mystic Flare",
                fr: "Flamboiement Mystique",
                es: "Llamarada Mística",
                it: "Fiammata Mistica",
                de: "Mystische Flamme",
                "pt-br": "Chama Mística",
                "zh-tw": "神秘閃焰",
                ja: "ミスティックフレア",
                ko: "미스틱플레어"
            },
            cost: [
                "Fire",
                "Fire",
                "Colorless"
            ],
            damage: 110,
            effect: {
                en: "Your opponent's Active Pokémon is now Burned and Confused.",
                fr: "Le Pokémon Actif de votre adversaire est maintenant Brûlé et Confus.",
                es: "El Pokémon Activo de tu rival pasa a estar Quemado y Confundido.",
                it: "Il Pokémon attivo del tuo avversario viene bruciato e confuso.",
                de: "Das Aktive Pokémon deines Gegners ist jetzt verbrannt und ist verwirrt.",
                "pt-br": "O Pokémon Ativo do seu oponente agora está Queimado e Confuso.",
                "zh-tw": "將對手的戰鬥寶可夢灼傷與混亂。",
                ja: "相手のバトルポケモンをやけどとこんらんにする。",
                ko: "상대의 배틀 포켓몬을 화상과 혼란으로 만든다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/014",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/014",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/014",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/014",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/014",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/014",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/014",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/014",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/014"
    }
};

export default card;
