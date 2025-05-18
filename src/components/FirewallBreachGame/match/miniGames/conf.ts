export interface LogoOption {
  id: string
  url: string
  description: string
}
export interface Logo {
  id: string
  url: string
  description: string
}
export interface GameOption {
  name: string
  correctLogo: LogoOption
  trapLogos: LogoOption[]
}

export interface GameRound {
  round: number
  options: GameOption[]
  maxAttempts: number
}

export interface ScoringConfig {
  correctPair: number
  incorrectPenalty: number
  trapPenaltyDelay: number
}

export interface GameMessages {
  win: string
  lose: string
  roundWin: string
  roundLose: string
}

export interface DragNDropGameConfig {
  theme: string
  gameTimeLimit: number
  rounds: GameRound[]
  scoring: ScoringConfig
  maxMistakes: number
  messages: GameMessages
}
export const config: DragNDropGameConfig = {
  theme: 'Web Development Tools',
  gameTimeLimit: 120,
  rounds: [
    {
      round: 1,
      options: [
        {
          name: 'JavaScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg',
            id: '1',
            description: 'Logo oficial de JavaScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/J/javascript-logo-E967E87D74-seeklogo.com.png',
              id: '2',
              description: 'JavaScript con fondo amarillo',
            },
            {
              url: 'https://seeklogo.com/images/J/javascript-js-logo-2949701702-seeklogo.com.png',
              id: '3',
              description: 'JavaScript con diseño minimalista',
            },
          ],
        },
        {
          name: 'CSS3',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg',
            id: '4',
            description: 'Logo oficial de CSS3',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/C/css-3-logo-023C7A7D51-seeklogo.com.png',
              id: '5',
              description: 'CSS3 con diseño circular',
            },
            {
              url: 'https://seeklogo.com/images/C/css3-logo-F1E377A7BB-seeklogo.com.png',
              id: '6',
              description: 'CSS3 con fondo azul',
            },
          ],
        },
        {
          name: 'React',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
            id: '7',
            description: 'Logo oficial de React',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/P/preact-logo-8DCDAA6827-seeklogo.com.png',
              id: '8',
              description: 'Preact, similar a React',
            },
            {
              url: 'https://seeklogo.com/images/R/react-logo-7B3CE81517-seeklogo.com.png',
              id: '9',
              description: 'React con colores alternativos',
            },
          ],
        },
        {
          name: 'Vue.js',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg',
            id: '10',
            description: 'Logo oficial de Vue.js',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/V/vue-js-logo-1F76EF8F8C-seeklogo.com.png',
              id: '11',
              description: 'Vue.js con fondo oscuro',
            },
            {
              url: 'https://seeklogo.com/images/V/vue-js-logo-7C8F4AC75C-seeklogo.com.png',
              id: '12',
              description: 'Vue.js con diseño minimalista',
            },
          ],
        },
      ],
      maxAttempts: 3,
    },
    {
      round: 2,
      options: [
        {
          name: 'TypeScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg',
            id: '13',
            description: 'Logo oficial de TypeScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-92D4F9C1A8-seeklogo.com.png',
              id: '14',
              description: 'TypeScript con diseño alternativo',
            },
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-B29A3F462D-seeklogo.com.png',
              id: '15',
              description: 'TypeScript con colores oscuros',
            },
          ],
        },
        {
          name: 'HTML5',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg',
            id: '16',
            description: 'Logo oficial de HTML5',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/H/html-4-logo-8B8DCA0FBA-seeklogo.com.png',
              id: '17',
              description: 'HTML4, versión anterior',
            },
            {
              url: 'https://seeklogo.com/images/H/html5-logo-EF92D240D7-seeklogo.com.png',
              id: '18',
              description: 'HTML5 con colores invertidos',
            },
          ],
        },
        {
          name: 'Node.js',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg',
            id: '19',
            description: 'Logo oficial de Node.js',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/N/node-js-logo-0278AB5700-seeklogo.com.png',
              id: '20',
              description: 'Node.js con fondo oscuro',
            },
            {
              url: 'https://seeklogo.com/images/N/nodejs-logo-FBE96E4495-seeklogo.com.png',
              id: '21',
              description: 'Node.js con diseño simplificado',
            },
          ],
        },
        {
          name: 'Angular',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg',
            id: '22',
            description: 'Logo oficial de Angular',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/A/angular-icon-logo-9946D79CF5-seeklogo.com.png',
              id: '23',
              description: 'Angular con diseño monocromático',
            },
            {
              url: 'https://seeklogo.com/images/A/angular-logo-B76B1CDE98-seeklogo.com.png',
              id: '24',
              description: 'Angular con colores alternativos',
            },
          ],
        },
      ],
      maxAttempts: 3,
    },
    {
      round: 3,
      options: [
        {
          name: 'JavaScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg',
            id: '25',
            description: 'Logo oficial de JavaScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/J/javascript-logo-8892AEFCAC-seeklogo.com.png',
              id: '26',
              description: 'JavaScript con borde negro',
            },
            {
              url: 'https://seeklogo.com/images/J/javascript-js-logo-2949701702-seeklogo.com.png',
              id: '27',
              description: 'JavaScript con diseño minimalista',
            },
          ],
        },
        {
          name: 'React',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
            id: '28',
            description: 'Logo oficial de React',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/R/react-logo-7B3CE81517-seeklogo.com.png',
              id: '29',
              description: 'React con colores alternativos',
            },
            {
              url: 'https://seeklogo.com/images/P/preact-logo-8DCDAA6827-seeklogo.com.png',
              id: '30',
              description: 'Preact, similar a React',
            },
          ],
        },
        {
          name: 'CSS3',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg',
            id: '31',
            description: 'Logo oficial de CSS3',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/C/css-3-logo-023C7A7D51-seeklogo.com.png',
              id: '32',
              description: 'CSS3 con diseño circular',
            },
            {
              url: 'https://seeklogo.com/images/C/css3-logo-F1E377A7BB-seeklogo.com.png',
              id: '33',
              description: 'CSS3 con fondo azul',
            },
          ],
        },
        {
          name: 'Vue.js',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg',
            id: '34',
            description: 'Logo oficial de Vue.js',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/V/vue-js-logo-1F76EF8F8C-seeklogo.com.png',
              id: '35',
              description: 'Vue.js con fondo oscuro',
            },
            {
              url: 'https://seeklogo.com/images/V/vue-js-logo-7C8F4AC75C-seeklogo.com.png',
              id: '36',
              description: 'Vue.js con diseño minimalista',
            },
          ],
        },
      ],
      maxAttempts: 1,
    },
    {
      round: 4,
      options: [
        {
          name: 'TypeScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg',
            id: '37',
            description: 'Logo oficial de TypeScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-92D4F9C1A8-seeklogo.com.png',
              id: '38',
              description: 'TypeScript con diseño alternativo',
            },
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-B29A3F462D-seeklogo.com.png',
              id: '39',
              description: 'TypeScript con colores oscuros',
            },
          ],
        },
        {
          name: 'HTML5',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg',
            id: '40',
            description: 'Logo oficial de HTML5',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/H/html-4-logo-8B8DCA0FBA-seeklogo.com.png',
              id: '41',
              description: 'HTML4, versión anterior',
            },
            {
              url: 'https://seeklogo.com/images/H/html5-logo-EF92D240D7-seeklogo.com.png',
              id: '42',
              description: 'HTML5 con colores invertidos',
            },
          ],
        },
        {
          name: 'Node.js',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg',
            id: '43',
            description: 'Logo oficial de Node.js',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/N/node-js-logo-0278AB5700-seeklogo.com.png',
              id: '44',
              description: 'Node.js con fondo oscuro',
            },
            {
              url: 'https://seeklogo.com/images/N/nodejs-logo-FBE96E4495-seeklogo.com.png',
              id: '45',
              description: 'Node.js con diseño simplificado',
            },
          ],
        },
        {
          name: 'Angular',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg',
            id: '46',
            description: 'Logo oficial de Angular',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/A/angular-icon-logo-9946D79CF5-seeklogo.com.png',
              id: '47',
              description: 'Angular con diseño monocromático',
            },
            {
              url: 'https://seeklogo.com/images/A/angular-logo-B76B1CDE98-seeklogo.com.png',
              id: '48',
              description: 'Angular con colores alternativos',
            },
          ],
        },
      ],
      maxAttempts: 1,
    },
    {
      round: 5,
      options: [
        {
          name: 'JavaScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg',
            id: '49',
            description: 'Logo oficial de JavaScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/J/javascript-logo-E967E87D74-seeklogo.com.png',
              id: '50',
              description: 'JavaScript con fondo amarillo',
            },
            {
              url: 'https://seeklogo.com/images/J/javascript-logo-8892AEFCAC-seeklogo.com.png',
              id: '51',
              description: 'JavaScript con borde negro',
            },
          ],
        },
        {
          name: 'React',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
            id: '52',
            description: 'Logo oficial de React',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/P/preact-logo-8DCDAA6827-seeklogo.com.png',
              id: '53',
              description: 'Preact, similar a React',
            },
            {
              url: 'https://seeklogo.com/images/R/react-logo-7B3CE81517-seeklogo.com.png',
              id: '54',
              description: 'React con colores alternativos',
            },
          ],
        },
        {
          name: 'CSS3',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg',
            id: '55',
            description: 'Logo oficial de CSS3',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/C/css-3-logo-023C7A7D51-seeklogo.com.png',
              id: '56',
              description: 'CSS3 con diseño circular',
            },
            {
              url: 'https://seeklogo.com/images/C/css3-logo-F1E377A7BB-seeklogo.com.png',
              id: '57',
              description: 'CSS3 con fondo azul',
            },
          ],
        },
        {
          name: 'TypeScript',
          correctLogo: {
            url: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg',
            id: '58',
            description: 'Logo oficial de TypeScript',
          },
          trapLogos: [
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-92D4F9C1A8-seeklogo.com.png',
              id: '59',
              description: 'TypeScript con diseño alternativo',
            },
            {
              url: 'https://seeklogo.com/images/T/typescript-logo-B29A3F462D-seeklogo.com.png',
              id: '60',
              description: 'TypeScript con colores oscuros',
            },
          ],
        },
      ],
      maxAttempts: 1,
    },
  ],
  scoring: {
    correctPair: 20,
    incorrectPenalty: -5,
    trapPenaltyDelay: 1,
  },
  maxMistakes: 8,
  messages: {
    win: '¡Red desbloqueada! Eres un genio del desarrollo web.',
    lose: '¡Cortocircuito detectado! Inténtalo de nuevo.',
    roundWin: '¡Ronda completada! Preparando siguiente desafío...',
    roundLose: 'Intentos agotados. ¿Pasar a la siguiente ronda?',
  },
}
