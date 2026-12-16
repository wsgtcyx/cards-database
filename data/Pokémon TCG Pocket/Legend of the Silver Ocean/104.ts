import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Galarian Perrserker ex",
        fr: "Berserkatt de Galar-ex",
        es: "Perrserker de Galar ex",
        it: "Perrserker di Galar-ex",
        de: "Galar-Mauzinger-ex",
        "pt-br": "Perrserker de Galar ex",
        "zh-tw": "伽勒爾喵頭目ex",
        ja: "ガラルニャイキングex",
        ko: "가라르 나이킹 ex"
    },
    illustrator: "PLANETA CG Works",
    rarity: "Two Star",
    category: "Pokemon",
    hp: 150,
    types: [
        "Metal"
    ],
    stage: "Stage1",
    retreat: 2,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Galarian Meowth",
        fr: "Miaouss de Galar",
        es: "Meowth de Galar",
        it: "Meowth di Galar",
        de: "Galar-Mauzi",
        "pt-br": "Meowth de Galar",
        "zh-tw": "伽勒爾喵喵",
        ja: "ガラルニャース",
        ko: "가라르 나옹"
    },
    suffix: "EX",
    attacks: [
        {
            name: {
                en: "Scritch-Scratch Nails",
                fr: "Ongles Griffants",
                es: "Rasguñas",
                it: "Unghie Raschianti",
                de: "Kratzekrallen",
                "pt-br": "Unhada",
                "zh-tw": "嚓喀銳爪",
                ja: "ザクザクネイル",
                ko: "자박자박네일"
            },
            cost: [
                "Metal",
                "Colorless"
            ],
            damage: 70,
            effect: {
                en: "Flip 2 coins. For each heads, discard a random Energy from your opponent's Active Pokémon.",
                fr: "Lancez 2 pièces. Pour chaque côté face, défaussez au hasard une Énergie du Pokémon Actif de votre adversaire.",
                es: "Lanza 2 monedas. Por cada cara, descarta 1 Energía aleatoria del Pokémon Activo de tu rival.",
                it: "Lancia 2 volte una moneta. Ogni volta che esce testa, scarta un'Energia a caso dal Pokémon attivo del tuo avversario.",
                de: "Wirf 2 Münzen. Lege pro Kopf 1 zufällige Energie vom Aktiven Pokémon deines Gegners ab.",
                "pt-br": "Jogue 2 moedas. Para cada cara, descarte uma Energia aleatória do Pokémon Ativo do seu oponente.",
                "zh-tw": "擲2次硬幣，將對手的戰鬥寶可夢身上的能量隨機丟棄與正面出現的次數相同的數量。",
                ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンからエネルギーをランダムにトラッシュ。",
                ko: "동전을 2번 던져서 앞면이 나온 수만큼 상대의 배틀 포켓몬에서 에너지를 랜덤으로 트래쉬한다."
            }
        }
    ],
    abilities: [],
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/104",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/104",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/104",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/104",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/104",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/104",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/104",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/104",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/104"
    }
};

export default card;
