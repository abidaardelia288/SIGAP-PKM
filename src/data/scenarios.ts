import {
  AccessoryType,
  AvatarConfig,
  GuideCharacter,
  GuideId,
  HairStyle,
  OutfitStyle,
  PlayerGender,
  StoryLevel,
} from '../types/game';

/**
 * KARAKTER PEMANDU (MENTOR) — Tepat 4 karakter perempuan tetap.
 * Tidak boleh dicampur dengan Custom Avatar Pemain.
 */
export const GUIDE_CHARACTERS: GuideCharacter[] = [
  {
    id: 'kak_abidah',
    name: 'Kak Abidah',
    tagline: 'Berjilbab mint · Ramah & Penuh Perhatian',
    avatar: {
      gender: 'female',
      isFemale: true,
      skinTone: '#F4C9A8',
      hairStyle: 'hijab',
      hairColor: '#55C6B0',
      outfitStyle: 'vest',
      shirtColor: '#173D69',
      accessory: 'pin',
    },
  },
  {
    id: 'kak_clara',
    name: 'Kak Clara',
    tagline: 'Kuncir kuda & kacamata · Ceria & Bijaksana',
    avatar: {
      gender: 'female',
      isFemale: true,
      skinTone: '#FBE0C9',
      hairStyle: 'ponytail',
      hairColor: '#4A3228',
      outfitStyle: 'cardigan',
      shirtColor: '#F2B830',
      accessory: 'glasses',
    },
  },
  {
    id: 'kak_vina',
    name: 'Kak Vina',
    tagline: 'Rambut ikal & bando · Hangat & Penyemangat',
    avatar: {
      gender: 'female',
      isFemale: true,
      skinTone: '#DDA278',
      hairStyle: 'curly_bob',
      hairColor: '#221B18',
      outfitStyle: 'shirt_collar',
      shirtColor: '#E57A93',
      accessory: 'headband',
    },
  },
  {
    id: 'kak_maya',
    name: 'Kak Maya',
    tagline: 'Rambut panjang berjepit · Tenang & Sigap',
    avatar: {
      gender: 'female',
      isFemale: true,
      skinTone: '#C88B62',
      hairStyle: 'long_wavy',
      hairColor: '#2B211D',
      outfitStyle: 'vest',
      shirtColor: '#3D7AC7',
      accessory: 'pin',
    },
  },
];

export function getGuideById(guideId?: GuideId | string): GuideCharacter {
  return GUIDE_CHARACTERS.find((g) => g.id === guideId) ?? GUIDE_CHARACTERS[0];
}

export function getDefaultAvatarForGender(gender: PlayerGender): AvatarConfig {
  if (gender === 'male') {
    return {
      gender: 'male',
      isFemale: false,
      skinTone: '#E8B48C',
      hairStyle: 'short',
      hairColor: '#1E1A18',
      outfitStyle: 'vest',
      shirtColor: '#173D69',
      accessory: 'none',
    };
  }
  return {
    gender: 'female',
    isFemale: true,
    skinTone: '#F4C9A8',
    hairStyle: 'ponytail',
    hairColor: '#2B2320',
    outfitStyle: 'vest',
    shirtColor: '#55C6B0',
    accessory: 'none',
  };
}

export const MALE_HAIR_STYLES: Array<{ id: HairStyle; label: string }> = [
  { id: 'short', label: 'Pendek Rapi' },
  { id: 'parted', label: 'Belah Samping' },
  { id: 'spiky', label: 'Ceria Berdiri' },
  { id: 'curly', label: 'Keriting Pendek' },
];

export const FEMALE_HAIR_STYLES: Array<{ id: HairStyle; label: string }> = [
  { id: 'ponytail', label: 'Kuncir Kuda' },
  { id: 'bob', label: 'Bob Sebahu' },
  { id: 'long_wavy', label: 'Panjang Rapi' },
  { id: 'curly_bob', label: 'Ikal Sebahu' },
  { id: 'hijab', label: 'Berjilbab' },
];

export const OUTFIT_STYLES: Array<{ id: OutfitStyle; label: string }> = [
  { id: 'shirt_collar', label: 'Kemeja Sekolah' },
  { id: 'vest', label: 'Rompi Sekolah' },
  { id: 'cardigan', label: 'Kardigan Rapi' },
];

export const MALE_ACCESSORIES: Array<{ id: AccessoryType; label: string }> = [
  { id: 'none', label: 'Tanpa Aksesori' },
  { id: 'glasses', label: 'Kacamata' },
  { id: 'cap', label: 'Topi Kuning' },
  { id: 'pin', label: 'Pin Peduli' },
];

export const FEMALE_ACCESSORIES: Array<{ id: AccessoryType; label: string }> = [
  { id: 'none', label: 'Tanpa Aksesori' },
  { id: 'glasses', label: 'Kacamata' },
  { id: 'headband', label: 'Bando Cantik' },
  { id: 'pin', label: 'Pin Peduli' },
];

export const SKIN_TONES = [
  { label: 'Sawo Terang', value: '#FBE0C9' },
  { label: 'Kuning Langsat', value: '#F4C9A8' },
  { label: 'Hangat', value: '#E8B48C' },
  { label: 'Sawo Matang', value: '#DDA278' },
  { label: 'Cokelat Manis', value: '#C88B62' },
];

export const HAIR_COLORS = [
  { label: 'Hitam Pekat', value: '#1E1A18' },
  { label: 'Cokelat Tua', value: '#3E2B23' },
  { label: 'Cokelat Hangat', value: '#6A4735' },
  { label: 'Mint Cerah (Jilbab)', value: '#55C6B0' },
  { label: 'Biru Navy (Jilbab)', value: '#173D69' },
  { label: 'Merah Muda (Jilbab)', value: '#E57A93' },
];

export const SHIRT_COLORS = [
  { label: 'Biru Navy SIGAP', value: '#173D69' },
  { label: 'Hijau Mint', value: '#55C6B0' },
  { label: 'Kuning Hangat', value: '#F2B830' },
  { label: 'Merah Muda', value: '#E57A93' },
  { label: 'Biru Langit', value: '#3D7AC7' },
  { label: 'Oranye Cerah', value: '#EA7B4F' },
];

