/* =========================================================
   ✏️  여기만 고치면 페이지 내용이 바뀝니다.

   - main      : 큰 커플 사진 경로
   - chars     : 캐릭터 2명
       name    : 이름
       color   : 대표색 (프롬프트 칸 테두리, 타이틀 옆 버튼 색)
       look    : 외형 프롬프트 (모바일 타이틀 옆 색깔 버튼으로 복사)
   - outfits   : 의상 목록. 항목을 추가하면 의상 칸이 자동으로 스크롤됩니다.
       img     : 의상(SD) 사진 경로
       prompts : [첫 번째 캐릭터 프롬프트, 두 번째 캐릭터 프롬프트]
                 백틱(`) 사이에 그대로 붙여넣으면 됩니다. 줄바꿈 OK.

   사진이 아직 없으면 회색 빈 칸으로 보입니다.
   ========================================================= */

window.PROMPT_DATA = [
  {
    id: 'milka',
    title: 'MilKa',
    titleFont: "'mieszkanie9', cursive",
    suffix: '+⊥+',
    color: '#e24511',
    main: 'images/milka/main.webp',
    chars: [
      {
        name: '밀란', color: '#ffe435',
        look: `boy, handsome male, dominant::, 0.7::freckles::, asymmetrical bangs, lifted bangs, 2::forehead::, 2::roots black::, 2::short light brown hair::, messy hair, sharp eyes,  2::blue gray  upturned sharp eyes, subtle bags under eyes::, 1.3::thick black eyebrows::, V-shaped eyebrows, -2::forked eyebrows::,`,   // 타이틀 옆 버튼으로 복사
      },
      {
        name: '리카', color: '#af2757',
        look: `girl, 25age, beautiful, slender, medium breasts::, pale skin, 3::crimson medium hair, parted wavy long hair, parted long bangs::, 2::white eyes, half-closed tsurime white eyes::, 2::expressionless::,`,   // 타이틀 옆 버튼으로 복사
      },
    ],
    deco: [{ text: '☆' }, { text: '♡' }],
    outfits: [
      {
        // 기본
        img: 'images/milka/outfit-1.webp',
        prompts: [
`layered clothes, gray hoodie shirt, hoodie down, black training jacket, Adidas jacket, chain::,`,   // 밀란
`dark navy auto mechanic jacket::,`,   // 리카
        ],
      },
      {
        // 겨울
        img: 'images/milka/outfit-2.webp',
        prompts: [
`zipped black down jacket, scarf, hoodie up::`,   // 밀란
`zipped white down jacket, scarf, hoodie up::,`,   // 리카
        ],
      },
      {
        // 옷2
        img: 'images/milka/outfit-3.webp',
        prompts: [
`white adidas track jaket, in black t, chain necklace::,`,   // 밀란
`black neat, jeans::,`,   // 리카
        ],
      },
      /* 의상 추가는 위 { … } 덩어리를 복사해서 이 자리에 붙이면 됩니다 */
    ],
  },

  {
    id: 'whatob',
    title: 'WhatOb',
    titleFont: "'Buttons', cursive",
    prefix: '&',            // PC 화면에서 이름 앞에 붙는 글자
    note: '[3.14]',         // 모바일 맨 아래 작은 글씨
    color: '#930fff',
    main: 'images/whatob/main.webp',
    chars: [
      {
        name: 'MAGPIE', color: '#ff3cb7',
        look: `boy, adult::, pink eyes, lean muscular body::, artificial humanoid::, pale skin, 1.5::patchwork skin::, 1.5::mismatched skin tones::, ivory skin, grayish beige skin patches, 1.0::black surgical sutures::, 1.4::stitched seams separating different skin tones::, stitched cheek, stitched neck, stitched shoulders, stitched arms, messy bleached blond wolf cut::, 2::long uneven bangs::, sharp tired eyes, black eyeliner, lip piercing, multiple ear piercings,  -2::forehead::, laughing, Tongue out,`,   // 타이틀 옆 버튼으로 복사
      },
      {
        name: 'MERINO', color: '#4b3bf9',
        look: `girl, adult ::, beautiful, big breasts::, one mole face, toned female, lean body, athletic, defined muscles, toned arms, bob wavy indigo hair, -2::hair behind ears::, 2::loosely tucked bangs, parted wavy bob hair, side up::, 2::periwinkle eyes, half-closed tareme periwinkle eyes::, -2:: v-shaped eyebrows::, raised inner eyebrows, blush,`,   // 타이틀 옆 버튼으로 복사
      },
    ],
    deco: [{ text: 'ㅍ', color: '#c0265a' }, { text: '>///<;', color: '#930fff' }],
    outfits: [
      {
        // 펑크 재킷 + 검정 후드
        img: 'images/whatob/outfit-1.webp',
        prompts: [
`1.6::punk rock fashion::, 1.4::visual kei::, 1.5::distressed black leather jacket::, open jacket, torn black shirt, 1.5::leather bondage harness::, crossed chest straps, multiple silver buckles, dangling chains, metal rings, studded choker, spiked accessories, asymmetrical leather straps,  1.2::military tactical gear::, tactical chest rig, magazine pouches, shoulder radio, military insignia, 2::cute character badge::,`,   // MAGPIE
`black dress, long dress, maxi dress, one-piece, hooded dress, sleeveless dress, fitted bodice,  1.2::sleeveless, bare arms, bare shoulders::, armholes, sleeveless hoodie, arm warmers, hood, hood up, black hood, structured hood, eyelets, grommets, drawstring, drawstring hood, high collar, zipper, front zipper,  cross necklace, silver cross, cross pendant, chain necklace, silver chain,  shoulder strap, utility strap, grommet strap, buckle strap, tactical strap,  side slit, high slit, double slit, thigh slit, slit skirt, long skirt,  braided belt, leather belt, medallion buckle, metal medallions, hanging cord, beaded tassels,  black socks, knee socks,  leg warmers, leather leg warmers, black leather, leg covers, gaiters, cargo pockets, flap pockets, flared leg warmers,  black boots, platform boots, chunky boots, chunky sole, thick sole,  all black, monochrome outfit, military, techwear, tactical, utility, dark, edgy, street fashion,`,   // MERINO
        ],
      },
      {
        // 분홍 목도리 + 니트
        img: 'images/whatob/outfit-2.webp',
        prompts: [
`black jacket, leather jacket, black leather jacket, glossy leather, shiny leather, biker jacket, rider jacket, zipper, silver zipper, fur collar, shearling collar, cream fur collar, large fur collar, sheepskin collar, fluffy collar, pink scarf, knit scarf, chunky knit scarf, cable knit, pastel pink, fringed scarf, scarf around neck, wrapped scarf, white turtleneck, light grey turtleneck, high neck, black gloves, leather gloves, glossy gloves, shiny gloves, black and pink, winter fashion, punk, edgy, cozy, layered clothes`,   // MAGPIE
`black sweater, navy sweater, knit sweater, oversized sweater, turtleneck, high neck, long sleeves, sleeves past wrists, wide sleeves, fair isle, nordic pattern, snowflake pattern, zigzag pattern, bow pattern, ribbon pattern, white pattern, black and white knit, black shorts, short shorts, shorts under sweater, grey pantyhose, grey tights, opaque tights, black leg warmers, knit leg warmers, ribbed leg warmers, slouchy leg warmers, scrunched, grey boots, fur boots, shaggy fur boots, fluffy boots, lace-up boots, black laces, chunky sole, black sole, black and grey, monochrome outfit, winter fashion, cozy, korean fashion, layered clothes`,   // MERINO
        ],
      },
      {
        // 검정 민소매 + 원피스
        img: 'images/whatob/outfit-3.webp',
        prompts: [
`black shirt, black tank top, sleeveless shirt, cut-off sleeves, high neck, fitted top, bare shoulders, bare arms, stitched seams, visible stitching, stitched panels, layered necklaces, chain necklace, silver chain, multiple chains, thick chain, casual,`,   // MAGPIE
`grey cardigan, light grey cardigan, cable knit cardigan, chunky knit, oversized cardigan, knit cardigan, open cardigan, off-shoulder cardigan, slipping off shoulders, long sleeves, sleeves past wrists, white dress, slip dress, white camisole dress, satin slip, silk dress, spaghetti straps, thin straps, loose dress, long dress, 
necklace, thin necklace, delicate necklace, barefoot, grey and white, soft colors, loungewear, cozy, minimal, layered clothes`,   // MERINO
        ],
      },
    ],
  },
];
