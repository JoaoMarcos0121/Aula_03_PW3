import ClasseCard from './ClasseCard';

const classes = [
  {
    nome: 'Guerreiro',
    role: 'Tank',
    vida: 95,
    mana: 40,
    velocidade: 60,
    arma: 'Espadão',
    estilo: 'Defensivo',
    dificuldade: 'Baixa',
    imageUrl: 'https://img.goodfon.com/wallpaper/big/9/66/fantastika-art-voin-dospehi-7735.webp',
    cor: 'red',
    ultimate: 'Muralha Inquebrável',
    historia: 'Forjados nas forjas da guerra, os Guerreiros são a linha de frente da batalha. Mestres em combate corpo a corpo, eles dominam o campo de batalha com sua presença intimidadora e resistência lendária. Sua lealdade é inquestionável e sua coragem, infinita.'
  },
  {
    nome: 'Mago',
    role: 'DPS Mágico',
    vida: 50,
    mana: 100,
    velocidade: 70,
    arma: 'Cajado',
    estilo: 'Magia à distância',
    dificuldade: 'Média',
    imageUrl: 'https://i.pinimg.com/736x/d6/02/b6/d602b614a5f7cc5e4b12e85df0c1f34c.jpg',
    cor: 'blue',
    ultimate: 'Tempestade Arcana',
    historia: 'Estudiosos das artes místicas, os Magos manipulam as forças elementais com precisão cirúrgica. Anos de estudo em torres antigas lhes concederam poder sobre fogo, gelo e raio. Sua sabedoria é tão vasta quanto seu poder é devastador.'
  },
  {
    nome: 'Arqueiro',
    role: 'DPS físico',
    vida: 65,
    mana: 60,
    velocidade: 85,
    arma: 'Arco Longo',
    estilo: 'Dano à distância',
    dificuldade: 'Média',
    imageUrl: 'https://t4.ftcdn.net/jpg/07/99/78/85/360_F_799788535_PK6nHRUDpwCE353I1EayuiVF4y4GzflJ.jpg',
    cor: 'green',
    ultimate: 'Chuva de Mil Flechas',
    historia: 'Guardiões das florestas ancestrais, os Arqueiros possuem uma mira lendária e reflexos sobre-humanos. Criados em harmonia com a natureza, eles podem atingir alvos impossíveis e se mover como fantasmas pela mata densa.'
  },
  {
    nome: 'Assassino',
    role: 'Burst DPS',
    vida: 55,
    mana: 45,
    velocidade: 100,
    arma: 'Adagas',
    estilo: 'Stealth',
    dificuldade: 'Alta',
    imageUrl: 'https://i.pinimg.com/originals/e2/2d/d2/e22dd2f90c15b5878e32fb33ff9ea51d.jpg',
    cor: 'purple',
    ultimate: 'Execução das Sombras',
    historia: 'Nascidos das trevas e treinados desde criança, os Assassinos são mestres do stealth e do combate letal. Eles se movem como sombras vivas, eliminando alvos com precisão mortal antes mesmo de serem detectados.'
  },
  {
    nome: 'Paladino',
    role: 'Tank/Support',
    vida: 85,
    mana: 70,
    velocidade: 60,
    arma: 'Espada & Escudo',
    estilo: 'Defesa e cura',
    dificuldade: 'Média',
    imageUrl: 'https://c4.wallpaperflare.com/wallpaper/207/832/933/weapons-armor-fantasy-skull-wallpaper-preview.jpg',
    cor: 'gold',
    ultimate: 'Julgamento Divino',
    historia: 'Guerreiros sagrados abençoados pela luz divina, os Paladinos são tanto protetores quanto curadores. Sua fé inabalável lhes concede poder para curar feridas mortais e banir as trevas com luz pura.'
  },
  {
    nome: 'Druida',
    role: 'Healer',
    vida: 70,
    mana: 90,
    velocidade: 65,
    arma: 'Cajado da Natureza',
    estilo: 'Transformações e cura',
    dificuldade: 'Média',
    imageUrl: 'https://forum-en.gw2archive.eu/en/uploads/forum_attachment/file/204688/dr.jpg',
    cor: 'forestgreen',
    ultimate: 'Despertar da Grande Árvore',
    historia: 'Conectados profundamente com os ciclos naturais, os Druidas podem assumir formas animais e comandar o poder da Terra. Eles são os guardiões do equilíbrio, capazes de curar ou destruir conforme a necessidade.'
  },
  {
    nome: 'Necromante',
    role: 'Summoner',
    vida: 60,
    mana: 95,
    velocidade: 55,
    arma: 'Cajado Dos Mortos',
    estilo: 'Invocações',
    dificuldade: 'Alta',
    imageUrl: 'https://krita-artists.org/uploads/default/original/3X/9/1/91c5cffaec685aeb111da1b1772711379c4bef47.jpeg',
    cor: 'black',
    ultimate: 'Exército dos Mortos-Vivos',
    historia: 'Mestres da magia sombria e comunicadores com o além, os Necromantes controlam as forças da morte e decadência. Banidos da sociedade, eles encontraram poder nas artes proibidas e comandam legiões de mortos-vivos.'
  },
  {
    nome: 'Berserker',
    role: 'DPS Brutal',
    vida: 90,
    mana: 30,
    velocidade: 80,
    arma: 'Machado Gigante',
    estilo: 'Ataque agressivo',
    dificuldade: 'Fácil',
    imageUrl: 'https://s1.pearlcdn.com/SEA/Upload/Community/3bfd99c090d20211211203434805.png',
    cor: 'darkred',
    ultimate: 'Fúria Sanguinária',
    historia: 'Guerreiros das terras geladas que abandonaram a razão em favor da fúria pura. Os Berserkers entram em transe de batalha, tornando-se máquinas de destruição imparáveis que não conhecem medo nem dor.'
  },
  {
    nome: 'Monge',
    role: 'Híbrido',
    vida: 75,
    mana: 55,
    velocidade: 90,
    arma: 'Punhos',
    estilo: 'Artes Marciais',
    dificuldade: 'Média',
    imageUrl: 'https://coolvibe.com/wp-content/uploads/2014/12/3D-Art-Hu-Zheng-Monk-992x620.jpg',
    cor: 'orange',
    ultimate: 'Punho do Dragão Celestial',
    historia: 'Monges que dedicaram suas vidas ao aperfeiçoamento físico e espiritual. Os Monges combinam artes marciais letais com poderes místicos, canalizando energia chi para ataques devastadores e curas milagrosas.'
  },
  {
    nome: 'Dragon Slayer',
    role: 'DPS Épico',
    vida: 85,
    mana: 65,
    velocidade: 80,
    arma: 'Espada Sangrenta Dragônica',
    estilo: 'Anti-monstros',
    dificuldade: 'Alta',
    imageUrl: 'https://w0.peakpx.com/wallpaper/437/233/HD-wallpaper-dragon-slayer-red-fantasy-warrior-slayer-dragon.jpg',
    cor: 'teal',
    ultimate: 'Lâmina Matadora de Dragões',
    historia: 'Lendários caçadores que dedicaram suas vidas a eliminar as criaturas mais poderosas do reino. Os Dragon Slayers forjaram suas armas com sangue de dragão e possuem conhecimento ancestral sobre pontos fracos de monstros épicos.'
  }
];

export default function ClasseLista() {
  return (
    <section className="classes-grid">
      {classes.map((classe) => (
        <ClasseCard key={classe.nome} classe={classe} />
      ))}
    </section>
  );
}