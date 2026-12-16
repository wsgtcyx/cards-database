import { Card } from "../../../interfaces";
import Set from "../Legend of the Silver Ocean";

const card: Card = {
    set: Set,
    name: {
        en: "Machop",
        fr: "Machoc",
        es: "Machop",
        it: "Machop",
        de: "Machollo",
        "pt-br": "Machop",
        "zh-tw": "腕力",
        ja: "ワンリキー",
        ko: "알통몬"
    },
    illustrator: "HYOGONOSUKE",
    rarity: "One Diamond",
    category: "Pokemon",
    hp: 70,
    types: [
        "Fighting"
    ],
    stage: "Basic",
    retreat: 2,
    weaknesses: [
        {
            type: "Psychic",
            value: "+20"
        }
    ],
    attacks: [
        {
            name: {
                en: "Training",
                fr: "Entraînement",
                es: "Entrenamiento",
                it: "Allenamento",
                de: "Training",
                "pt-br": "Treinamento",
                "zh-tw": "鍛鍊",
                ja: "たんれん",
                ko: "단련"
            },
            cost: [
                "Fighting"
            ],
            effect: {
                en: "Take a {F} Energy from your Energy Zone and attach it to this Pokémon.",
                fr: "Prenez une Énergie {F} de votre zone Énergie et attachez-la à ce Pokémon.",
                es: "Une 1 Energía {F} de tu área de Energía a este Pokémon.",
                it: "Prendi un'Energia {F} dalla tua Zona Energia e assegnala a questo Pokémon.",
                de: "Lege 1 {F}-Energie aus deinem Energiebereich an dieses Pokémon an.",
                "pt-br": "Pegue 1 Energia {F} da sua Zona de Energia e ligue-a a este Pokémon.",
                "zh-tw": "從自己的能量區抽出1個{F}能量，附於這隻寶可夢身上。",
                ja: "自分のエネルギーゾーンから{F}エネルギーを1個出し、このポケモンにつける。",
                ko: "자신의 에너지존에서 {F}에너지를 1개 내보내 이 포켓몬에게 붙인다."
            }
        }
    ],
    abilities: [],
    description: {
        en: "Its whole body is composed of muscles. Even though it's the size of a human child, it can hurl 100 grown-ups.",
        fr: "Son corps est essentiellement composé de muscles. Même s'il fait la taille d'un petit enfant, il peut soulever 100 adultes avec ses bras.",
        es: "Es una masa de músculos y, pese a su pequeño tamaño, tiene fuerza de sobra para levantar en brazos a cien personas.",
        it: "Il suo corpo è formato interamente da muscoli. Non è più alto di un bambino, ma può sollevare e lanciare 100 adulti.",
        de: "Sein ganzer Körper besteht aus Muskeln. Auch wenn es nur so groß wie ein Menschenkind ist, kann es 100 Erwachsene durch die Luft werfen.",
        "pt-br": "Seu corpo é inteiramente composto por músculos. Apesar de ter o tamanho de uma criança humana, consegue arremessar 100 adultos.",
        "zh-tw": "全身都是肌肉，雖然體型只有小孩那麼大，卻可以扔飛１００個大人。",
        ja: "全身が 筋肉になっており子供ほどの 大きさしかないのに大人 １００人を 投げ飛ばせる。",
        ko: "몸집은 어린아이만 하지만 온몸이 근육으로 되어 있어서 어른 100명은 날려 버릴 수 있다."
    },
    image: {
        en: "https://game.pokemontcgpocket.app/en/tcgp/C2/050",
        fr: "https://game.pokemontcgpocket.app/fr/tcgp/C2/050",
        es: "https://game.pokemontcgpocket.app/es/tcgp/C2/050",
        it: "https://game.pokemontcgpocket.app/it/tcgp/C2/050",
        de: "https://game.pokemontcgpocket.app/de/tcgp/C2/050",
        "pt-br": "https://game.pokemontcgpocket.app/pt-br/tcgp/C2/050",
        "zh-tw": "https://game.pokemontcgpocket.app/zh-tw/tcgp/C2/050",
        ja: "https://game.pokemontcgpocket.app/ja/tcgp/C2/050",
        ko: "https://game.pokemontcgpocket.app/ko/tcgp/C2/050"
    }
};

export default card;
