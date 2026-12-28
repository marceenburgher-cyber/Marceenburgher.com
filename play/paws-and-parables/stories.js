/* Paws & Parables: Little Paws, Big Lessons
   One entry per Paws & Parables book. To add a new story:
   1. Make a folder next to this file (for example "paws-of-faith/") with the book's pictures.
   2. Copy the Baby Jesus entry below, change the words and picture names, and add it to the list.
   Each question: q = the question from the book's "Little Paws, Big Lessons" page,
   img = a picture from the book, o = three answers [emoji, words, 1 if right],
   right = what the game says after a right answer, all:1 = every answer is right (open questions).
   An answer can carry a 4th item: a gentle hint shown if a child picks it. */
window.PAWS_STORIES = [
  {
    id: 'baby-jesus',
    title: 'Baby Jesus',
    edition: 'Christmas Special Edition',
    cover: 'baby-jesus/cover.jpg',
    note: 'Bible quotes are from the King James Version.',
    questions: [
      {
        q: 'Where did Baby Jesus sleep on the night He was born?',
        img: 'baby-jesus/manger.jpg',
        alt: 'Baby Jesus asleep on the hay in a wooden manger, with Curry resting beside Him',
        o: [
          ['🌾', 'In a manger, on soft hay', 1],
          ['🏰', 'In a palace', 0, 'Not a palace. Look at the picture. What is Baby Jesus lying on?'],
          ['🛏️', 'In a crib', 0, 'Remember Mommy\u2019s song: \u201cno crib for a bed.\u201d Try again!']
        ],
        right: 'Yes! Mary filled the manger with soft, clean hay, and that was Baby Jesus\u2019 very first bed.'
      },
      {
        q: 'Why do you think God chose a little stable instead of a palace?',
        img: 'baby-jesus/stable-or-palace.jpg',
        alt: 'Mommy reads the golden Bible Stories book while Curry pictures a palace and a little stable',
        o: [
          ['💛', 'To show that you don\u2019t need to be rich to be important', 1],
          ['💎', 'Because He wanted gold and jewels', 0, 'God could have chosen gold and jewels, but He didn\u2019t. Try again!'],
          ['🫏', 'Because the donkey was tired', 0, 'The donkey walked a long way, but that\u2019s not why. Try again!']
        ],
        right: 'That\u2019s it! Jesus came for the poor and the rich, the big and the small. He even came for little dogs like Curry.'
      },
      {
        q: 'What did the angels tell the shepherds?',
        img: 'baby-jesus/angels.jpg',
        alt: 'A shining angel and a choir of angels fill the night sky over the shepherds, their sheep and Curry',
        o: [
          ['😇', '\u201cFear not! A Saviour is born.\u201d', 1],
          ['🚪', '\u201cSorry, no room.\u201d', 0, 'That\u2019s what the busy innkeepers said. Try again!'],
          ['🐑', '\u201cBaa, baa!\u201d', 0, 'That\u2019s what the sheep said! What did the angels say?']
        ],
        right: 'Yes! The angel said, \u201cFear not: for, behold, I bring you good tidings of great joy.\u201d Then the angels sang, \u201cGlory to God in the highest!\u201d'
      },
      {
        q: 'What gifts did the wise men bring?',
        img: 'baby-jesus/gifts.jpg',
        alt: 'The wise men kneel with their gifts before Mary and young Jesus, with Curry sitting close by',
        o: [
          ['🎁', 'Gold, frankincense and myrrh', 1],
          ['🦴', 'A ball, a bone and a squeaky toy', 0, 'Ha! Those were Curry\u2019s guesses for his own present. Try again!'],
          ['🍰', 'Christmas cake', 0, 'Mmm, Mommy\u2019s Christmas cake smells sweet, but it wasn\u2019t a gift from the wise men. Try again!']
        ],
        right: 'Yes! Gold is a gift for a king, frankincense is a sweet-smelling gift for worship, and myrrh is a precious oil.'
      },
      {
        q: 'What is the greatest gift of Christmas?',
        img: 'baby-jesus/baby-jesus.jpg',
        alt: 'Mary holds Baby Jesus in the stable while Joseph, the animals and Curry gather close',
        o: [
          ['⭐', 'Jesus, because God loves us so much', 1],
          ['🎄', 'The biggest present under the tree', 0, 'Christmas isn\u2019t about the biggest present under the tree. Try again!'],
          ['❄️', 'Lots of snow', 0, 'Mommy\u2019s Christmas in Jamaica had no snow, and it was still full of love. Try again!']
        ],
        right: 'Yes! \u201cFor God so loved the world, that he gave his only begotten Son.\u201d'
      },
      {
        q: 'What is one way you can share love with someone this Christmas?',
        img: 'baby-jesus/love.jpg',
        alt: 'Curry gives Mommy a big, happy kiss while she holds the golden Bible Stories book',
        all: 1,
        o: [
          ['🤗', 'Give them a big hug', 1],
          ['🙏', 'Say a prayer for them', 1],
          ['🎶', 'Sing them a lullaby', 1]
        ],
        right: 'What a loving idea! The best gift we can give back is love. Love for God, and love for each other.'
      }
    ]
  }
];
