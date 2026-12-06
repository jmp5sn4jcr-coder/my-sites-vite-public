module.exports = {
    content: [
      "./src/**/*.html",
    ],
    safelist: [
      'opacity-10',
      'translate-x-5',
      'translate-x-20',
      'duration-300',
      'transition-all', 
      'duration-200'
    ],
    theme: {
      screens: {
        'bpc': {'max': '1921px'},
        'pc': {'max': '1537px'}, 
        'mvpc': {'max': '1441px'},
        'olpc': {'max': '1241px'},
        'laptop': {'max': '1025px'},
        'laptopcl': {'max': '768px'},
        'mobile': {'max': '639px'},
        'mobilesm': { 'max': '345px' },
      },
      extend: {
        // Общие расширения для всех сайтов
      },
    },
    plugins: [
        require('@tailwindcss/aspect-ratio'),
        require('@tailwindcss/typography'),
    ],
  }