export const STORY_LEVELS: StoryLevel[] = [
  {
    id: 1,
    slug: 'level1',
    title: 'Kantin Sekolah',
    locationName: 'Kantin Sekolah',
    bullyingType: 'Perundungan Verbal',
    shortDesc: 'Membantu teman yang diejek karena penampilannya di kantin.',
    badgeName: 'Penjaga Kata Baik',
    victim: {
      id: 'rani',
      name: 'Rani',
      roleLabel: 'Teman Sekelas',
      expression: 'sad',
      avatar: {
        gender: 'female',
        isFemale: true,
        skinTone: '#E8B48C',
        hairStyle: 'bob',
        hairColor: '#2B2320',
        shirtColor: '#E57A93',
        accessory: 'none',
      },
    },
    bully: {
      id: 'riko',
      name: 'Riko',
      roleLabel: 'Siswa Kelas Lain',
      expression: 'neutral',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#DDA278',
        hairStyle: 'spiky',
        hairColor: '#1E1A18',
        shirtColor: '#EA7B4F',
        accessory: 'cap',
      },
    },
    ally: {
      id: 'dimas',
      name: 'Dimas',
      roleLabel: 'Teman Baik',
      expression: 'neutral',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#F4C9A8',
        hairStyle: 'short',
        hairColor: '#3E2B23',
        shirtColor: '#55C6B0',
        accessory: 'glasses',
      },
    },
    beats: [
      {
        id: 'l1_b1',
        subLabel: 'Situasi di Kantin',
        backgroundKey: 'canteen',
        introDialogues: [
          {
            speaker: 'narasi',
            speakerName: 'Narator',
            text: 'Saat jam istirahat, kantin sekolah sangat ramai. Kamu sedang membawa bekal dan melihat Rani berdiri di dekat meja tengah.',
            victimExpr: 'worried',
            bullyExpr: 'neutral',
            allyExpr: 'neutral',
            playerExpr: 'neutral',
          },
          {
            speaker: 'pelaku',
            speakerName: 'Riko',
            text: 'Lihat bajunya dan kotak bekalnya, kok berbeda sekali? Seperti barang lama!',
            victimExpr: 'sad',
            bullyExpr: 'brave',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
          {
            speaker: 'korban',
            speakerName: 'Rani',
            text: 'Aku... aku jadi tidak mau makan di sini...',
            victimExpr: 'sad',
            bullyExpr: 'neutral',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
        ],
        decisionPrompt: 'Kamu melihat Rani hampir menangis. Apa tindakan aman yang kamu pilih sekarang?',
        choices: [
          {
            id: 'l1_c1_teguran',
            title: 'MENEGUR DENGAN BAIK',
            quote: '"Ayo, jangan mengejek. Kita harus saling menghargai."',
            categoryLabel: 'Defender · Bicara Sopan',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Hebat! Kamu menegur dengan suara tenang dan sopan!',
            outcomeNarrative:
              'Kamu berkata dengan jelas namun tetap tenang agar Riko tidak terus mengejek. Riko tampak terkejut dan berhenti bicara, lalu pergi mengambil minumannya.',
            vicariousCharacterName: 'Dimas',
            vicariousLine:
              'Dimas ikut mendekat dan berkata, "Betul kata temanku! Setiap anak berhak merasa nyaman di kantin."',
            psychologicalWhy:
              'Dalam peran Defender (Salmivalli), menegur dengan bahasa yang sopan tanpa berteriak atau menghina balik dapat menghentikan ejekan sekaligus menginspirasi teman lain untuk ikut peduli.',
            guideMessage: 'Hebat! Kamu sudah memilih cara membantu teman dengan aman!',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l1_c2_alihkan',
            title: 'MENGALIHKAN PERHATIAN',
            quote: '"Hei, ayo kita makan bersama di meja sana!"',
            categoryLabel: 'Defender · Alihkan Situasi',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Cerdas! Kamu mengalihkan perhatian ke tempat yang nyaman!',
            outcomeNarrative:
              'Kamu mengajak Rani berjalan ke meja dekat jendela yang terang dan ramai oleh teman-teman baik. Suasana canggung langsung mencair dan Riko kehilangan perhatian.',
            vicariousCharacterName: 'Dimas',
            vicariousLine:
              'Dimas langsung melambaikan tangan dari meja jendela, "Sini, Rani! Masih ada kursi kosong buat kita makan bareng!"',
            psychologicalWhy:
              'Mengalihkan situasi adalah strategi Defender yang sangat aman karena tidak memicu pertengkaran, tetapi langsung memutus ejekan dan melindungi perasaan teman.',
            guideMessage: 'Keren! Mengajak teman pindah ke tempat nyaman adalah langkah aman yang sangat membantu.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l1_c3_lapor',
            title: 'MELAPOR KEPADA GURU',
            quote: '"Bu Guru, saya ingin menceritakan sesuatu yang terjadi."',
            categoryLabel: 'Defender · Minta Bantuan Guru',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Langkah Tepat! Meminta bantuan guru adalah tindakan berani!',
            outcomeNarrative:
              'Kamu melihat Bu Guru piket tidak jauh dari kantin dan menceritakan kejadian yang dialami Rani dengan jujur. Bu Guru segera menghampiri meja kantin dengan ramah untuk menenangkan situasi.',
            vicariousCharacterName: 'Bu Guru Sari',
            vicariousLine:
              'Bu Guru berkata lembut, "Terima kasih sudah melapor dengan baik. Di sekolah kita semua harus saling menghormati."',
            psychologicalWhy:
              'Melapor kepada guru atau orang dewasa tepercaya bukan berarti mengadu tanpa alasan—ini adalah tindakan berani (Defender) untuk menjaga keselamatan dan keadilan di sekolah.',
            guideMessage: 'Luar biasa! Guru selalu siap membantu saat kita menceritakan hal yang membuat teman tidak nyaman.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l1_c4_tenangkan',
            title: 'MENENANGKAN KORBAN',
            quote: '"Tidak apa-apa, kamu boleh duduk bersama kami."',
            categoryLabel: 'Defender · Dukungan Empati',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Hangat Sekali! Kamu membuat Rani tidak merasa sendirian!',
            outcomeNarrative:
              'Kamu berdiri di samping Rani, tersenyum ramah, dan mengajaknya duduk di bangkumu. Rani menarik napas lega dan senyumnya perlahan kembali.',
            vicariousCharacterName: 'Dimas',
            vicariousLine:
              'Dimas ikut menggeser tasnya, "Iya, Rani! Bekalmu kelihatannya enak sekali, ayo makan bersama kami!"',
            psychologicalWhy:
              'Menemani dan menenangkan korban mengurangi rasa takut dan kesepian. Ketika ada satu saja teman yang mendukung, dampak menyakitkan dari ejekan jauh berkurang.',
            guideMessage: 'Hebat! Kehadiranmu di samping Rani membuat hatinya jauh lebih tenang.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l1_c5_diam',
            title: 'DIAM DAN PERGI SAJA',
            quote: '"Lebih baik aku pura-pura tidak melihat supaya tidak ikut diejek."',
            categoryLabel: 'Coba Pikirkan · Peran Outsider',
            isSafeDefender: false,
            roleIllustrated: 'Outsider',
            courageGain: 0,
            feedbackTitle: 'Yuk, Perhatikan Perasaan Temanmu',
            outcomeNarrative:
              'Ketika kamu memilih diam dan pergi, Rani masih berdiri sendirian sambil menunduk. Riko mengira ejekannya boleh dilakukan karena tidak ada yang peduli.',
            psychologicalWhy:
              'Peran ini disebut Outsider (penonton yang diam). Wajar jika kamu merasa ragu atau takut, tetapi temanmu masih membutuhkan bantuan. Kamu tidak harus melawan sendirian—kamu bisa menenangkan Rani atau memanggil guru!',
            guideMessage: 'Temanmu masih membutuhkan bantuan. Yuk, coba pikirkan cara lain yang lebih aman!',
            npcExpressionAfter: 'brave',
            victimExpressionAfter: 'sad',
            playerExpressionAfter: 'worried',
          },
        ],
      },
      {
        id: 'l1_b2',
        subLabel: 'Menguatkan Teman Setelah Kejadian',
        backgroundKey: 'canteen',
        introDialogues: [
          {
            speaker: 'korban',
            speakerName: 'Rani',
            text: 'Terima kasih ya sudah membantuku tadi. Tadi aku sempat merasa sangat malu dan ingin pulang.',
            victimExpr: 'happy',
            bullyExpr: 'neutral',
            allyExpr: 'happy',
            playerExpr: 'happy',
          },
          {
            speaker: 'pemandu',
            speakerName: 'Pemandu SIGAP',
            text: 'Setelah situasi mereda, ada satu langkah kecil lagi agar Rani tetap nyaman dan sekolah makin ramah. Apa yang ingin kamu katakan pada Rani?',
            victimExpr: 'neutral',
            bullyExpr: 'neutral',
            allyExpr: 'happy',
            playerExpr: 'brave',
          },
        ],
        decisionPrompt: 'Pilih kalimat dukungan untuk menguatkan hati Rani:',
        choices: [
          {
            id: 'l1_b2_c1',
            title: 'AJAK BERTEMAN & CERITA KE GURU JIKA TERULANG',
            quote: '"Jangan sedih, baju dan bekalmu bagus kok. Kalau diejek lagi, kita bilang ke Bu Guru sama-sama ya."',
            categoryLabel: 'Defender · Dukungan Berkelanjutan',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 10,
            feedbackTitle: 'Sempurna! Dukunganmu Lengkap dan Aman!',
            outcomeNarrative:
              'Rani tersenyum lebar dan menikmati bekalnya dengan gembira bersama kamu dan Dimas. Kalian berdua berjanji untuk selalu saling menjaga.',
            psychologicalWhy:
              'Pengalaman berhasil ini (Mastery Experience) membuktikan bahwa satu kata peduli dan rencana melapor ke guru dapat mengubah suasana kantin menjadi aman bagi semua.',
            guideMessage: 'Luar biasa! Kamu berhasil menyelesaikan Misi Kantin sebagai seorang Defender!',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l1_b2_c2',
            title: 'AJAK BERMAIN SETELAH MAKAN',
            quote: '"Kamu teman yang baik, Rani. Habis makan, ayo main bersama kami di halaman!"',
            categoryLabel: 'Defender · Inklusi Sosial',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 10,
            feedbackTitle: 'Bagus Sekali! Rani Merasa Diterima!',
            outcomeNarrative:
              'Rani merasa sangat dihargai dan bersemangat menghabiskan makan siangnya. Suasana kantin terasa hangat dan bersahabat.',
            psychologicalWhy:
              'Menunjukkan penerimaan membuat teman yang baru saja mengalami perundungan kembali percaya diri dan merasa menjadi bagian dari sekolah.',
            guideMessage: 'Hebat! Kamu sudah menyelesaikan Misi Level 1 dengan penuh kepedulian!',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l1_b2_c3',
            title: 'SURUH RANI MEMBALAS MENGEJEK',
            quote: '"Besok kalau Riko mengejek lagi, kamu balas ejek sepatunya saja!"',
            categoryLabel: 'Kurang Aman · Balas Dendam',
            isSafeDefender: false,
            roleIllustrated: 'Assistant',
            courageGain: 0,
            feedbackTitle: 'Balas Mengejek Tidak Menyelesaikan Masalah',
            outcomeNarrative:
              'Rani tampak bingung dan takut jika membalas mengejek justru membuat mereka bertengkar lebih besar.',
            psychologicalWhy:
              'Di SIGAP, kita tidak pernah membalas perundungan dengan perundungan lagi. Membalas mengejek bisa memperpanjang masalah dan melukai perasaan orang lain.',
            guideMessage: 'Yuk pilih kalimat yang lebih menenangkan dan aman tanpa membalas ejekan!',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'worried',
            playerExpressionAfter: 'worried',
          },
        ],
      },
    ],
    reflection: {
      id: 'ref_1',
      question: 'Mengapa kita tidak boleh diam ketika melihat teman diejek di kantin?',
      options: [
        {
          id: 'r1_o1',
          label: 'Karena jika ada yang membantu, teman yang diejek tidak merasa sendirian dan ejekan bisa berhenti.',
          affirmation: 'Tepat sekali! Satu tindakan peduli dari teman bisa membuat sekolah terasa jauh lebih aman.',
        },
        {
          id: 'r1_o2',
          label: 'Karena meminta bantuan guru atau menemani teman adalah cara aman untuk menjaga kebaikan bersama.',
          affirmation: 'Benar! Berani peduli dengan cara aman adalah ciri khas Duta SIGAP.',
        },
      ],
    },
  },
  {
    id: 2,
    slug: 'level2',
    title: 'Ruang Kelas',
    locationName: 'Ruang Kelas',
    bullyingType: 'Pengucilan Sosial',
    shortDesc: 'Menolong teman yang sengaja tidak diajak masuk kelompok belajar.',
    badgeName: 'Sahabat Semua Teman',
    victim: {
      id: 'tono',
      name: 'Tono',
      roleLabel: 'Teman Sekelas',
      expression: 'sad',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#C88B62',
        hairStyle: 'curly',
        hairColor: '#1E1A18',
        shirtColor: '#3D7AC7',
        accessory: 'glasses',
      },
    },
    bully: {
      id: 'bagas',
      name: 'Bagas',
      roleLabel: 'Ketua Kelompok Lain',
      expression: 'neutral',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#F4C9A8',
        hairStyle: 'short',
        hairColor: '#2B2320',
        shirtColor: '#EA7B4F',
        accessory: 'none',
      },
    },
    ally: {
      id: 'nadia',
      name: 'Nadia',
      roleLabel: 'Teman Sekelompok',
      expression: 'neutral',
      avatar: {
        gender: 'female',
        isFemale: true,
        skinTone: '#F4C9A8',
        hairStyle: 'hijab',
        hairColor: '#55C6B0',
        shirtColor: '#55C6B0',
        accessory: 'pin',
      },
    },
    beats: [
      {
        id: 'l2_b1',
        subLabel: 'Pembagian Kelompok Belajar',
        backgroundKey: 'classroom',
        introDialogues: [
          {
            speaker: 'narasi',
            speakerName: 'Narator',
            text: 'Di ruang kelas, Pak Guru meminta siswa membentuk kelompok belajar IPA berisi 4–5 anak. Semua meja mulai ramai berdiskusi.',
            victimExpr: 'worried',
            bullyExpr: 'neutral',
            allyExpr: 'neutral',
            playerExpr: 'neutral',
          },
          {
            speaker: 'pelaku',
            speakerName: 'Bagas',
            text: 'Eh, Tono mau ke sini? Cepat bilang kursi kita penuh saja, jangan diajak masuk kelompok kita!',
            victimExpr: 'sad',
            bullyExpr: 'brave',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
          {
            speaker: 'korban',
            speakerName: 'Tono',
            text: 'Oh... maaf ya, aku cuma mau ikut kerja kelompok. Tapi aku tidak tahu harus bergabung dengan siapa...',
            victimExpr: 'sad',
            bullyExpr: 'neutral',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
        ],
        decisionPrompt: 'Tono terlihat sedih dan berdiri sendirian di dekat papan tulis. Strategi apa yang kamu pilih?',
        choices: [
          {
            id: 'l2_c1_ajak_gabung',
            title: 'MENGAJAK KORBAN BERGABUNG',
            quote: '"Tono, ayo bergabung ke kelompokku saja! Kami masih butuh satu teman lagi."',
            categoryLabel: 'Defender · Mengajak Bergabung',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Tindakan Hangat! Tono Tidak Lagi Dikucilkan!',
            outcomeNarrative:
              'Kamu melambaikan tangan ke arah Tono dan menyiapkan kursi di sebelahmu. Tono langsung tersenyum lega dan membawa buku catatannya ke mejamu.',
            vicariousCharacterName: 'Nadia',
            vicariousLine:
              'Nadia tersenyum setuju, "Wah, kebetulan banget! Tono kan jago menggambar bagian tumbuhan!"',
            psychologicalWhy:
              'Mengajak teman yang dikucilkan untuk langsung bergabung ke kelompokmu adalah aksi Defender nyata yang langsung mengubah pengucilan menjadi kebersamaan.',
            guideMessage: 'Hebat! Kamu baru saja menunjukkan bahwa setiap teman berhak punya kelompok belajar.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l2_c2_ajak_teman',
            title: 'MENGAJAK TEMAN LAIN MENERIMA KORBAN',
            quote: '"Teman-teman, ayo kita terima Tono supaya kelompok kita makin kompak dan seru!"',
            categoryLabel: 'Defender · Menggerakkan Teman',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Keren! Kamu Mengajak Teman Lain Bersikap Adil!',
            outcomeNarrative:
              'Ajakanmu membuat teman-teman sekelompok ikut sadar bahwa mengabaikan teman itu tidak baik. Mereka mengangguk dan memanggil Tono bergabung.',
            vicariousCharacterName: 'Nadia',
            vicariousLine:
              'Nadia ikut menyemangati, "Setuju! Kalau kerja sama berlima, tugas kita pasti cepat selesai!"',
            psychologicalWhy:
              'Dalam teori Salmivalli, ketika seorang Defender berani mengajak teman sebaya lain untuk bersikap ramah, norma kelas berubah menjadi lebih peduli dan tidak ada lagi yang mendukung pengucilan.',
            guideMessage: 'Luar biasa! Suaramu berhasil mengajak teman-teman lain ikut bersikap baik.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l2_c3_bantuan_guru',
            title: 'MEMINTA BANTUAN GURU',
            quote: '"Pak Guru, Tono belum punya kelompok belajar. Boleh dibantu mengaturnya?"',
            categoryLabel: 'Defender · Libatkan Guru',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Bijak! Guru Membantu Pembagian Secara Adil!',
            outcomeNarrative:
              'Kamu mengangkat tangan dan berbicara sopan kepada Pak Guru. Pak Guru berterima kasih atas kepedulianmu dan segera menempatkan Tono bersama kelompok yang ramah.',
            vicariousCharacterName: 'Pak Guru',
            vicariousLine:
              'Pak Guru tersenyum bangga, "Terima kasih sudah memperhatikan temanmu. Di kelas ini tidak boleh ada yang dibiarkan sendirian."',
            psychologicalWhy:
              'Meminta bantuan guru saat melihat pengucilan sosial memastikan situasi ditangani dengan adil dan aman tanpa menimbulkan keributan antarsiswa.',
            guideMessage: 'Tepat sekali! Bekerja sama dengan guru menjaga suasana kelas tetap adil bagi semua.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l2_c4_temani',
            title: 'MENEMANI DAN MENDENGARKAN KORBAN',
            quote: '"Tono, sini aku temani dulu ya. Jangan sedih, kita cari kelompok bersama."',
            categoryLabel: 'Defender · Empati & Mendengarkan',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Penuh Empati! Tono Merasa Didengar dan Dihargai!',
            outcomeNarrative:
              'Kamu menghampiri Tono, mendengarkan perasaannya dengan sabar, lalu berjalan bersamanya menemui teman-teman lain yang bersedia bekerja sama.',
            vicariousCharacterName: 'Nadia',
            vicariousLine:
              'Melihat kamu menemani Tono, Nadia langsung mendekat, "Kalian berdua gabung di mejaku saja yuk!"',
            psychologicalWhy:
              'Mendengarkan perasaan teman yang sedih menenangkan kondisi emosionalnya dan memberi rasa aman sebelum melangkah ke solusi berikutnya.',
            guideMessage: 'Bagus sekali! Kesediaanmu mendengarkan membuat Tono merasa tidak sendirian.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l2_c5_ikut_abaikan',
            title: 'IKUT MENJAUH SUPAYA TIDAK DIANGGAP ANEH',
            quote: '"Duh, nanti aku ikut dijauhi kalau mengajak Tono. Diam saja deh."',
            categoryLabel: 'Coba Pikirkan · Ikut Mengabaikan',
            isSafeDefender: false,
            roleIllustrated: 'Reinforcer',
            courageGain: 0,
            feedbackTitle: 'Yuk Rasakan Bagaimana Posisi Tono',
            outcomeNarrative:
              'Karena semua meja ikut berpaling, Tono berdiri makin lama di pojok kelas dengan wajah murung. Pengucilan terus terjadi karena teman-teman memilih ikut menjauh.',
            psychologicalWhy:
              'Ikut tertawa atau ikut menjauh tanpa sadar menjadi peran Reinforcer/Outsider yang membuat pelaku merasa tindakannya benar. Padahal, mengajak satu teman bergabung atau melapor ke guru sangat aman dilakukan!',
            guideMessage: 'Tono masih menunggu ada yang peduli. Yuk, pilih satu cara aman untuk membantunya!',
            npcExpressionAfter: 'brave',
            victimExpressionAfter: 'sad',
            playerExpressionAfter: 'worried',
          },
        ],
      },
      {
        id: 'l2_b2',
        subLabel: 'Bekerja Sama di Kelompok',
        backgroundKey: 'classroom',
        introDialogues: [
          {
            speaker: 'korban',
            speakerName: 'Tono',
            text: 'Wah, senang sekali akhirnya aku bisa ikut diskusi IPA! Aku punya ide bagus untuk gambar poster ekosistem kita.',
            victimExpr: 'happy',
            bullyExpr: 'neutral',
            allyExpr: 'happy',
            playerExpr: 'happy',
          },
        ],
        decisionPrompt: 'Bagaimana caramu memastikan semua anggota kelompok merasa dihargai?',
        choices: [
          {
            id: 'l2_b2_c1',
            title: 'BAGI TUGAS SECARA ADIL',
            quote: '"Ide kamu keren, Tono! Yuk kita bagi tugas agar semua ikut berkontribusi."',
            categoryLabel: 'Defender · Kerja Sama Adil',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 10,
            feedbackTitle: 'Kelompok Kalian Kompak Sekali!',
            outcomeNarrative:
              'Semua anggota kelompok bekerja sama dengan gembira. Poster IPA kalian menjadi sangat rapi karena setiap orang dihargai perannya.',
            psychologicalWhy:
              'Memberi ruang bagi teman yang sempat dikucilkan membangun rasa percaya diri bersama (Mastery Experience) dan mencegah pengucilan terulang di kelas.',
            guideMessage: 'Hebat! Kamu sukses menyelesaikan Misi Ruang Kelas sebagai Sahabat Semua Teman!',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l2_b2_c2',
            title: 'TIDAK PERLU BERI TUGAS KARENA TAKUT SALAH',
            quote: '"Kamu duduk diam saja Tono, biar kami saja yang mengerjakan semuanya."',
            categoryLabel: 'Kurang Tepat · Mengabaikan Peran',
            isSafeDefender: false,
            roleIllustrated: 'Outsider',
            courageGain: 0,
            feedbackTitle: 'Temanmu Juga Ingin Ikut Berperan',
            outcomeNarrative:
              'Tono kembali merasa canggung karena hanya menonton teman-temannya bekerja tanpa diajak berpendapat.',
            psychologicalWhy:
              'Membantu teman tidak hanya mengajaknya duduk bersama, tetapi juga mendengarkan ide dan memberinya kesempatan ikut berkegiatan.',
            guideMessage: 'Yuk pilih cara yang membuat Tono merasa benar-benar diterima di kelompok!',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'worried',
            playerExpressionAfter: 'worried',
          },
        ],
      },
    ],
    reflection: {
      id: 'ref_2',
      question: 'Bagaimana perasaan teman ketika ada yang mau mengajaknya bergabung dalam kelompok?',
      options: [
        {
          id: 'r2_o1',
          label: 'Merasa lega, dihargai, dan bersemangat belajar bersama teman-teman.',
          affirmation: 'Benar sekali! Penerimaan dari satu teman saja bisa mengubah hari seseorang menjadi ceria.',
        },
        {
          id: 'r2_o2',
          label: 'Merasa aman karena tahu masih ada teman yang peduli dan tidak ikut mengucilkan.',
          affirmation: 'Tepat! Itulah kekuatan menjadi seorang Defender yang baik.',
        },
      ],
    },
  },
  {
    id: 3,
    slug: 'level3',
    title: 'Lorong & Grup Chat',
    locationName: 'Lorong Sekolah & Grup Chat Kelas',
    bullyingType: 'Perundungan Fisik Ringan & Digital',
    shortDesc: 'Menjaga keselamatan di lorong sekolah serta bersikap bijak di grup chat kelas.',
    badgeName: 'Pelindung Aman & Bijak',
    victim: {
      id: 'budi_sari',
      name: 'Budi & Sari',
      roleLabel: 'Teman Sekolah',
      expression: 'worried',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#DDA278',
        hairStyle: 'short',
        hairColor: '#1E1A18',
        shirtColor: '#F2B830',
        accessory: 'none',
      },
    },
    bully: {
      id: 'doni_gilang',
      name: 'Doni & Gilang',
      roleLabel: 'Siswa',
      expression: 'neutral',
      avatar: {
        gender: 'male',
        isFemale: false,
        skinTone: '#E8B48C',
        hairStyle: 'spiky',
        hairColor: '#2B2320',
        shirtColor: '#EA7B4F',
        accessory: 'none',
      },
    },
    ally: {
      id: 'sari_ally',
      name: 'Lani',
      roleLabel: 'Teman Sekelas',
      expression: 'neutral',
      avatar: {
        gender: 'female',
        isFemale: true,
        skinTone: '#F6D1B4',
        hairStyle: 'ponytail',
        hairColor: '#3B2C26',
        shirtColor: '#F3A6B8',
        accessory: 'headband',
      },
    },
    beats: [
      {
        id: 'l3_b1_lorong',
        subLabel: 'Bagian A · Lorong Sekolah (Perundungan Fisik Ringan)',
        backgroundKey: 'hallway',
        introDialogues: [
          {
            speaker: 'narasi',
            speakerName: 'Narator',
            text: 'Situasi A: Saat berjalan di lorong menuju perpustakaan, kamu melihat Doni sengaja mendorong bahu Budi hingga buku-bukunya jatuh ke lantai.',
            victimExpr: 'worried',
            bullyExpr: 'brave',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
          {
            speaker: 'pelaku',
            speakerName: 'Doni',
            text: 'Jalan itu lihat-lihat dong! Ambil sendiri bukumu sana!',
            victimExpr: 'sad',
            bullyExpr: 'brave',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
          {
            speaker: 'korban',
            speakerName: 'Budi',
            text: 'Aduh... bukuku kotor semua. Tolong jangan dorong aku lagi...',
            victimExpr: 'sad',
            bullyExpr: 'neutral',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
        ],
        decisionPrompt: 'Ingat! Keselamatanmu dan temanmu nomor satu. Apa langkah paling aman yang kamu lakukan?',
        choices: [
          {
            id: 'l3a_c1_alihkan',
            title: 'MENGAJAK KORBAN MENJAUH KE TEMPAT AMAN',
            quote: '"Budi, ayo cepat ambil bukumu, kita pindah ke perpustakaan atau dekat ruang guru yuk!"',
            categoryLabel: 'Defender · Prioritas Keselamatan',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Aman dan Cerdas! Kamu Menjauhkan Budi dari Bahaya!',
            outcomeNarrative:
              'Kamu cepat membantu Budi mengambil bukunya tanpa bertengkar dengan Doni, lalu menuntun Budi berjalan menuju area ramai di dekat ruang guru.',
            vicariousCharacterName: 'Lani',
            vicariousLine:
              'Lani ikut membantu membawakan buku Budi, "Betul, ayo kita ke ruang guru sekalian lapor ke Bu Guru!"',
            psychologicalWhy:
              'Ketika terjadi dorongan fisik, prioritas utama adalah menjauh ke tempat aman yang ada orang dewasa—bukan menghadapi pelaku secara fisik.',
            guideMessage: 'Hebat! Keselamatan diri dan teman selalu menjadi hal paling utama.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3a_c2_bantuan_petugas',
            title: 'MEMINTA BANTUAN GURU ATAU PETUGAS SEKOLAH',
            quote: '"Bu Guru atau Pak Satpam, tolong bantu teman kami di lorong yang baru saja didorong!"',
            categoryLabel: 'Defender · Bantuan Cepat',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Sigap Sekali! Guru dan Petugas Sekolah Segera Membantu!',
            outcomeNarrative:
              'Kamu bergegas memanggil guru piket dan petugas sekolah terdekat. Mereka langsung datang memeriksa kondisi Budi dan menertibkan suasana di lorong.',
            vicariousCharacterName: 'Pak Guru',
            vicariousLine:
              'Pak Guru berkata, "Bagus sekali kamu langsung memanggil guru dan petugas sekolah tanpa ikut berkelahi."',
            psychologicalWhy:
              'Meminta bantuan guru atau petugas sekolah menjaga semua anak tetap aman dan memastikan tindakan fisik segera dihentikan oleh pihak berwenang.',
            guideMessage: 'Tepat sekali! Guru dan petugas sekolah selalu siap menjaga keamanan siswa.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3a_c3_temani_pastikan',
            title: 'MENEMANI KORBAN DAN MEMASTIKAN KEADAANNYA',
            quote: '"Budi, kamu tidak apa-apa? Ada yang sakit tidak? Sini aku bantu bereskan bukumu dan temani kamu."',
            categoryLabel: 'Defender · Peduli & Pastikan Kondisi',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Penuh Kepedulian! Budi Merasa Tenang dan Terjaga!',
            outcomeNarrative:
              'Doni langsung menjauh ketika melihat kamu dan Lani berdiri mendampingi Budi. Kamu memeriksa keadaan Budi dan memastikan ia tidak terluka sebelum mengajaknya melapor.',
            vicariousCharacterName: 'Lani',
            vicariousLine:
              'Lani ikut berjongkok merapikan buku Budi, "Ayo kita temani Budi ke UKS atau ruang guru kalau ada yang sakit."',
            psychologicalWhy:
              'Menemani teman dan memastikan keadaannya membuat korban merasa terlindungi serta membantu melihat apakah ia perlu pertolongan medis atau bantuan guru.',
            guideMessage: 'Hangat sekali! Memastikan keadaan teman membuat ia tahu bahwa ia tidak sendirian.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l3a_c4_lapor_dewasa',
            title: 'MELAPORKAN KEJADIAN KEPADA ORANG DEWASA TEPERCAYA',
            quote: '"Bu Guru, saya ingin melaporkan dengan jujur bahwa tadi Budi didorong di lorong dan bukunya dijatuhkan."',
            categoryLabel: 'Defender · Lapor Orang Dewasa',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Berani dan Bertanggung Jawab! Orang Dewasa Menangani Kejadian!',
            outcomeNarrative:
              'Bu Guru mendengarkan ceritamu dengan saksama, menenangkan Budi, dan menindaklanjuti kejadian tersebut agar lorong sekolah kembali aman untuk semua siswa.',
            vicariousCharacterName: 'Bu Guru',
            vicariousLine:
              'Bu Guru mengapresiasi langkahmu, "Terima kasih sudah berani melapor kepada orang dewasa tepercaya."',
            psychologicalWhy:
              'Melaporkan perundungan fisik kepada orang dewasa tepercaya (guru, wali kelas, atau orang tua) adalah langkah paling aman agar kejadian serupa tidak terulang.',
            guideMessage: 'Luar biasa! Melapor kepada orang dewasa tepercaya adalah wujud keberanian yang bijak.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3a_c5_dorong_balik',
            title: 'BALAS MENDORONG DONI',
            quote: '"Jangan ganggu Budi!" (Lalu mendorong Doni balik)',
            categoryLabel: 'Tidak Aman · Konfrontasi Fisik',
            isSafeDefender: false,
            roleIllustrated: 'Assistant',
            courageGain: 0,
            feedbackTitle: 'Hati-Hati! Membalas Dorongan Bisa Berbahaya',
            outcomeNarrative:
              'Jika kamu membalas mendorong, situasi di lorong bisa berubah menjadi perkelahian dan kalian berdua bisa terluka.',
            psychologicalWhy:
              'SIGAP tidak pernah menyarankan konfrontasi fisik atau balas dendam. Melindungi teman harus selalu dilakukan dengan cara yang aman bagi dirimu dan temanmu.',
            guideMessage: 'Temanmu masih membutuhkan bantuan. Yuk, coba pikirkan cara lain yang lebih aman!',
            npcExpressionAfter: 'brave',
            victimExpressionAfter: 'worried',
            playerExpressionAfter: 'worried',
          },
        ],
      },
      {
        id: 'l3_b2_chat',
        subLabel: 'Skenario B · Grup Chat Kelas (Perundungan Digital)',
        backgroundKey: 'hallway',
        isGroupChatMode: true,
        chatGroupName: 'Grup Tugas Kelas 5B',
        chatMessages: [
          {
            id: 'm1',
            sender: 'Sari',
            avatarColor: '#E57A93',
            text: 'Teman-teman, ini hasil gambar poster lingkungan punyaku ya.',
            time: '15.10',
          },
          {
            id: 'm2',
            sender: 'Gilang',
            avatarColor: '#EA7B4F',
            text: 'Hahaha gambar apa itu berantakan banget kayak coretan adikku! Malu-maluin kelas aja.',
            time: '15.12',
            isBullying: true,
          },
          {
            id: 'm3',
            sender: 'Riko',
            avatarColor: '#C99018',
            text: 'Wkwk iya nih, hapus aja deh fotonya!',
            time: '15.13',
            isBullying: true,
            reactionEmoji: '😂',
          },
          {
            id: 'm4',
            sender: 'Sari',
            avatarColor: '#E57A93',
            text: 'Maaf... aku sudah berusaha membuatnya...',
            time: '15.14',
          },
        ],
        introDialogues: [
          {
            speaker: 'narasi',
            speakerName: 'Narator',
            text: 'Situasi B: Sore harinya, kamu membuka Grup Chat Kelas dan melihat Gilang mengejek gambar Sari, sementara teman lain ikut mengirim emoji tertawa.',
            victimExpr: 'sad',
            bullyExpr: 'brave',
            allyExpr: 'worried',
            playerExpr: 'worried',
          },
        ],
        decisionPrompt: 'Apa langkah bijak dan aman yang kamu pilih di grup chat kelas?',
        choices: [
          {
            id: 'l3b_c1_jangan_sebar',
            title: 'TIDAK IKUT MENYEBARKAN PESAN ATAU GAMBAR YANG MENYAKITI',
            quote: 'Menolak meneruskan tangkapan layar ejekan ke teman lain dan tidak ikut mengirim stiker tertawa.',
            categoryLabel: 'Defender · Putus Rantai Digital',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Bijak Sekali! Kamu Tidak Ikut Menyebarkan Ejekan!',
            outcomeNarrative:
              'Kamu tidak meneruskan pesan menyakitkan ke grup lain maupun teman lain. Dengan tidak ikut menyebarkan, ejekan itu berhenti di tempat dan tidak mempermalukan Sari lebih luas.',
            vicariousCharacterName: 'Lani',
            vicariousLine:
              'Lani juga ikut berhenti membagikan pesan dan berkata, "Jangan diteruskan ya teman-teman, kasihan Sari."',
            psychologicalWhy:
              'Dalam perundungan digital, meneruskan pesan atau gambar yang menyakiti membuat dampak luka semakin besar. Memilih tidak menyebarkan adalah aksi Defender yang penting.',
            guideMessage: 'Hebat! Kamu menjaga ruang digital tetap aman dengan tidak menyebarkan pesan menyakitkan.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3b_c2_ingatkan_aman',
            title: 'MENGINGATKAN TEMAN AGAR BERHENTI MENGEJEK SECARA AMAN',
            quote: '"Teman-teman, yuk saling menghargai di grup. Karya Sari sudah bagus dan tidak pantas diejek."',
            categoryLabel: 'Defender · Ingatkan Dengan Sopan',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Keren! Suaramu Menyejukkan Suasana Grup Chat!',
            outcomeNarrative:
              'Kamu menulis pesan pengingat dengan kalimat sopan tanpa kata kasar. Beberapa teman lain langsung tersadar dan ikut memberi semangat kepada Sari.',
            vicariousCharacterName: 'Lani',
            vicariousLine:
              'Lani membalas di grup: "Setuju! Gambar Sari warnanya cerah sekali, semangat terus Sari!"',
            psychologicalWhy:
              'Mengingatkan teman secara sopan tanpa ikut membalas dengan kemarahan membantu mengubah norma di grup chat agar lebih ramah.',
            guideMessage: 'Luar biasa! Kamu berani mengingatkan teman di grup chat dengan bahasa yang santun.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3b_c3_bukti_lapor',
            title: 'MENYIMPAN BUKTI SECARA AMAN DAN MELAPOR KEPADA GURU',
            quote: 'Mengambil tangkapan layar (screenshot) secara pribadi hanya untuk ditunjukkan kepada Wali Kelas atau orang tua.',
            categoryLabel: 'Defender · Bukti & Laporan Aman',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Langkah Digital yang Sangat Cerdas dan Aman!',
            outcomeNarrative:
              'Kamu menyimpan tangkapan layar tanpa menyebarkannya ke teman lain, lalu memberitahu orang tuamu dan Wali Kelas. Keesokan harinya, Wali Kelas membina seluruh kelas tentang sopan santun di grup chat.',
            vicariousCharacterName: 'Bu Wali Kelas',
            vicariousLine:
              'Bu Wali Kelas berpesan, "Terima kasih sudah menyimpan bukti secara aman dan melapor tanpa menyebarkannya."',
            psychologicalWhy:
              'Dalam perundungan digital, menyimpan bukti secara pribadi dan melapor ke guru/orang tua membantu penyelesaian yang aman tanpa mempermalukan korban lagi.',
            guideMessage: 'Luar biasa! Kamu sudah tahu cara cerdas melaporkan perundungan digital.',
            npcExpressionAfter: 'sorry',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'brave',
          },
          {
            id: 'l3b_c4_hubungi_dukung',
            title: 'MENGHUBUNGI KORBAN DAN MEMBERIKAN DUKUNGAN',
            quote: 'Mengirim pesan pribadi yang hangat kepada Sari: "Sari, jangan sedih ya. Gambarmu bagus kok, aku mendukungmu dan yuk cerita ke Bu Guru."',
            categoryLabel: 'Defender · Dukungan Pribadi',
            isSafeDefender: true,
            roleIllustrated: 'Defender',
            courageGain: 15,
            feedbackTitle: 'Hangat dan Penuh Empati! Sari Merasa Dikuatkan!',
            outcomeNarrative:
              'Sari merasa sangat lega membaca pesan pribadimu. Ia tahu masih ada teman yang menghargainya dan bersedia ditemani melapor kepada Wali Kelas.',
            vicariousCharacterName: 'Sari',
            vicariousLine:
              'Sari membalas pesanmu, "Makasih banyak ya sudah menghiburku, aku jadi tenang dan tidak takut lagi."',
            psychologicalWhy:
              'Menghubungi korban secara pribadi memberikan rasa aman secara emosional sehingga ia tidak merasa sendirian menghadapi ejekan digital.',
            guideMessage: 'Sempurna! Dukungan pribadimu sangat berarti untuk menguatkan hati teman.',
            npcExpressionAfter: 'neutral',
            victimExpressionAfter: 'happy',
            playerExpressionAfter: 'happy',
          },
          {
            id: 'l3b_c5_ikut_tertawa',
            title: 'IKUT KIRIM EMOJI TERTAWA ATAU MEMBALAS KASAR',
            quote: 'Mengirim stiker tertawa supaya dianggap seru, atau membalas Gilang dengan kata-kata kasar.',
            categoryLabel: 'Coba Pikirkan · Peran Reinforcer',
            isSafeDefender: false,
            roleIllustrated: 'Reinforcer',
            courageGain: 0,
            feedbackTitle: 'Emoji Tertawa & Kata Kasar Bisa Memperburuk Keadaan',
            outcomeNarrative:
              'Mengirim emoji tertawa membuat Sari makin sedih (peran Reinforcer), sedangkan membalas dengan kata kasar membuat grup chat semakin penuh pertengkaran.',
            psychologicalWhy:
              'Di dunia digital, tulisan dan emoji tetap bisa melukai hati teman. Pilihan terbaik adalah tidak ikut menyebarkan, mengingatkan dengan aman, menyimpan bukti untuk guru, dan mendukung Sari.',
            guideMessage: 'Temanmu masih membutuhkan bantuan. Yuk, coba pikirkan cara lain yang lebih aman!',
            npcExpressionAfter: 'brave',
            victimExpressionAfter: 'sad',
            playerExpressionAfter: 'worried',
          },
        ],
      },
    ],
    reflection: {
      id: 'ref_3',
      question: 'Mengapa meminta bantuan guru atau orang tua saat melihat perundungan fisik maupun di grup chat merupakan tindakan berani?',
      options: [
        {
          id: 'r3_o1',
          label: 'Karena kita mengutamakan keselamatan dan mengajak orang dewasa yang bisa melindungi semua anak.',
          affirmation: 'Tepat sekali! Berani melapor demi kebaikan dan keselamatan adalah sikap Duta SIGAP sejati.',
        },
        {
          id: 'r3_o2',
          label: 'Karena menjaga diri agar tidak membalas dengan kekerasan membantu menghentikan masalah dengan damai.',
          affirmation: 'Hebat! Kamu memahami cara bertindak aman di sekolah maupun di dunia digital.',
        },
      ],
    },
  },
];
