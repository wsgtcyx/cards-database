import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Stunfisk",
        fr: "Limonde",
        es: "Stunfisk",
        it: "Stunfisk",
        de: "Flunschlik",
        "pt-br": "Stunfisk",
        "zh-tw": "泥巴魚",
        ja: "マッギョ",
        ko: "메더"
    },
    illustrator: "Shin Nagasawa",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 90,
    types: [
        "Lightning"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Fighting",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Flop",
                fr: "Flop",
                es: "Vuelta",
                it: "Tonfo",
                de: "Plumps",
                "pt-br": "Baque",
                "zh-tw": "活蹦亂跳",
                ja: "はねまわる",
                ko: "돌아다니며 뛰기"
            },
            cost: [
                "Lightning"
            ],
            damage: 20
        }
    ],
    abilities: [
        {
            name: {
                en: "Body Trap",
                fr: "Corps Piège",
                es: "Trampa Corporal",
                it: "Corpotrappola",
                de: "Fallenkörper",
                "pt-br": "Armadilha Corporal",
                "zh-tw": "陷阱之軀",
                ja: "トラップボディ",
                ko: "트랩 바디"
            },
            effect: {
                en: "If this Pokémon is in the Active Spot and is damaged by an attack from your opponent's Pokémon, do 20 damage to the Attacking Pokémon.",
                fr: "Si ce Pokémon est sur le Poste Actif et subit les dégâts d'une attaque d'un Pokémon de votre adversaire, le Pokémon Attaquant subit 20 dégâts.",
                es: "Si este Pokémon está en el Puesto Activo y resulta dañado por un ataque de los Pokémon de tu rival, el Pokémon Atacante sufre 20 puntos de daño.",
                it: "Se questo Pokémon è in posizione attiva e viene danneggiato da un attacco di un Pokémon del tuo avversario, il Pokémon attaccante subisce 20 danni.",
                de: "Wenn dieses Pokémon in der Aktiven Position ist und durch eine Attacke von Pokémon deines Gegners Schaden erhält, füge dem Angreifenden Pokémon 20 Schadenspunkte zu.",
                "pt-br": "Se este Pokémon estiver no Campo Ativo e for danificado por um ataque dos Pokémon do seu oponente, cause 20 pontos de dano ao Pokémon Atacante.",
                "zh-tw": "這隻寶可夢在戰鬥場受到對手的寶可夢招式的傷害時，使用招式的寶可夢受到20點傷害。",
                ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンに20ダメージ。",
                ko: "이 포켓몬이 배틀필드에서 상대의 포켓몬으로부터 기술의 데미지를 받았을 때 기술을 사용한 포켓몬에게 20데미지를 준다."
            },
            type: "Ability"
        }
    ],
    description: {
        en: "Thanks to bacteria that lived in the mud flats with it, this Pokémon developed the organs it uses to generate electricity.",
        fr: "Les vasières sont son habitat de prédilection. Il a développé un organe générant de l’électricité grâce aux bactéries présentes dans la boue.",
        es: "Vive en humedales costeros. Ha desarrollado un órgano que produce electricidad gracias a una bacteria que vive en el lodo.",
        it: "Abita i fondali che emergono durante la bassa marea. Ha sviluppato un organo che produce elettricità grazie a un batterio che vive nel fango.",
        de: "Dieses Pokémon lebt im Morast. Dank der dortigen Bakterien hat es ein Organ entwickelt, mit dem es Strom erzeugen kann.",
        "pt-br": "Graças às bactérias que viviam no lamaçal com ele, este Pokémon desenvolveu os órgãos que usa para gerar eletricidade.",
        "zh-tw": "潮間帶便是牠的巢穴。製造電的器官由於泥裡的細菌而發達起來。",
        ja: "干潟が すみか。 泥に 棲む 細菌に よって 電気を つくる 器官が 発達した。",
        ko: "갯벌이 보금자리다. 진흙 속에 사는 세균에 의해 전기를 만드는 기관이 발달했다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/037",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/037",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/037",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/037",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/037",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/037",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/037",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/037",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/037"
    }
};

export default card;
