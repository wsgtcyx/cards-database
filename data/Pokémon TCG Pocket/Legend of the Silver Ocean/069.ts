import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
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
    illustrator: "kirisAki",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Metal"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Fire",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Metal Claw",
                fr: "Griffe Acier",
                es: "Garra Metal",
                it: "Ferrartigli",
                de: "Metallklaue",
                "pt-br": "Garra de Metal",
                "zh-tw": "金屬爪",
                ja: "メタルクロー",
                ko: "메탈클로"
            },
            cost: [
                "Metal"
            ],
            damage: 20
        }
    ],
    abilities: [],
    description: {
        en: "Living with a savage, seafaring people has toughened this Pokémon's body so much that parts of it have turned to iron.",
        fr: "Après avoir longtemps vécu avec une tribu de barbares des mers, il est devenu plus musclé, et des éléments métalliques lui ont poussé ici et là.",
        es: "Algunas partes de su cuerpo se volvieron metálicas tras una larga convivencia con aguerrida gente del mar.",
        it: "Parte del suo corpo si è trasformata in ferro dopo un lungo soggiorno e continui allenamenti con un battagliero popolo del mare.",
        de: "Das Leben bei einem kriegerischen Seefahrervolk hat es stärker gemacht. Manche Stellen an seinem Körper wandelten sich dabei zu Eisen.",
        "pt-br": "A vivência com marinheiros bárbaros endureceu tanto o corpo deste Pokémon que partes dele se transformaram em ferro.",
        "zh-tw": "和好戰的海洋民族一起生活，久而久之身體的各個地方就都變成了黑鐵。",
        ja: "戦闘的な 海洋民族と 暮らすうちに 鍛えられ 体の あちこちが 黒鉄に 変化した。",
        ko: "전투적인 해양 민족과 지내는 동안 단련되어 몸 여기저기가 강철로 변하였다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/069",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/069",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/069",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/069",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/069",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/069",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/069",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/069",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/069"
    }
};

export default card;
