// Daily content for Be the Best You. Each list is picked by date, so the same item shows all day.

const MOTIVATION = [
  "Small steps, taken daily, become the life you wanted.",
  "You don't need to feel ready. You need to begin.",
  "Progress is quiet. Keep going anyway.",
  "Today, choose the next right thing, not the perfect thing.",
  "Your future self is built from what you repeat.",
  "Be gentle with yourself and firm with your goals.",
  "Discipline is remembering what you want most.",
  "Confidence comes from keeping promises to yourself.",
  "You are allowed to grow slowly. You are not allowed to quit on you.",
  "Do it scared. Courage is a skill you practise.",
  "One focused hour beats a distracted day.",
  "Rest is part of the work, not a break from it.",
  "What you water grows. Tend to what matters today.",
  "A calm mind makes clear choices.",
  "You've done hard things before. You can do this one.",
  "Consistency beats intensity, every time.",
  "Start where you are. Use what you have. Do what you can.",
  "Let today be proof of who you're becoming.",
  "Your voice matters. Use it with care and courage.",
  "Choose progress over perfection, and kindness over criticism.",
  "The best investment you'll ever make is in yourself.",
  "Clarity comes from action, not from overthinking.",
  "Make it a habit before you make it impressive.",
  "Protect your peace. It is where your best ideas live.",
  "Every expert was once a beginner who kept practising.",
  "Show up, even on the slow days. Especially on the slow days.",
  "Your pace is valid. Your path is your own.",
  "Hard now, easier later. Easy now, harder later.",
  "Speak to yourself like someone you love.",
  "Done is a gift to your future self.",
  "Focus on what you can control, and release the rest.",
  "Gratitude turns what you have into enough.",
  "Be the energy you want to receive.",
  "Momentum loves a small first step.",
  "You can't pour from an empty cup. Fill yours first.",
  "Growth often feels like discomfort. That's how you know it's working.",
  "A good day starts with one good decision.",
  "Your habits are votes for the person you want to be.",
  "Slow down, breathe, and choose with intention.",
  "Doubt fades when you take action.",
  "You get stronger every time you show up for yourself.",
  "Let your actions speak before your worries do.",
  "Simplify. The important things are usually few.",
  "You are capable of more than you think, and worthy of rest too.",
  "Today is a fresh page. Write something kind on it.",
  "Patience and persistence build lasting wealth, health and skill.",
  "Bloom where you are planted.",
  "The goal isn't more. It's better.",
  "You don't have to see the whole staircase. Take the first step.",
  "Strong, calm, and steady wins the long game.",
  "Practise saying what you mean, kindly and clearly.",
  "Your morning shapes your day. Make it count.",
  "Comparison steals joy. Run your own race.",
  "Invest in habits that pay you back for years.",
  "Courage is not loud. Sometimes it's simply trying again.",
  "Be proud of how far you've come.",
  "Energy flows where attention goes.",
  "Keep the promise you made to yourself today.",
  "Grace for yesterday, focus for today, hope for tomorrow.",
  "You are becoming the best you, one morning at a time."
];

