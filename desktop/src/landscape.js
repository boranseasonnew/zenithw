'use strict';

// Original layered artwork shared by the empty library and the download sheet.
function landscape(theme) {
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const stars=repeat(40,i=>`<circle cx="${(i*73+7)%320}" cy="${(i*i*13+21)%118}" r="${.45+(i%4)*.26}" opacity="${.4+i%5*.12}"/>`);
  const forest=(color,y,seed)=>`<g fill="${color}">${repeat(25,i=>{
    const x=i*14-6,base=y+Math.sin(i*.4+seed)*9,scale=.35+(i*17%9)*.06+Math.abs(160-x)/220;
    return `<path transform="translate(${x} ${base}) scale(${scale})" d="M0 -44L-8 -26L-4 -27L-12 -15L-7 -17L-15 -3L-2 -6V5H2V-6L15 -3L7 -17L12 -15L4 -27L8 -26Z"/>`;
  })}<path d="M0 ${y-10}H320V180H0Z"/></g>`;
  const moon=(x,y,r,color)=>`<g fill="${color}"><circle cx="${x}" cy="${y}" r="${r+18}" opacity=".06"/><circle cx="${x}" cy="${y}" r="${r+8}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}"/></g>`;
  const bats='<path fill="#170f26" d="M0 0Q11 1 12 6L14 3L16 6Q21 0 29 0Q22 4 24 9Q17 7 14 14Q11 8 5 9Q7 4 0 0"/>';
  const witch=`<g class="broom-flight">
    <g transform="translate(80 4) rotate(-9 80 95)" fill="#160e24">
      <path d="M35 91L162 91Q167 93 162 95L35 95Z"/>
      <path d="M44 90Q27 81 1 86L13 90L-5 92L4 95L-4 101Q19 105 44 96Z"/>
      <path fill="#c285fa" d="M34 87L39 88V99L34 100Z"/>
      <path d="M90 43Q98 43 97 52L101 57L97 57Q98 63 92 62L91 67L80 64L84 58Q72 56 77 46Z"/>
      <path d="M83 47C63 41 62 60 40 48Q43 57 58 58Q45 67 31 59Q40 76 63 62Q54 69 48 70Q74 71 87 54Z"/>
      <path d="M56 44Q63 48 76 42Q81 26 72 16Q91 21 97 42Q108 44 115 40Q105 52 80 50Q61 49 56 44Z"/>
      <path fill="#9a5bea" d="M77 38L95 37L97 42L76 43Z"/>
      <path fill="#ffcf79" d="M88 37H93V42H88Z"/>
      <path d="M82 60Q92 59 95 69L90 80Q101 82 106 90Q90 98 73 94L48 97Q53 88 73 80L76 72Q55 84 31 73Q65 78 82 60Z"/>
      <path d="M92 67L102 79L116 89L120 93L112 94L96 83L86 73Z"/>
      <path d="M70 93Q95 73 112 85Q121 88 109 104L103 114L109 120Q97 120 94 114L103 94L76 95Z"/>
      <path d="M85 91L100 95L85 114L90 120Q80 119 77 113L88 97L75 94Z"/>
      <path fill="#a879ef" d="M79 61Q88 64 93 62L95 66Q87 69 79 65C65 67 61 79 39 71C63 74 61 60 79 61Z"/>
      <path fill="#edceff" d="M9 74L11 79L16 81L11 82L9 88L7 82L2 81L7 79ZM-17 99L-15 103L-11 105L-15 106L-17 110L-19 106L-23 105L-19 103Z"/>
    </g></g>`;
  const pumpkin=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#718956" d="M-3 0Q0 -9 -7 -13L2 -14L4 0Z"/><ellipse rx="29" ry="20" cy="13" fill="#bf4825"/><ellipse rx="20" ry="21" cy="13" fill="#f77921"/><ellipse rx="10" ry="22" cy="13" fill="#fd902d"/><path class="lantern" fill="#ffe484" d="M-20 10L-14 1L-6 12ZM6 12L14 1L20 10ZM-21 15L-11 20L-7 17L0 23L7 17L11 20L21 15Q3 39 -21 15Z"/></g>`;
  const cabin=`<g transform="translate(111 92)"><path fill="#7c3941" d="M0 58V22L28 0L55 24V58ZM55 23H93V58H55Z"/><path fill="#502f43" d="M28 0H70L100 28H56Z"/><path stroke="#f6f7ee" stroke-width="6" fill="none" d="M-5 27L28 0H72L99 26H57L28 0"/><path fill="#ffd177" d="M18 23H33V35H18ZM63 33H74V44H63ZM78 33H89V44H78ZM20 42H31V57H20Z"/><path fill="#904841" d="M57 1V-12H67V1Z"/><path stroke="#fff" opacity=".5" stroke-width="4" fill="none" d="M62 -20Q48 -27 64 -33T56 -46"/></g>`;
  const pine=`<g transform="translate(231 55)"><path fill="#144e3c" d="M0 0L-25 41L-13 38L-35 66L-19 62L-45 97H45L19 62L35 66L13 38L25 41Z"/><path stroke="#ffc06f" stroke-width="2" fill="none" d="M-16 26Q0 45 20 33M-25 51Q0 70 29 57M-36 84Q10 92 31 78"/>${repeat(13,i=>`<circle fill="${['#ff667b','#ffe38a','#b3fff4'][i%3]}" cx="${(i*23)%38-18}" cy="${25+i*5}" r="2.6"/>`)}<path fill="#ffe590" d="M0 -12L3 -3L12 -3L5 3L7 11L0 6L-8 11L-5 3L-12 -3L-3 -3Z"/></g>`;
  const scenes={
    witcher:`${moon(168,75,54,'#fff1cf')}${forest('#48346e',153,0)}${forest('#211932',172,1)}
      <g transform="translate(38 53) scale(.65)">${bats}</g><g transform="translate(254 33) scale(.48)">${bats}</g>${witch}`,
    pumpkin:`${moon(192,79,49,'#ffd485')}${forest('#56263e',156,0)}
      <path fill="#231423" d="M98 151V79H89L115 36L137 79H128V99L156 79L178 97V60H169L190 23L209 60H201V115L224 124V158Z"/>
      <path fill="#ffb14e" d="M108 82H115V98H108ZM185 67H192V83H185ZM145 106H154V122H145ZM163 110H168V122H163Z"/>
      <g transform="translate(57 42)">${bats}</g><g transform="translate(136 28) scale(.6)">${bats}</g><g transform="translate(222 51) scale(.7)">${bats}</g>
      ${forest('#21121e',179,0)}${pumpkin(53,140,.8)}${pumpkin(96,134,1.25)}${pumpkin(244,142,.85)}`,
    christmas:`${moon(96,58,29,'#fff2cf')}<path fill="#477581" d="M0 125L84 76L130 122L200 60L320 128V180H0Z"/>${forest('#184549',147,0)}
      <path fill="#bcdadc" d="M0 145Q90 118 190 151T320 128V180H0Z"/>${cabin}${pine}
      <path fill="#eff8f9" d="M0 159Q170 131 320 160V180H0Z"/><g class="snow" fill="white">${stars}</g>`,
    cat:`${moon(222,52,27,'#ffe2bc')}
      <path fill="#4a3d63" d="M0 92H39V72H69V124H99V104H124V82H166V115H208V99H232V76H265V113H290V69H320V180H0Z"/>
      ${repeat(22,i=>`<rect fill="#ffdea1" x="${i*47%320}" y="${124+i*31%24}" width="4" height="7"/>`)}
      <path fill="#231d37" d="M32 0H40V160H32ZM276 0H284V160H276ZM0 153H320V180H0Z"/>
      <path class="cat-tail" fill="none" stroke="#17152b" stroke-width="13" d="M176 148C214 155 244 147 222 122S246 91 250 108"/>
      <path fill="#17152b" d="M121 156Q117 132 137 105Q121 99 126 74L124 48L145 64Q159 59 173 64L194 48L192 77Q199 96 181 107Q203 138 195 156Z"/>
      <path fill="#f0a1ad" d="M131 58L144 69L131 73ZM187 58L174 69L187 73ZM155 91H163L159 95Z"/>
      <g class="blink" fill="#ffdc83"><ellipse cx="143" cy="84" rx="7" ry="6"/><ellipse cx="175" cy="84" rx="7" ry="6"/><path fill="#1c1428" d="M142 79H145V89H142ZM173 79H176V89H173Z"/></g>
      <path stroke="#ffcab7" fill="none" d="M137 95L110 90M137 98L109 101M181 95L208 90M181 98L209 101M151 98Q155 103 159 97Q163 103 167 98"/>
      <path stroke="#d386ae" stroke-width="6" d="M138 111Q160 119 181 111"/><circle fill="#ffd485" cx="160" cy="118" r="6"/>`,
    dog:`${moon(236,54,31,'#ffde8d')}<path fill="#9c824d" d="M0 147Q77 67 167 126T320 101V180H0Z"/><path fill="#53634a" d="M0 143Q175 110 320 144V180H0Z"/>
      <path fill="#e9a451" d="M110 180Q110 116 160 111Q208 116 210 180Z"/>
      <path stroke="#d34c38" stroke-width="12" d="M123 134Q160 149 197 134"/><circle cx="160" cy="148" r="9" fill="#ffe38c"/>
      <path class="dog-ear left" fill="#9d542c" d="M135 51Q117 28 90 81Q73 132 115 108Z"/>
      <path class="dog-ear right" fill="#9d542c" d="M185 51Q203 28 230 81Q247 132 205 108Z"/>
      <path fill="#f0ad5d" d="M106 99Q104 38 160 39Q216 38 214 99Q215 135 160 139Q105 135 106 99Z"/>
      <path fill="#fff0d5" d="M145 41Q160 37 175 41L166 82Q210 91 201 116Q194 139 160 139Q126 139 119 116Q110 91 154 82Z"/>
      <g fill="#34202a" class="blink"><circle cx="134" cy="84" r="7"/><circle cx="186" cy="84" r="7"/><circle fill="white" cx="136" cy="82" r="2.5"/><circle fill="white" cx="188" cy="82" r="2.5"/></g>
      <path fill="#352128" d="M148 99Q160 92 172 99Q174 105 160 111Q146 105 148 99Z"/>
      <path fill="#ed8290" d="M150 118V126Q161 150 170 126V118Z"/>
      <path stroke="#352128" stroke-width="3" fill="none" d="M160 107V113Q147 128 138 114M160 113Q173 128 182 114"/>
      ${repeat(12,i=>`<circle cx="${i<6?i*19:215+(i-6)*19}" cy="${144+i*17%35}" r="${2+i%3}" fill="#ffdf99"/>`)}`
  };
  if(!scenes[theme])return '';
  return `<svg class="story" viewBox="0 0 320 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#fff8df">${theme==='dog'?'':stars}</g>${scenes[theme]}</svg>`;
}
