{\rtf1\ansi\ansicpg1252\cocoartf2865
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import React, \{ useState \} from 'react';\
import \{ ChevronRight, ChevronLeft, BarChart3 \} from 'lucide-react';\
\
const ArchetypeQuiz = () => \{\
  const questions = [\
    \{ id: 1, text: "I do research & gather information without pre-conceived ideas", archetype: "Sage" \},\
    \{ id: 2, text: "I'll often say and do what others are thinking, but don't", archetype: "Outlaw" \},\
    \{ id: 3, text: "The journey of developing my own personal well-being, helps me help others.", archetype: "Catalyst" \},\
    \{ id: 4, text: "I don't conform to conventions", archetype: "Outlaw" \},\
    \{ id: 5, text: "I believe in the long run everything is working in my favour", archetype: "Innocent" \},\
    \{ id: 6, text: "I get over my fears and get on with things", archetype: "Crusader" \},\
    \{ id: 7, text: "It gives me joy to support and help others thrive", archetype: "Caregiver" \},\
    \{ id: 8, text: "I aim to be the real me in every situation even if it's socially awkward", archetype: "Creator" \},\
    \{ id: 9, text: "When life gets too mundane, I get a little stir-crazy", archetype: "Entertainer" \},\
    \{ id: 10, text: "I feel good when I am reassuring others.", archetype: "Caregiver" \},\
    \{ id: 11, text: "I am known by others as 'The fun one!'", archetype: "Entertainer" \},\
    \{ id: 12, text: "I am naturally sensual", archetype: "Lover" \},\
    \{ id: 13, text: "I believe that people don't intend for others to suffer", archetype: "Innocent" \},\
    \{ id: 14, text: "I get along well with most people & like being part of the group", archetype: "Girl Next Door" \},\
    \{ id: 15, text: "I am happier giving to others than receiving.", archetype: "Caregiver" \},\
    \{ id: 16, text: "I'd rather have loved and lost than never to have loved at all.", archetype: "Lover" \},\
    \{ id: 17, text: "I seize every day with enthusiasm - people, activities, surroundings, work", archetype: "Lover" \},\
    \{ id: 18, text: "I remain objective by looking at the big picture.", archetype: "Sage" \},\
    \{ id: 19, text: "I actively shape my own life experience & personal expression", archetype: "Creator" \},\
    \{ id: 20, text: "I believe there are many valid perspectives in any situation", archetype: "Sage" \},\
    \{ id: 21, text: "I've changed from the person I used to think I was.", archetype: "Outlaw" \},\
    \{ id: 22, text: "I work hard and know that life isn't always easy", archetype: "Girl Next Door" \},\
    \{ id: 23, text: "My growth in life is proportional to my spiritual development", archetype: "Catalyst" \},\
    \{ id: 24, text: "It's easier to be accountable to others than to myself", archetype: "Caregiver" \},\
    \{ id: 25, text: "I get fulfillment through my relationships", archetype: "Lover" \},\
    \{ id: 26, text: "I like to demonstrate my success", archetype: "Boss" \},\
    \{ id: 27, text: "I trust my past experience and don't get swayed by pipe dreams", archetype: "Girl Next Door" \},\
    \{ id: 28, text: "I treat rules like general guidelines", archetype: "Entertainer" \},\
    \{ id: 29, text: "I like helping people find each other through matchmaking or networking", archetype: "Lover" \},\
    \{ id: 30, text: "I avoid being alone and excluded at all costs", archetype: "Girl Next Door" \},\
    \{ id: 31, text: "Sometimes I experience extreme achievement with absolute ease", archetype: "Creator" \},\
    \{ id: 32, text: "It's natural for me to take charge in group situations", archetype: "Boss" \},\
    \{ id: 33, text: "I am on a journey of continual self exploration", archetype: "Explorer" \},\
    \{ id: 34, text: "I live in the moment and sometimes avoid facing problems", archetype: "Innocent" \},\
    \{ id: 35, text: "I'd rather take on the responsibility & make the decisions", archetype: "Boss" \},\
    \{ id: 36, text: "I am always seeking out the facts behind the fiction.", archetype: "Sage" \},\
    \{ id: 37, text: "My inner reality impacts my outer reality", archetype: "Catalyst" \},\
    \{ id: 38, text: "I like to develop standardised practices", archetype: "Boss" \},\
    \{ id: 39, text: "I'll risk myself in defence of my beliefs", archetype: "Crusader" \},\
    \{ id: 40, text: "I'll challenge any wrong-doing I am aware of", archetype: "Crusader" \},\
    \{ id: 41, text: "Objectivity is my priority", archetype: "Sage" \},\
    \{ id: 42, text: "My dreams, ideas & conversations often spark transformation", archetype: "Catalyst" \},\
    \{ id: 43, text: "Making people laugh is my life's pleasure", archetype: "Entertainer" \},\
    \{ id: 44, text: "I achieve goals & success through discipline", archetype: "Crusader" \},\
    \{ id: 45, text: "I feel love for all people & am comfortable displaying that love", archetype: "Lover" \},\
    \{ id: 46, text: "I am good at matching projects with people's capabilities", archetype: "Boss" \},\
    \{ id: 47, text: "My independence & freedom is my priority", archetype: "Explorer" \},\
    \{ id: 48, text: "I believe there is a link between all people and all things in the world", archetype: "Catalyst" \},\
    \{ id: 49, text: "I see the silver-linings in situations", archetype: "Innocent" \},\
    \{ id: 50, text: "I rely on common sense and recognise pitfalls easily", archetype: "Girl Next Door" \},\
    \{ id: 51, text: "I feel unsettled & bored when I am expected to conform", archetype: "Explorer" \},\
    \{ id: 52, text: "I am ridding myself of things that are out of alignment for me", archetype: "Outlaw" \},\
    \{ id: 53, text: "I enjoy bringing serious people out of their shell", archetype: "Entertainer" \},\
    \{ id: 54, text: "The soul needs a little chaos now and then", archetype: "Entertainer" \},\
    \{ id: 55, text: "I am a better person now because of the sacrifices I have made for others", archetype: "Caregiver" \},\
    \{ id: 56, text: "I am rarely flustered and often socially aloof", archetype: "Sage" \},\
    \{ id: 57, text: "I challenge people who are offensive", archetype: "Crusader" \},\
    \{ id: 58, text: "I love 'ah-ha' moments that lead to shifts in perception & behaviour", archetype: "Catalyst" \},\
    \{ id: 59, text: "I make a difference by who I am as much as by what I do.", archetype: "Crusader" \},\
    \{ id: 60, text: "I am disappear into my imagination easily", archetype: "Creator" \},\
    \{ id: 61, text: "I enjoy being disruptive and pushing boundaries", archetype: "Outlaw" \},\
    \{ id: 62, text: "I explore new possibilities in search of my ideal life", archetype: "Explorer" \},\
    \{ id: 63, text: "I inherently trust other people", archetype: "Innocent" \},\
    \{ id: 64, text: "I actively attempt to turn my dreams into reality", archetype: "Creator" \},\
    \{ id: 65, text: "I am a good person & appreciate simple pleasures so I will have a good life", archetype: "Innocent" \},\
    \{ id: 66, text: "I break outdated rules and am unconcerned about offending people", archetype: "Outlaw" \},\
    \{ id: 67, text: "I want to provide for everyone in all situations", archetype: "Boss" \},\
    \{ id: 68, text: "I struggle to say no to others", archetype: "Caregiver" \},\
    \{ id: 69, text: "I have so many ideas and so little time", archetype: "Creator" \},\
    \{ id: 70, text: "I believe there is always greener grass somewhere", archetype: "Explorer" \},\
    \{ id: 71, text: "I don't like standing out & ensure that everyone is included", archetype: "Girl Next Door" \},\
    \{ id: 72, text: "The journey is as important as the destination", archetype: "Explorer" \},\
    \{ id: 73, text: "I like visible orderliness and quality craftsmanship", archetype: "Boss" \},\
    \{ id: 74, text: "I empathise deeply & understand what others need, sometimes before they do.", archetype: "Caregiver" \},\
    \{ id: 75, text: "I am deeply curious about learning & applying universal principles in my life", archetype: "Catalyst" \},\
    \{ id: 76, text: "I enjoy making something beautiful out of nothing", archetype: "Creator" \},\
    \{ id: 77, text: "I develop my strength & resilience so I can protect myself & others", archetype: "Crusader" \},\
    \{ id: 78, text: "Humor is a way I communicate difficult truths", archetype: "Entertainer" \},\
    \{ id: 79, text: "I enjoy spontaneous adventures and new experiences", archetype: "Explorer" \},\
    \{ id: 80, text: "I like to share connection and relatability with others", archetype: "Girl Next Door" \},\
    \{ id: 81, text: "I long for the simple things in life", archetype: "Innocent" \},\
    \{ id: 82, text: "I follow my bliss and commit 100% to the people & things I love", archetype: "Lover" \},\
    \{ id: 83, text: "Solving old problems demands radical new solutions.", archetype: "Outlaw" \},\
    \{ id: 84, text: "My quest for more information allows me to educate others", archetype: "Sage" \}\
  ];\
\
  const [currentQuestion, setCurrentQuestion] = useState(0);\
  const [responses, setResponses] = useState(\{\});\
  const [showResults, setShowResults] = useState(false);\
\
  const responseOptions = [\
    \{ value: 1, label: 'Strongly Disagree' \},\
    \{ value: 2, label: 'Disagree' \},\
    \{ value: 3, label: 'Neutral' \},\
    \{ value: 4, label: 'Agree' \},\
    \{ value: 5, label: 'Strongly Agree' \}\
  ];\
\
  const handleResponse = (value) => \{\
    setResponses(\{ ...responses, [currentQuestion]: value \});\
  \};\
\
  const nextQuestion = () => \{\
    if (currentQuestion < questions.length - 1) \{\
      setCurrentQuestion(currentQuestion + 1);\
    \} else \{\
      calculateResults();\
    \}\
  \};\
\
  const prevQuestion = () => \{\
    if (currentQuestion > 0) \{\
      setCurrentQuestion(currentQuestion - 1);\
    \}\
  \};\
\
  const calculateResults = () => \{\
    setShowResults(true);\
  \};\
\
  const getArchetypeResults = () => \{\
    const archetypeScores = \{\};\
    \
    questions.forEach((q, idx) => \{\
      const response = responses[idx] || 0;\
      const archetype = q.archetype;\
      \
      if (!archetypeScores[archetype]) \{\
        archetypeScores[archetype] = \{ total: 0, count: 0 \};\
      \}\
      \
      archetypeScores[archetype].total += response;\
      archetypeScores[archetype].count += 1;\
    \});\
\
    const archetypeAverages = Object.entries(archetypeScores).map(([name, data]) => (\{\
      name,\
      average: data.total / data.count,\
      percentage: (data.total / (data.count * 5)) * 100\
    \}));\
\
    return archetypeAverages.sort((a, b) => b.average - a.average);\
  \};\
\
  const getArchetypeDescription = (archetype) => \{\
    const descriptions = \{\
      "Sage": "You are driven by the pursuit of truth and wisdom. With a natural ability to analyze and remain objective, you gather knowledge without bias and share insights that help others see the bigger picture. Your clarity of thought and intellectual depth make you a trusted advisor.",\
      "Outlaw": "You challenge the status quo and aren't afraid to break outdated rules. With a rebellious spirit and transformative vision, you see problems that others ignore and dare to solve them in revolutionary ways. Your authenticity and courage inspire necessary change.",\
      "Catalyst": "You are a transformative presence who sparks growth and shifts in perception. Deeply connected to universal principles and inner wisdom, you help others see new possibilities and awaken to their potential. Your spiritual depth creates ripples of change wherever you go.",\
      "Innocent": "You bring optimism and faith to the world, believing in the inherent goodness of life and people. With your trusting nature and appreciation for simple pleasures, you remind others to find joy in the present moment and maintain hope even in difficult times.",\
      "Crusader": "You are a courageous champion who stands up for what's right. With discipline and strength, you overcome fears to protect others and defend your beliefs. Your resilience and moral conviction make you a powerful force for justice and positive change.",\
      "Caregiver": "You find deep fulfillment in nurturing and supporting others. With exceptional empathy and selflessness, you often sense what people need before they do. Your compassionate presence creates safety and helps others thrive.",\
      "Creator": "You are an imaginative visionary who brings new ideas into reality. With boundless creativity and authentic self-expression, you transform dreams into tangible form. Your artistic spirit and innovative thinking create beauty and meaning in the world.",\
      "Entertainer": "You bring joy, spontaneity, and lightness wherever you go. With your playful spirit and sense of humor, you help others break free from seriousness and embrace life's adventures. Your infectious energy reminds people not to take life too seriously.",\
      "Lover": "You are passionate and fully present, embracing life with enthusiasm and deep feeling. Whether in relationships, experiences, or your work, you commit wholeheartedly and create meaningful connections. Your warmth and sensuality enrich everything you touch.",\
      "Girl Next Door": "You are grounded, relatable, and genuinely connected to others. With practical wisdom and common sense, you value inclusion and hard work. Your down-to-earth nature and ability to connect with anyone makes you a beloved presence in any community.",\
      "Boss": "You are a natural leader who takes charge and creates order from chaos. With strategic thinking and decisive action, you build systems, delegate effectively, and achieve ambitious goals. Your strength and organizational skills inspire confidence and results.",\
      "Explorer": "You are driven by freedom and the pursuit of new experiences. With an adventurous spirit and restless curiosity, you continuously seek your authentic path and ideal life. Your independence and willingness to venture into the unknown inspire others to expand their horizons."\
    \};\
    return descriptions[archetype] || "";\
  \};\
\
  const progress = ((currentQuestion + 1) / questions.length) * 100;\
  const answeredCount = Object.keys(responses).length;\
\
  if (showResults) \{\
    const results = getArchetypeResults();\
    const topThree = results.slice(0, 3);\
    \
    return (\
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">\
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">\
          <div className="text-center mb-8">\
            <BarChart3 className="w-16 h-16 mx-auto text-purple-600 mb-4" />\
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Archetype Results</h1>\
            <p className="text-gray-600">Here's your personality archetype breakdown</p>\
          </div>\
\
          <div className="mb-8 p-6 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl">\
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Your Unique Profile</h2>\
            <div className="space-y-4">\
              \{topThree.map((archetype, idx) => (\
                <div key=\{archetype.name\} className="bg-white rounded-lg p-5 shadow-sm">\
                  <div className="flex items-start gap-3 mb-2">\
                    <span className="text-xl font-bold text-purple-600 mt-1">#\{idx + 1\}</span>\
                    <div>\
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">\{archetype.name\}</h3>\
                      <p className="text-gray-700 leading-relaxed">\{getArchetypeDescription(archetype.name)\}</p>\
                    </div>\
                  </div>\
                </div>\
              ))\}\
            </div>\
          </div>\
\
          <div className="space-y-6">\
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Complete Archetype Scores</h3>\
            \{results.map((archetype, idx) => (\
              <div key=\{archetype.name\} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">\
                <div className="flex justify-between items-center mb-3">\
                  <div className="flex items-center gap-3">\
                    <span className="text-2xl font-bold text-purple-600">#\{idx + 1\}</span>\
                    <h3 className="text-xl font-semibold text-gray-800">\{archetype.name\}</h3>\
                  </div>\
                  <span className="text-lg font-medium text-gray-700">\
                    \{archetype.average.toFixed(2)\}/5.00\
                  </span>\
                </div>\
                \
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">\
                  <div \
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"\
                    style=\{\{ width: `$\{archetype.percentage\}%` \}\}\
                  />\
                </div>\
                \
                <p className="text-sm text-gray-600 mt-2">\
                  \{archetype.percentage.toFixed(1)\}% alignment\
                </p>\
              </div>\
            ))\}\
          </div>\
\
          <div className="mt-8 p-6 bg-blue-50 rounded-lg">\
            <h3 className="font-semibold text-gray-800 mb-2">Your Top 3 Archetypes:</h3>\
            <div className="flex flex-wrap gap-3">\
              \{results.slice(0, 3).map((archetype, idx) => (\
                <span \
                  key=\{archetype.name\}\
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"\
                >\
                  \{idx + 1\}. \{archetype.name\}\
                </span>\
              ))\}\
            </div>\
          </div>\
\
          <button\
            onClick=\{() => \{\
              setShowResults(false);\
              setCurrentQuestion(0);\
              setResponses(\{\});\
            \}\}\
            className="w-full mt-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"\
          >\
            Retake Quiz\
          </button>\
        </div>\
      </div>\
    );\
  \}\
\
  return (\
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 md:p-8">\
      <div className="max-w-3xl mx-auto">\
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">\
          <div className="mb-8">\
            <div className="flex justify-between items-center mb-2">\
              <h2 className="text-lg font-semibold text-gray-700">\
                Question \{currentQuestion + 1\} of \{questions.length\}\
              </h2>\
              <span className="text-sm text-gray-600">\
                \{answeredCount\}/\{questions.length\} answered\
              </span>\
            </div>\
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">\
              <div \
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"\
                style=\{\{ width: `$\{progress\}%` \}\}\
              />\
            </div>\
          </div>\
\
          <div className="mb-8">\
            <p className="text-2xl font-medium text-gray-800 leading-relaxed">\
              \{questions[currentQuestion].text\}\
            </p>\
          </div>\
\
          <div className="space-y-3 mb-8">\
            \{responseOptions.map((option) => (\
              <button\
                key=\{option.value\}\
                onClick=\{() => handleResponse(option.value)\}\
                className=\{`w-full p-4 rounded-lg border-2 transition-all text-left font-medium $\{\
                  responses[currentQuestion] === option.value\
                    ? 'border-purple-500 bg-purple-50 text-purple-700'\
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25 text-gray-700'\
                \}`\}\
              >\
                \{option.label\}\
              </button>\
            ))\}\
          </div>\
\
          <div className="flex gap-4">\
            <button\
              onClick=\{prevQuestion\}\
              disabled=\{currentQuestion === 0\}\
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-gray-700 hover:bg-gray-300"\
            >\
              <ChevronLeft className="w-5 h-5" />\
              Previous\
            </button>\
\
            <button\
              onClick=\{nextQuestion\}\
              disabled=\{!responses[currentQuestion]\}\
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700"\
            >\
              \{currentQuestion === questions.length - 1 ? 'See Results' : 'Next'\}\
              <ChevronRight className="w-5 h-5" />\
            </button>\
          </div>\
        </div>\
      </div>\
    </div>\
  );\
\};\
\
export default ArchetypeQuiz;\
```\
\
---\
\
## **Your Final Folder Structure:**\
```\
archetype-quiz/\
\uc0\u9500 \u9472 \u9472  package.json\
\uc0\u9500 \u9472 \u9472  index.html\
\uc0\u9500 \u9472 \u9472  vite.config.js\
\uc0\u9500 \u9472 \u9472  tailwind.config.js\
\uc0\u9500 \u9472 \u9472  postcss.config.js\
\uc0\u9492 \u9472 \u9472  src/\
    \uc0\u9500 \u9472 \u9472  main.jsx\
    \uc0\u9500 \u9472 \u9472  App.jsx\
    \uc0\u9492 \u9472 \u9472  index.css}