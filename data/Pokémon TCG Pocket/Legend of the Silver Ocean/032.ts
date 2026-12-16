import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Lanturn",
        fr: "Lanturn",
        es: "Lanturn",
        it: "Lanturn",
        de: "Lanturn",
        "pt-br": "Lanturn",
        "zh-tw": "電燈怪",
        ja: "ランターン",
        ko: "랜턴"
    },
    illustrator: "Gemi",
    rarity: "Two Diamond",
    category: "Pokemon",
    hp: 120,
    types: [
        "Lightning"
    ],
    stage: "Stage1",
    retreat: 3,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    evolveFrom: {
        en: "Chinchou",
        fr: "Loupio",
        es: "Chinchou",
        it: "Chinchou",
        de: "Lampi",
        "pt-br": "Chinchou",
        "zh-tw": "燈籠魚",
        ja: "チョンチー",
        ko: "초라기"
    },
    attacks: [
        {
            name: {
                en: "Aqua Spark",
                fr: "Aqua-Étincelle",
                es: "Chispa Aqua",
                it: "Acquascintilla",
                de: "Aquafunke",
                "pt-br": "Faísca de Água",
                "zh-tw": "水流電光",
                ja: "アクアスパーク",
                ko: "아쿠아스파크"
            },
            cost: [
                "Lightning",
                "Colorless",
                "Colorless"
            ],
            damage: "60+",
            effect: {
                en: "If this Pokémon has any {W} Energy attached, this attack does 60 more damage.",
                fr: "Si de l’Énergie {W} est attachée à ce Pokémon, cette attaque inflige 60 dégâts supplémentaires.",
                es: "Si este Pokémon tiene alguna Energía {W} unida a él, este ataque hace 60 puntos de daño más.",
                it: "Se questo Pokémon ha delle Energie {W} assegnate, questo attacco infligge 60 danni in più.",
                de: "Wenn an dieses Pokémon mindestens 1 {W}-Energie angelegt ist, fügt diese Attacke 60 Schadenspunkte mehr zu.",
                "pt-br": "Se este Pokémon tiver alguma Energia {W} ligada a ele, este ataque causará 60 pontos de dano a mais.",
                "zh-tw": "若這隻寶可夢身上附有{W}能量，則增加60點傷害。",
                ja: "このポケモンに{W}エネルギーがついているなら、60ダメージ追加。",
                ko: "이 포켓몬에게 {W}에너지가 붙어 있다면 60데미지를 추가한다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Portions of its dorsal fin mutated, becoming the parts that glow brightly to lure prey.",
        fr: "Les organes lumineux de ce Pokémon résultent de la mutation d’une partie de sa nageoire dorsale. Il s’en sert pour attirer ses proies.",
        es: "Las esferas luminiscentes con las que atrae a sus presas son en realidad el resultado de la mutación parcial de su aleta dorsal.",
        it: "Parte della sua pinna dorsale è mutata nelle sfere luminose con cui attira le prede.",
        de: "Die grell leuchtenden Fortsätze, mit denen dieses Pokémon Beute anlockt, haben sich aus seiner Rückenflosse entwickelt.",
        "pt-br": "Partes de sua barbatana dorsal sofreram uma mutação que as faz brilhar intensamente para atrair presas.",
        "zh-tw": "為了引誘食物上門而發出耀眼亮光的部分，是由背鰭的一部分變化而成。",
        ja: "エサを 誘き寄せるために眩しく 輝く 部分は背びれの 一部が 変化したもの。",
        ko: "먹이를 유인하기 위해 눈부시게 빛나는 부분은 등지느러미의 일부가 변화한 것이다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/032",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/032",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/032",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/032",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/032",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/032",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/032",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/032",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/032"
    }
};

export default card;