// New International Version (NIV)
const VERSES = [
  { ref: "Philippians 4:13", text: "I can do all this through him who gives me strength.", note: "Your strength today doesn't have to come from you alone." },
  { ref: "Jeremiah 29:11", text: "“For I know the plans I have for you,” declares the LORD, “plans to prosper you and not to harm you, plans to give you hope and a future.”", note: "Walk into today trusting there is a good plan unfolding." },
  { ref: "Joshua 1:9", text: "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.", note: "Courage is easier when you remember you're not alone." },
  { ref: "Proverbs 3:5–6", text: "Trust in the LORD with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.", note: "Hand over what you can't figure out, and take the next step." },
  { ref: "Isaiah 40:31", text: "but those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.", note: "Hope is a source of energy. Let it renew you today." },
  { ref: "Psalm 46:10", text: "He says, “Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.”", note: "Take one quiet minute before the day gets loud." },
  { ref: "Romans 8:28", text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", note: "Even today's setbacks can be woven into something good." },
  { ref: "Philippians 4:6–7", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.", note: "Trade one worry for one thank-you today." },
  { ref: "Isaiah 41:10", text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", note: "You are held, even when you feel unsteady." },
  { ref: "Matthew 11:28", text: "Come to me, all you who are weary and burdened, and I will give you rest.", note: "Rest is offered, not earned. Receive it." },
  { ref: "2 Timothy 1:7", text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.", note: "Speak and act today from power and love, not fear." },
  { ref: "Lamentations 3:22–23", text: "Because of the LORD’s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.", note: "This morning is a fresh start, fully covered in grace." },
  { ref: "Psalm 118:24", text: "The LORD has done it this very day; let us rejoice today and be glad.", note: "Look for one thing to be glad about before noon." },
  { ref: "Galatians 6:9", text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.", note: "Keep planting. The harvest has its own timing." },
  { ref: "Colossians 3:23", text: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters,", note: "Bring your whole heart to even small tasks." },
  { ref: "Proverbs 16:3", text: "Commit to the LORD whatever you do, and he will establish your plans.", note: "Offer your plans up, then work them faithfully." },
  { ref: "Psalm 139:14", text: "I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well.", note: "Treat your body and mind as something wonderfully made." },
  { ref: "Romans 12:2", text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God’s will is—his good, pleasing and perfect will.", note: "What you think on today shapes who you become." },
  { ref: "Hebrews 11:1", text: "Now faith is confidence in what we hope for and assurance about what we do not see.", note: "Step forward on what you hope for, even before you see it." },
  { ref: "James 1:5", text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.", note: "Ask for wisdom on the decision in front of you." },
  { ref: "1 Corinthians 16:14", text: "Do everything in love.", note: "Let love be the tone of every conversation today." },
  { ref: "Psalm 37:4", text: "Take delight in the LORD, and he will give you the desires of your heart.", note: "Delight first. Your desires get shaped along the way." },
  { ref: "Proverbs 31:25", text: "She is clothed with strength and dignity; she can laugh at the days to come.", note: "Wear strength and dignity today, and meet the future with joy." },
  { ref: "Psalm 46:1", text: "God is our refuge and strength, an ever-present help in trouble.", note: "Whatever today holds, help is already present." },
  { ref: "Micah 6:8", text: "He has shown you, O mortal, what is good. And what does the LORD require of you? To act justly and to love mercy and to walk humbly with your God.", note: "Justice, mercy and humility: a simple compass for today." },
  { ref: "Ephesians 4:32", text: "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.", note: "Let one small act of kindness lead your day." },
  { ref: "Proverbs 4:23", text: "Above all else, guard your heart, for everything you do flows from it.", note: "Protect what you let into your heart and mind today." },
  { ref: "Psalm 19:14", text: "May these words of my mouth and this meditation of my heart be pleasing in your sight, LORD, my Rock and my Redeemer.", note: "Let your speaking practice today be an offering too." },
  { ref: "Colossians 4:6", text: "Let your conversation be always full of grace, seasoned with salt, so that you may know how to answer everyone.", note: "Speak with grace and a little salt: kind, clear, memorable." },
  { ref: "Proverbs 15:1", text: "A gentle answer turns away wrath, but a harsh word stirs up anger.", note: "Your tone can calm a room. Choose it on purpose." },
  { ref: "Ecclesiastes 3:1", text: "There is a time for everything, and a season for every activity under the heavens.", note: "Honour the season you're in, in your body and your life." },
  { ref: "Matthew 6:34", text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.", note: "Just today. That's all you need to carry." },
  { ref: "John 14:27", text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.", note: "Peace is a gift you can carry into every meeting today." },
  { ref: "Psalm 121:1–2", text: "I lift up my eyes to the mountains— where does my help come from? My help comes from the LORD, the Maker of heaven and earth.", note: "Look up before you look at your to-do list." },
  { ref: "Zephaniah 3:17", text: "The LORD your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.", note: "You are delighted in, today, as you are." },
  { ref: "1 Peter 5:7", text: "Cast all your anxiety on him because he cares for you.", note: "Name one worry and let it go." },
  { ref: "Romans 15:13", text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.", note: "Let hope overflow into how you treat others." },
  { ref: "Psalm 27:1", text: "The LORD is my light and my salvation— whom shall I fear? The LORD is the stronghold of my life— of whom shall I be afraid?", note: "Fear shrinks when you remember who stands with you." },
  { ref: "Proverbs 27:17", text: "As iron sharpens iron, so one person sharpens another.", note: "Who sharpens you? Reach out to them this week." },
  { ref: "Exodus 4:12", text: "Now go; I will help you speak and will teach you what to say.", note: "When you speak today, you don't speak alone." },
  { ref: "1 Corinthians 6:19–20", text: "Do you not know that your bodies are temples of the Holy Spirit, who is in you, whom you have received from God? You are not your own; you were bought at a price. Therefore honor God with your bodies.", note: "Caring for your body is a form of worship." },
  { ref: "3 John 1:2", text: "Dear friend, I pray that you may enjoy good health and that all may go well with you, even as your soul is getting along well.", note: "Body and soul both matter. Tend to both today." },
  { ref: "Isaiah 43:19", text: "See, I am doing a new thing! Now it springs up; do you not perceive it? I am making a way in the wilderness and streams in the wasteland.", note: "Watch for the new thing springing up in your life." },
  { ref: "Psalm 90:12", text: "Teach us to number our days, that we may gain a heart of wisdom.", note: "Spend today like it counts, because it does." },
  { ref: "Proverbs 21:5", text: "The plans of the diligent lead to profit as surely as haste leads to poverty.", note: "Patient, steady plans beat quick, rushed ones, in money and in life." },
  { ref: "Luke 16:10", text: "Whoever can be trusted with very little can also be trusted with much, and whoever is dishonest with very little will also be dishonest with much.", note: "Faithfulness in small things builds bigger things." },
  { ref: "Philippians 1:6", text: "being confident of this, that he who began a good work in you will carry it on to completion until the day of Christ Jesus.", note: "You're a work in progress, and the work will be finished." },
  { ref: "Psalm 16:11", text: "You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.", note: "Ask to be shown today's path, and expect joy on it." }
];
const VERSE_NOTICE = "Scripture quotations taken from The Holy Bible, New International Version® NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide.";

// Speaking frameworks for presentations and storytelling
const FRAMEWORKS = [
  { name: "PREP", use: "Make a clear point fast", steps: ["Point: say your main idea in one sentence", "Reason: give the why", "Example: one concrete story or fact", "Point: repeat the idea in fresh words"] },
  { name: "Story Spine", use: "Tell a story with a clear arc", steps: ["Once upon a time…", "Every day…", "Until one day…", "Because of that…", "Until finally…", "And ever since…"] },
  { name: "Problem, Solution, Benefit", use: "Pitch an idea", steps: ["Problem: what's wrong or missing", "Solution: what you propose", "Benefit: what life looks like after"] },
  { name: "What, So what, Now what", use: "Share an update or insight", steps: ["What: the fact or event", "So what: why it matters", "Now what: the action or next step"] },
  { name: "Past, Present, Future", use: "Show change over time", steps: ["Past: where it started", "Present: where it is now", "Future: where it's going"] },
  { name: "Hook, Story, Lesson", use: "Open a talk memorably", steps: ["Hook: a question, image or surprising line", "Story: a short moment with a person in it", "Lesson: the one thing to remember"] },
  { name: "STAR", use: "Describe an achievement", steps: ["Situation: the context", "Task: what you had to do", "Action: what you did", "Result: what happened, with a number if you can"] },
  { name: "Rule of Three", use: "Make ideas stick", steps: ["Open with your topic", "Give exactly three points", "Close by naming all three again"] },
  { name: "Situation, Struggle, Shift", use: "Tell a personal growth story", steps: ["Situation: set the scene", "Struggle: what was hard", "Shift: what changed in you"] }
];

const SPEAKING_TIPS = [
  "Pause instead of saying “um”. Silence sounds confident.",
  "Start with your point, not with an apology or warm-up.",
  "Smile in the first five seconds. It relaxes your voice.",
  "Slow down. Aim for the pace of a calm conversation.",
  "Use one vivid detail. Details make stories real.",
  "End on purpose: say your final line, then stop.",
  "Breathe low into your belly before you start.",
  "Vary your pitch on the most important word in each sentence.",
  "Picture one friendly person and talk to them.",
  "Use “you” more than “I” to bring the listener in.",
  "Short sentences land better when spoken.",
  "Let your hands move naturally. Stillness can look tense."
];

const TOPICS = [
  "A habit that changed your life",
  "The best advice you ever received",
  "Why mornings matter",
  "A place that feels like home",
  "Something you changed your mind about",
  "A small win from this week",
  "How to explain investing to a teenager",
  "The most underrated skill",
  "A time you were brave",
  "What makes a great leader",
  "Your perfect Sunday",
  "A book or show that taught you something",
  "Why rest is productive",
  "A lesson from a mistake",
  "The ocean",
  "Your favourite season and why",
  "What confidence really is",
  "A meal that tells a story about you",
  "How you would spend $1,000 to improve your life",
  "A person who shaped you",
  "Why you're excited for January",
  "The power of saying no",
  "An object on your desk",
  "What success looks like in five years",
  "A tradition worth keeping",
  "How to make a stranger feel welcome",
  "A time things didn't go to plan",
  "Why saving early matters",
  "The best compliment you've received",
  "Something everyone should try once",
  "What your faith means to you day to day",
  "How to handle a bad day",
  "A skill you want to learn this year",
  "Your favourite walk",
  "Why stories persuade better than facts",
  "A goal you're working toward",
  "Pitch your favourite café",
  "What you'd tell your younger self",
  "A moment you felt proud",
  "How weather changes your mood",
  "The best investment that isn't money",
  "Why people should visit Nova Scotia",
  "A rule you live by",
  "What makes a good friend",
  "How technology helps or hurts focus",
  "A surprising thing about your job",
  "Your ideal morning routine",
  "A time someone was kind to you",
  "Why you started working out",
  "What calm feels like to you",
  "Convince me to drink more water",
  "A decision that was hard but right",
  "The most beautiful thing you saw this month",
  "Why curiosity matters",
  "How to give helpful feedback",
  "A goal that scared you",
  "Something you're grateful for today",
  "A problem you'd love to solve",
  "Your favourite way to recharge",
  "What “being the best you” means"
];

// Traditional Chinese medicine tips. General wellness only, not medical advice.
const TCM_PHASE = {
  menstrual: {
    label: "Menstrual phase",
    focus: "Rest, warmth and gentle movement",
    tips: [
      "Keep your lower belly and lower back warm. A hot water bottle or a warm compress helps Blood flow smoothly.",
      "Choose warm, cooked foods today, like soups and congee. Skip iced drinks and raw salads for a few days.",
      "Try a cup of ginger tea with a few red dates. It's a classic warming drink for this phase.",
      "Keep movement gentle: walking, stretching or restorative yoga instead of intense workouts.",
      "Go to bed a little earlier. TCM sees rest during your period as rebuilding Blood for the month ahead.",
      "Keep your feet warm with socks or slippers. In TCM, cold often enters through the feet."
    ]
  },
  follicular: {
    label: "Follicular phase",
    focus: "Rebuild Blood and Yin, and gently build energy",
    tips: [
      "Nourish Blood with dark leafy greens, eggs, beets and black beans.",
      "Add a spoon of goji berries to oatmeal or tea. They're traditionally used to nourish Blood and Yin.",
      "Energy is rising, so this is a good week to try a new workout or start a project.",
      "Black sesame seeds are a traditional Blood and Kidney tonic. Sprinkle them on rice or toast.",
      "Drink warm water through the day to support digestion and absorption.",
      "Plan your bigger goals now, while your energy is building."
    ]
  },
  ovulation: {
    label: "Ovulation phase",
    focus: "Keep Qi moving and enjoy your peak energy",
    tips: [
      "Your energy and confidence are often highest now. It's a great time for presentations and big conversations.",
      "Keep Qi moving with a brisk walk or a strong workout.",
      "Eat light, fresh meals with plenty of vegetables, and still keep most foods lightly cooked.",
      "Stay well hydrated, and add a little lemon to warm water to start the day.",
      "Notice any one-sided twinges or tension. Gentle hip and side-body stretches help Qi flow.",
      "Connect with people. TCM links this phase with outward, Yang energy."
    ]
  },
  luteal: {
    label: "Luteal phase",
    focus: "Smooth Liver Qi and support digestion",
    tips: [
      "Rose bud tea is a traditional way to smooth Liver Qi and ease mood swings before your period.",
      "Cut back on sugar, alcohol and extra coffee this week. They can make bloating and irritability worse.",
      "Choose warm, grounding foods like sweet potato, squash, oats and brown rice to support your Spleen.",
      "Stretch your sides and hips, and take slow breaths into your ribs, where TCM says Liver Qi gets stuck.",
      "If you feel tense, take a 10-minute walk outside. Movement is the simplest way to move stuck Qi.",
      "Get to bed by 11 PM. In TCM, the Liver restores itself during the late-night hours.",
      "Avoid cold and iced foods as your period gets closer, to help prevent cramps."
    ]
  },
  unknown: {
    label: "General",
    focus: "Balance",
    tips: [
      "Log your last period start date to get tips matched to your cycle.",
      "Start your day with a cup of warm water. TCM sees warmth as kind to digestion.",
      "Eat your biggest meal earlier in the day, when TCM says digestion is strongest."
    ]
  }
};

const TCM_SEASON = {
  winter: { label: "Winter", element: "Water · Kidney", tips: [
    "Winter is for storing energy. Sleep a little longer, and don't push to exhaustion.",
    "Warm soups and stews with black beans, walnuts and root vegetables nourish the Kidneys.",
    "Keep your lower back and neck covered when you go out in the cold wind.",
    "Slow, quiet activities like reading, prayer and gentle stretching suit the season."
  ]},
  spring: { label: "Spring", element: "Wood · Liver", tips: [
    "Spring favours fresh greens and sprouts to help the Liver feel light.",
    "Stretch every morning. Wood energy loves to grow and extend.",
    "A little sour flavour, like lemon or apple cider vinegar in water, supports the Liver.",
    "Get outside early. Spring light helps your energy rise with the season."
  ]},
  summer: { label: "Summer", element: "Fire · Heart", tips: [
    "Enjoy cooling foods like cucumber, watermelon and mint, in moderation.",
    "Take a short midday rest when you can, to protect your Heart energy.",
    "Summer is the season of joy and connection. Share a meal with someone.",
    "Stay hydrated, but go easy on ice-cold drinks, which can weaken digestion."
  ]},
  autumn: { label: "Autumn", element: "Metal · Lung", tips: [
    "Pears, honey and white foods like daikon help moisten autumn dryness.",
    "Do deep breathing outside. Autumn is linked with the Lungs.",
    "Autumn is for letting go. Clear out one thing you no longer need.",
    "Add a scarf on windy days to protect your neck and Lungs."
  ]}
};
