import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Whiscash",
        fr: "Barbicha",
        es: "Whiscash",
        it: "Whiscash",
        de: "Welsar",
        "pt-br": "Whiscash",
        "zh-tw": "鯰魚王",
        ja: "ナマズン",
        ko: "메깅"
    },
    illustrator: "kawayoo",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 120,
    types: [
        "Fighting"
    ],
    stage: "Stage1",
    retreat: 3,
    weaknesses: [
        {
            type: "Grass",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Barboach",
        fr: "Barloche",
        es: "Barboach",
        it: "Barboach",
        de: "Schmerbe",
        "pt-br": "Barboach",
        "zh-tw": "泥泥鰍",
        ja: "ドジョッチ",
        ko: "미꾸리"
    },
    attacks: [
        {
            name: {
                en: "Fight Back",
                fr: "Rendre les Coups",
                es: "Devolver Golpe",
                it: "Lottadifesa",
                de: "Zur Wehr setzen",
                "pt-br": "Devolver Ataque",
                "zh-tw": "還擊",
                ja: "やりかえす",
                ko: "되갚기"
            },
            cost: [
                "Fighting",
                "Fighting"
            ],
            damage: "40+",
            effect: {
                en: "If this Pokémon has damage on it, this attack does 60 more damage.",
                fr: "Si ce Pokémon a subi des dégâts, cette attaque inflige 60 dégâts de plus.",
                es: "Si este Pokémon ya tiene daño, este ataque hace 60 puntos de daño más.",
                it: "Se questo Pokémon è danneggiato, questo attacco infligge 60 danni in più.",
                de: "Wenn diesem Pokémon bereits Schaden zugefügt wurde, fügt diese Attacke 60 Schadenspunkte mehr zu.",
                "pt-br": "Se este Pokémon estiver danificado, este ataque causará 60 pontos de dano a mais.",
                "zh-tw": "若這隻寶可夢有受到傷害，則增加60點傷害。",
                ja: "このポケモンがダメージを受けているなら、60ダメージ追加。",
                ko: "이 포켓몬이 데미지를 받고 있다면 60데미지를 추가한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "It is extremely protective of its territory. If any foe approaches, it attacks using vicious tremors.",
        fr: "Il est très protecteur vis-à-vis de son territoire. Si des ennemis approchent, il le défend en déclenchant des secousses terribles.",
        es: "Protege su territorio por encima de todo. Si se acerca un enemigo, lo ataca con violentos temblores de tierra.",
        it: "È molto protettivo del suo territorio e, se un nemico si avvicina, reagisce facendo tremare violentemente la terra.",
        de: "Es hat ein ausgeprägtes Revierverhalten. Nähert sich ein Feind, greift es diesen an, indem es die Erde heftig beben lässt.",
        "pt-br": "Protege seu território com muito afinco. Se algum inimigo se aproxima, ataca-o usando tremores perversos.",
        "zh-tw": "地盤意識非常強烈，如果有外敵靠近，就會劇烈搖晃地面發動襲擊。",
        ja: "縄張り意識が とても 強く外敵が 近づくと 激しく地面を 揺らして 襲いかかる。",
        ko: "영역 의식이 매우 강하여 외부의 적이 다가오면 격렬하게 지면을 울리며 덤벼든다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/054",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/054",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/054",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/054",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/054",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/054",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/054",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/054",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/054"
    }
};

export default card;
