// Question bank for World Literature I final exam.
// Blank syntax: {{answer|alt|alt ~ kind ~ distractor|distractor ~ extra}}
//   kind: d = date/year/century, y = other number, n = proper name, t = single term, p = phrase
//   extra: g:id (unordered group, shared options) | s:id (ordered, shared options) | ph:X (placeholder hint)
const BANK = [];
let _sec = null;
function sec(id, title) { _sec = { id, title }; }
function Q(prompt, ...lines) { BANK.push({ sec: _sec, prompt, lines }); }

sec('approaches', 'Christian Approaches to Literature');
Q(`Name the three common but faulty "Christian" approaches to the study of literature in the order presented in class. (One word for each question.)`,
  `{{Isolation~t~Separation|Assimilation|Rejection|Withdrawal}}.`,
  `{{Integration~t~Imitation|Accommodation|Synthesis|Adaptation}}.`,
  `{{Compartmentalization~t~Secularization|Fragmentation|Contextualization|Condemnation}}.`);
Q(`What are the strengths and weaknesses of the approach 1?`,
  `Strength: concern for {{sanctification~t~salvation|evangelism|tradition|knowledge}}.`,
  `Weaknesses:`,
  `Impossible to {{do~t~avoid|define|discern|forget}} and to achieve {{sanctification~t~perfection|salvation|unity|learning}}.`,
  `Monastic {{disinterest~t~zeal|involvement|fervor|enthusiasm}} in transforming culture.`);
Q(`What are the strengths and weaknesses of the approach 2?`,
  `Strength: concern for transforming {{culture~t~the church|the self|scripture|the academy}}.`,
  `Weakness: {{Compromise~t~Isolation|Legalism|Pride|Silence}}.`);
Q(`What are the strengths and weaknesses of the approach 3?`,
  `Strengths:`,
  `Neither of the above two positions`,
  `Maintaining clear {{conscience~t~boundaries|doctrine|standards|priorities}},`,
  `Weakness: Not knowing how to live a Christian life.`);
Q(`What is the nature of sin?`,
  `Sin is in us, not in an {{object~t~idea|institution|action|environment}}.`);
Q(`List the three biblical approaches to the study of literature,`,
  `Critical {{Discernment~t~Analysis|Suspicion|Evaluation|Judgment}}.`,
  `Cultural {{Testimony~t~Transformation|Critique|Engagement|Relevance}}.`,
  `Personal {{Enjoyment~t~Devotion|Application|Reflection|Obedience}}.`);
Q(`Give one Scriptural support for each of the three biblical approaches to the study of literature. (Please spell out the Bible books and follow the biblical passage citation convention, e.g., "Genesis 1:1.)`,
  `Critical discernment: {{1 Thessalonians 5:21|1 Thess 5:21|1 Thess. 5:21|First Thessalonians 5:21~n~John 3:16|Genesis 1:27|Psalm 23:1|Matthew 28:19}}.`,
  `Cultural testimony: {{Philippians 4:8~n~Galatians 5:22|Romans 8:28|Proverbs 3:5|Joshua 1:9}}.`,
  `Personal enjoyment: {{1 Timothy 6:17|1 Tim 6:17|1 Tim. 6:17|First Timothy 6:17~n~Job 38:4|Hebrews 11:1|Luke 15:11|Isaiah 40:8}}.`);

sec('homer', "Homer and The Iliad");
Q(`What is the approximate date of the writing of Homer's The Iliad? (Insert a number.)`,
  `{{8~d}}th century B.C.`);
Q(`What one thing is certain about Homer?`,
  `That {{nothing~t~his blindness|his birthplace|his name|his authorship}} is certain.`);
Q(`Who is Heinrich Schliemann?`,
  `A {{German~n~Greek|British|Turkish|Italian}} archaeologist who excavated {{Troy~n~Knossos|Pompeii|Carthage|Delphi}}.`);
Q(`What is the name of the literary period in Greek literature during which The Iliad was written?`,
  `{{Pre-classical|Preclassical|Pre classical~n~Classical|Hellenistic|Roman|Medieval}}  period.`);
Q(`Name the four genres of the Classical Greek literature.`,
  `Poetry (Epic and Lyric).`,
  `Drama (Tragedy and Comedy).`,
  `{{History~t~Oratory|Satire|Mythology|Geography~g:genres}}.`,
  `{{Philosophy~t~Oratory|Satire|Mythology|Geography~g:genres}}.`);
Q(`What are the differences between the epic and the lyric?`,
  `In terms of their length, the epic is {{long~t~short|simple|brief|plain}}, and the lyric is {{short~t~long|epic|heroic|elaborate}}.`,
  `In terms of their subject matter, the epic deals with an epic hero, and the lyric deals with mundane life.`,
  `In terms of the act of knowing, the epic deals with {{differentiation~t~identification|imagination|memorization|speculation}}, and the lyric deals with {{identification~t~differentiation|intuition|reflection|abstraction}}.`);
Q(`What is the theme of The Iliad?`,
  `{{Honor|Honour~t~Fate|Justice|Piety|Revenge}}.`);
Q(`What are the two Greek words that describe the above theme? [Please omit the diacritical (or "accent") marks on the last vowels of each word.]`,
  `One that relates to the giving of good name: {{Arete~n~Logos|Hubris|Philia|Eros}}.`,
  `One that relates to the giving of material gifts: {{Time~n~Nomos|Telos|Pathos|Ethos}}.`);
Q(`Which one of the two was more important to the ancients?`,
  `{{Arete~n~Time|Logos|Eros|Ethos}}.`);
Q(`What are the two courses of life that Achilles had the chance to choose?`,
  `Long {{peaceful~t~wealthy|lonely|obscure|dangerous}} life or short, {{eventful~t~quiet|safe|boring|comfortable}} life (with honor).`);
Q(`Name and define the three major public speeches in ancient Greece.`,
  `The {{Forensic~t~Deliberative|Epideictic|Poetic|Rhetorical}} discourse: the speech delivered at the court of {{law~t~Athens|Zeus|the king|war}}.`,
  `The {{Deliberative~t~Forensic|Epideictic|Poetic|Lyrical}} discourse: the speech delivered at the {{political~t~religious|military|tribal|royal}} assembly.`,
  `The {{Epideictic~t~Forensic|Deliberative|Poetic|Heroic}} discourse: the speech delivered at the {{funeral~t~wedding|banquet|temple|festival}}.`);
Q(`Which one of the three is the most important to the ancients?`,
  `{{3|three|Epideictic~y~1|2|4}} (Give the number from the above three.)`);
Q(`Why is this?`,
  `Because this speech {{validates~t~ends|judges|records|dramatizes}} [Insert a verb] one's life.`);

sec('aeschylus', 'Aeschylus and The Eumenides');
Q(`What are the dates of Aeschylus's birth and death?`,
  `{{524~d}}?-{{456~d}}B.C.`);
Q(`Aeschylus was called the father of what?`,
  `{{Tragedy~t~Comedy|Epic|History|Democracy|Lyric}}`);
Q(`What innovation did Aeschylus introduce to the performance of drama?`,
  `He brought in the {{second~t~first|third|fourth|fifth}} actor.`);
Q(`What did Cleisthenes do in 510 B.C.?`,
  `He reintroduced {{democracy~t~tyranny|oligarchy|monarchy|the theater}} to Athens.`);
Q(`Name one of the two battles that Aeschylus fought against the Persians.`,
  `The Battle of {{Marathon|Salamis~n~Salamis|Thermopylae|Actium|Cannae}}.`);
Q(`In what festival of what century did the Greek tragedy originate?`,
  `The {{Dionysian|Dionysia|City Dionysia|Dionysus~n~Panathenaic|Olympic|Eleusinian|Pythian}} festival of {{6~d}}th century B.C.`);
Q(`Name the two gods that represent the tension in life (which tragedy attempted to resolve).`,
  `{{Apollo~n~Zeus|Athena|Hermes|Ares~g:gods}} and {{Dionysus|Dionysos|Bacchus~n~Zeus|Athena|Hermes|Ares~g:gods}}.`);
Q(`Which of the two above represented individuality, rationality, culture, and masculinity?`,
  `{{Apollo~n~Dionysus|Zeus|Athena|Hades}}`);
Q(`Which of the two represented group/mob mentality, madness, nature, and femininity?`,
  `{{Dionysus|Dionysos|Bacchus~n~Apollo|Hades|Pan|Ares}}`);
Q(`What is the theme of The Eumenides?`,
  `{{Justice~t~Revenge|Honor|Fate|Mercy}}.`);
Q(`What is the simple definition of the above given in class?`,
  `{{Righting~t~Avenging|Forgiving|Punishing|Ignoring}} the wrong.`);
Q(`Aeschylus's The Oresteia Trilogy (of which The Eumenides is part three) is called a parable of what?`,
  `A parable of {{Democracy~t~Monarchy|Tyranny|Revenge|Empire}}.`);
Q(`What is the name of the law of justice that the Furies represent?`,
  `The law of equal {{retaliation|retribution~t~inheritance|representation|taxation|opportunity}} (lex talionis).`);
Q(`What does "Eumenides" mean?`,
  `The {{Kind~t~Dead|Love|Grim|Wise}}ly ones.`);
Q(`Democracy replaces aristocratic/individual justice with what kind of justice?`,
  `{{Communal~t~Divine|Royal|Military|Priestly}} justice.`);

sec('tragedians', 'Euripides, Sophocles and Medea');
Q(`What are the dates of Euripides's birth and death?`,
  `Birth: {{480~d}} B.C.`,
  `Death: {{406~d}} B.C.`);
Q(`What innovation did Sophocles introduce to drama?`,
  `He introduced the {{third~t~second|fourth|fifth|sixth}} actor to the play.`);
Q(`What innovation did Euripides introduce to drama?`,
  `He introduced the {{introduction|prologue~t~chorus|epilogue|mask|stage}} to the play.`);
Q(`Identify the contrastive theme of the three great tragedians.`,
  `Who presents the theme of culture triumphing over nature?`,
  `{{Aeschylus~n~Sophocles|Euripides|Aristophanes}}`,
  `Who presents the theme of nature and culture at a stalemate?`,
  `{{Sophocles~n~Aeschylus|Euripides|Aristophanes}}`,
  `Who presents the theme of nature triumphing over culture?`,
  `{{Euripides~n~Aeschylus|Sophocles|Aristophanes}}`);
Q(`Euripides was convicted and exiled for what crime?`,
  `{{Impiety~t~Treason|Murder|Cowardice|Bribery}}.`);
Q(`Why was being exiled the worst punishment one could receive in ancient Greece?`,
  `Because it causes one to lose one's {{honor|honour~t~wealth|health|wisdom|gods}}.`);
Q(`Name the war that began in 431 B.C., the same year when Medea was performed.`,
  `The {{Peloponnesian~n~Trojan|Persian|Punic|Civil}} War.`);
Q(`In this war, against which city-state did Athens fight (and eventually lost)?`,
  `{{Sparta~n~Troy|Carthage|Rome|Persepolis}}.`);
Q(`Name the theme of Medea.`,
  `{{Passion~t~Honor|Justice|Destiny|Piety}}.`);
Q(`What is its definition given in class?`,
  `Emotion in {{excess~t~moderation|reason|silence|conflict}}.`);
Q(`Name and briefly describe the three characteristics of Medea that separated her from the ordinary citizens of the ancient Greek city-state (polis).`,
  `She was a {{woman~t~queen|mother|slave|child}}: no right to {{vote~t~speak|fight|travel|worship}}.`,
  `She was a {{foreigner~t~slave|widow|queen|citizen}}: she was non-{{Greek~n~Roman|Persian|Spartan|Egyptian}}.`,
  `She was a {{witch~t~goddess|priestess|mother|queen}}: she was a worshipper of {{alien~t~Olympian|state|ancestral|Roman}} religion.`);
Q(`1 Timothy 2:15 says that women/wives are delivered from what when they raise godly children?`,
  `They are delivered from {{dishonor|dishonour~t~death|poverty|judgment|exile}} (of originally being deceived).`);

sec('plato', 'Plato and Socrates');
Q(`What are the dates of Plato's birth and death?`,
  `{{429~d}}-{{347~d}}B.C.`);
Q(`What is the name of the school that Plato founded after he returned to Athens? (1)`,
  `The {{Academy~n~Lyceum|Stoa|Garden|Museum}}.`);
Q(`What is the name that Plato uses to describe the world that is more real than the (phenomenal) reality?`,
  `{{Ideal|Forms|The Forms|Ideas|Idea|World of Forms~t~Material|Natural|Phenomenal|Sensory}}`);
Q(`What is the Socratic Dialectic?`,
  `A {{question/answer|question and answer|question-answer|questioning~p~lecture|memorization|storytelling|reading}} mode of teaching.`);
Q(`What is another name for this method?`,
  `The {{Maieutics|Maieutic|Maieutic method~t~Syllogism|Rhetoric|Hermeneutics|Heuristics}} (midwifery).`);
Q(`What kind of knowledge does it assume?`,
  `The {{soul~t~body|sense|book|God}}-knowledge.`);
Q(`What allegory describes Plato's philosophy the best?`,
  `The allegory of the {{Cave~n~Garden|Mountain|River|Labyrinth}}.`);
Q(`What are Plato's tripartite divisions of the soul? List them from the least important to the most important.`,
  `{{Emotion~t~Memory|Conscience|Instinct~s:soul}}`,
  `{{Will~t~Memory|Conscience|Instinct~s:soul}}`,
  `{{Intellect~t~Memory|Conscience|Instinct~s:soul}}`);
Q(`What are the corresponding functions within the government?`,
  `{{Producers~t~Senators|Priests~s:gov}} (farmers, craftsmen, merchants, etc.).`,
  `{{Auxiliaries~t~Senators|Priests~s:gov}} (warriors).`,
  `{{Guardians~t~Senators|Priests~s:gov}} (philosopher-king).`);
Q(`The ancient conflict between which two disciplines of thought that the Apology of Socrates reflects?`,
  `The conflict between philosophy and {{rhetoric~t~mathematics|history|astronomy|theology}}.`);
Q(`The discipline of philosophy affirms the substance/essence in reality. In contrast, what does the second discipline affirm?`,
  `The {{appearance~t~essence|truth|reality|substance}}.`);
Q(`Philosophy also pursues universal knowledge. What kind of knowledge does the second discipline pursue?`,
  `{{Local~t~Universal|Absolute|Eternal|Scientific}} knowledge`);
Q(`What are the two charges against Socrates?`,
  `Teaching {{corruptive|corrupting|corrupt~t~pagan|political|Persian|mathematical}} doctrine.`,
  `{{Impiety~t~Treason|Cowardice|Bribery|Murder}}`);
Q(`What are the three groups of people that Socrates went to see if he could find someone wiser than he? List them in order.`,
  `{{Politicians~t~Soldiers|Priests|Merchants~s:groups}}`,
  `{{Poets~t~Soldiers|Priests|Merchants~s:groups}}`,
  `{{Craftsmen~t~Soldiers|Priests|Merchants~s:groups}}`);
Q(`Unlike the local gods of Athens, what kind of god is Socrates's Daimonia?`,
  `It is a {{universal~t~local|tribal|national|household}} deity.`);

sec('virgil', "Virgil and The Aeneid");
Q(`What are the dates of Virgil's birth and death?`,
  `Birth: {{70~d}} B.C.`,
  `Death: {{19~d}} B.C.`);
Q(`Name the two works that Virgil composed other than The Aeneid.`,
  `The {{Bucolics|Eclogues~n~Metamorphoses|Odyssey|Fasti|Satyricon~g:virgil}}. The {{Georgics~n~Metamorphoses|Odyssey|Fasti|Satyricon~g:virgil}}.`);
Q(`Who commissioned Virgil to compose The Aeneid?`,
  `{{Caesar~n~Mark|Marcus|Pompey|Gaius}} {{Augustus~n~Antony|Tiberius|Cicero|Brutus}}`);
Q(`What are the reasons for this commission?`,
  `To stimulate {{patriotism~t~religion|commerce|literacy|trade}}.`,
  `To {{solidify~t~overthrow|weaken|challenge|abolish}} the Roman rule;`,
  `To justify the war against {{Carthage~n~Gaul|Persia|Macedon|Parthia}}.`);
Q(`Name the two works after which The Aeneid was patterned in the order.`,
  `The Aeneid Part I: The {{Odyssey~n~Theogony|Argonautica|Oresteia|Metamorphoses~s:homer}}.`,
  `The Aeneid Part II: The {{Iliad~n~Theogony|Argonautica|Oresteia|Metamorphoses~s:homer}}.`);
Q(`Compared to the individualistic hero in the Homeric epics, what kind of hero is Aeneas?`,
  `The {{prototype~t~tragic|solitary|comic|rebel}} hero.`);
Q(`Name three Roman values that this hero emulates.`,
  `{{Founding of a city|Off-spring|Offspring|Founding a city~p~Personal glory|Love of wealth|Pursuit of fame|Individual freedom}}.`,
  `Devotion to {{duty~t~glory|pleasure|wealth|beauty}}.`,
  `Self-{{sacrifice~t~interest|promotion|indulgence|expression}}.`);
Q(`What is the theme of The Aeneid?`,
  `{{Destiny|Fate~t~Honor|Passion|Revenge|Glory}}.`);
Q(`When we look at the above theme from the human perspective, what does it become?`,
  `{{Mission~t~Exile|Rebellion|Adventure|Rivalry}}.`);
Q(`What Christian theological concept does the above resemble?`,
  `God's {{sovereignty~t~mercy|wrath|law|grace}} and human {{free~t~sinful|weak|moral|fallen}} {{will~t~nature|reason|desire|love}}.`);
Q(`What are the two purposes that the gods gave Aeneas to accomplish?`,
  `To found a city: {{Rome~n~Athens|Carthage|Troy|Sparta}}.`,
  `To found a race: {{Latin|Roman~n~Greek|Punic|Etruscan|Egyptian}}.`);
Q(`What detracted Aeneas from accomplishing the above, as seen in the episode of Dido and Aeneas?`,
  `{{Love|Passion|Love/Passion~t~Pride|Fear|Greed|Anger}}.`);
Q(`What important aspect of the Roman government does the above threaten to break?`,
  `The Roman {{Law~t~Senate|Army|Religion|Treasury}}.`);
Q(`What is the name of the wars that took place between the Romans and Carthage because of Dido's curse?`,
  `The {{Punic~n~Trojan|Peloponnesian|Persian|Gallic}} Wars.`);
Q(`As opposed to the value system of the Greeks that seek the individual good, what does the Roman value system seek?`,
  `The {{collective~t~individual|private|personal|heroic}} good.`);
Q(`What Christian concept does this value resemble the most? (Hint: Romans 12:4ff.)`,
  `The {{Body~t~Shadow|Garden|Temple|Throne}} of Christ.`);

sec('ovid', 'Ovid and The Metamorphoses');
Q(`What are the dates of Ovid's birth and death?`,
  `Birth: {{43~d}}B.C.`,
  `Death: {{17~d}}A.D.`);
Q(`What one word describes the time in which Ovid lived?`,
  `The time of {{peace~t~war|chaos|plague|famine}}.`);
Q(`Ovid was known as the poet of what?`,
  `The poet of {{love~t~war|nature|empire|piety}}.`);
Q(`Who is the major English writer that was heavily influenced by Ovid?`,
  `{{Shakespeare~n~Dickens|Orwell|Austen|Wordsworth}}.`);
Q(`What is the difference between the biblical metamorphosis (in Romans 12:2) and the Ovidian one?`,
  `Bible: the {{outside~t~inside|name|past|origin}} stays the same, but the {{inside~t~outside|name|past|origin}} changes.`,
  `Ovid: the {{inside~t~outside|name|past|origin}} stays the same, but the {{outside~t~inside|name|past|origin}} changes.`);
Q(`Name six styles that Ovid uses in composing The Metamorphoses. (Please complete the below words.)`,
  `{{Epic~t~Eulogistic|Encomiastic|Ecclesiastic~ph:E}}`,
  `{{Lyric~t~Legal|Liturgical|Legendary~ph:L}}`,
  `{{Dramatic~t~Dreamlike|Draconian|Druidic~ph:Dr}}`,
  `{{Tragedy|Tradgedy~t~Theological|Topical|Tedious~ph:T}}`,
  `{{Bucolic~t~Biographical|Baroque|Burlesque~ph:B}}`,
  `{{Didactic~t~Diplomatic|Diaristic|Dialectic~ph:Di}}`);
Q(`What is the main difference between the Ovidian and the Genesis account of creation?`,
  `Ovid: the {{eternal~t~temporary|spiritual|unstable|created}} existence of matter.`,
  `Bible: the creation ex {{nihilo|nihil~t~materia|chaos|caelo|Deo}}.`);
Q(`What doctrine of the soul did Pythagoras preach?`,
  `{{Immutability and transmigration|Transmigration|Immutability~p~Resurrection|Annihilation|Predestination|Atonement}} of the soul.`);
Q(`Name the four characteristics of the Ovidian "nature."`,
  `{{Cyclical~t~Static|Peaceful|Rational~g:nat1}}`,
  `{{Violent~t~Static|Peaceful|Rational~g:nat1}}`,
  `Non-{{tragic~t~divine|material|eternal~g:nat2}}`,
  `Non-{{moral~t~divine|material|eternal~g:nat2}}`);
Q(`In the Apollo and Daphne episode, love/passion (as symbolized in Cupid) overcomes what one aspect of the human attributes (that is symbolized in Apollo)?`,
  `{{Rationality|Reason~t~Strength|Beauty|Honor|Courage}}.`);
Q(`How does the episode of Iphis and Ianthe depict gender identity?`,
  `Gender identity is hyper-{{natural~t~sexual|masculine|physical|rational}} (i.e., it resides not in the body but in the substance).`);
Q(`What kind of contemporary mythology is reflected in the episode of Pygmalion?`,
  `{{Cyborg~t~Zombie|Vampire|Superhero|Werewolf}}.`);

sec('augustine', 'Augustine');
Q(`What are the dates of Augustine's birth and death?`,
  `Birth: {{345|354~d~354|335|365|375}} A.D.`,
  `Death: {{430~d}} A.D.`);
Q(`What was the condition of the Roman Empire during Augustine's time?`,
  `{{Waning~t~Thriving|Expanding|Stable|Flourishing}}.`);
Q(`What did Augustine study and teach?`,
  `{{Rhetoric~t~Medicine|Mathematics|Astronomy|Architecture}}.`);
Q(`What kind of doctrine did Manichaeism teach?`,
  `A {{dualistic~t~monistic|pantheistic|polytheistic|atheistic}} worldview.`,
  `{{Extreme asceticism|Asceticism~p~Absolute hedonism|Ritual sacrifice|Moral relativism|Blind obedience}}.`);
Q(`What is the name of the heresy, against which Augustine fought, that taught that humans are born sinless?`,
  `{{Pelagianism~n~Arianism|Gnosticism|Docetism|Montanism}}.`);
Q(`In contrast, Augustine taught that humans are born what?`,
  `Humans are born both {{sinful~t~innocent|sinless|neutral|blameless~g:born}} and {{guilty~t~innocent|sinless|neutral|blameless~g:born}}.`);
Q(`What is the name of the other heresy (which proclaimed that the sacraments administered by a clergy living in sin were ineffective) against which Augustine fought?`,
  `{{Donatism~n~Arianism|Gnosticism|Docetism|Pelagianism}}.`);
Q(`What is the name of Augustine's eschatological view (i.e., a form of millennialism) expressed in The City of God?`,
  `{{Amillennialism~n~Premillennialism|Postmillennialism|Dispensationalism|Preterism}}.`);
Q(`In terms of a literary work, Augustine's Confessions is regarded as the first what?`,
  `It is the first {{autobiography|memoir~t~novel|epic|sermon|biography}}.`);
Q(`What is the nature of the original sin as revealed in Augustine's "pear tree" incident?`,
  `Sinning for the sake of sinning or {{autotelic~t~venial|mortal|hereditary|ritual}} sin.`);
Q(`What is the difference between Eve's and Adam's sin?`,
  `Eve's sin was caused by {{lust~t~pride|fear|greed|envy~g:eve}} and {{deception~t~pride|fear|greed|envy~g:eve}}, but Adam's sin had {{no~t~one|some|clear|every}} cause.`);
Q(`Name the three "God substitutes" in which Augustine indulged.`,
  `{{In love with love|Being in love with love|Love~p~Wealth|Wine|Warfare~g:subs}}`,
  `{{Knowledge~t~Wealth|Wine|Warfare~g:subs}}`,
  `{{Plays|Theater|Theatre|Drama~t~Wealth|Wine|Warfare~g:subs}}`);
Q(`What is the name of the ancient Greek philosopher that influenced Augustine even after his conversion?`,
  `{{Plato~n~Aristotle|Epicurus|Zeno|Diogenes}}.`);
Q(`What was the condition of Augustine's soul just before his conversion?`,
  `His soul was in {{anguish~t~peace|joy|ecstasy|contentment}}.`);
Q(`What was the direct instrument of Augustine's conversion?`,
  `The {{Scriptures|Scripture|Bible|The Bible~t~dream|vision|miracle|sermon}}.`);
Q(`What was the indirect instrument of Augustine's conversion?`,
  `The voice of {{a child|child~t~an angel|his mother|God|a priest}} saying, "Take and {{read~t~eat|pray|follow|obey}}."`);

sec('dante', 'Dante and The Divine Comedy');
Q(`What are the dates of Dante's birth and death?`,
  `Birth: {{1265~d}} A.D.`,
  `Death: {{1321~d}} A.D.`);
Q(`The Divine Comedy can be said to be the most complete expression of what in the medieval era?`,
  `Theological, {{political~t~economic|artistic|military|musical~g:dante}}, philosophical, and {{scientific~t~economic|artistic|military|musical~g:dante}} thought.`);
Q(`Give the two reasons The Divine Comedy is called "comedy."`,
  `It has a {{happy~t~tragic|sad|bitter|violent}} ending.`,
  `It uses a variety of {{stylistic conventions|styles~p~dramatic characters|political parties|Latin meters|geographic regions}}.`);
Q(`What is the key number in understanding The Divine Comedy?`,
  `{{3|three~y~2|7|12|40}}`);
Q(`What is the principle of symbolic retribution?`,
  `The punishment {{corresponds|conforms|is equal~t~contributes|submits|yields|belongs}} to the crime on a {{symbolic~t~literal|legal|historical|natural}} level.`);
Q(`Virgil is the figure of what in The Inferno?`,
  `He is the figure of {{reason~t~faith|love|grace|revelation}}.`);
Q(`What is the name of the group of people found in the Limbo (a place in hell without suffering)?`,
  `They are called {{virtuous~t~wicked|hidden|forgotten|cursed}} {{pagans~t~heretics|tyrants|clerics|kings}}.`);
Q(`Dante's love for Beatrice Portinari shows what kind of dichotomy in medieval thought?`,
  `The {{mind~t~heart|will|faith|spirit~g:dich}}/{{body~t~heart|will|faith|spirit~g:dich}} dichotomy.`);
Q(`Dante defines lust as desire without what?`,
  `Desire without {{reason~t~love|faith|shame|hope}}.`);
Q(`What did the Epicureans deny?`,
  `The Epicureans denied {{immortality~t~purity|freedom|dignity|existence}} of the soul.`);
Q(`What is the name of this doctrine?`,
  `{{Annihilationism~n~Universalism|Pantheism|Fatalism|Reincarnation}}.`);
Q(`What did they consider as the highest good?`,
  `They considered the highest good is {{temporal~t~spiritual|eternal|intellectual|moral}} pleasure.`);
Q(`What is the name of this doctrine?`,
  `{{Hedonism~n~Stoicism|Asceticism|Skepticism|Cynicism}}.`);
Q(`What is the worst crime/sin in medieval theology?`,
  `{{Betrayal~t~Murder|Lust|Pride|Greed}}.`);
Q(`Which principle of logic does the above violate?`,
  `It violates the law of {{non-contradiction|noncontradiction|non contradiction|contradiction~t~excluded middle|identity|sufficient reason|causality}}.`);
Q(`In The Inferno, Satan is trapped in his own evil. What kind of logical paradox does this represent?`,
  `{{Self-referential|Self referential|Selfreferential~t~Temporal|Moral|Infinite|Visual}} paradox.`);
Q(`In what two ways does medieval theology deny the doctrine of total depravity?`,
  `The {{human will|will~t~human flesh|human heart|human body~s:dep}} is not corrupt.`,
  `The {{human reason|reason~t~human flesh|human heart|human body~s:dep}} is good.`);

sec('gita', 'The Bhagavad-Gita');
Q(`What is the approximate date of Bhagavad-Gita?`,
  `{{1st|1|first~d~3rd|5th|8th|10th}} C. BC.`);
Q(`What is the meaning of "Bhagavad-Gita"?`,
  `The {{Song~t~Book|Path|Prayer|Law}} of the {{Lord~t~Gods|Soul|Warrior|Universe}} .`);
Q(`Name the persons that were influenced by the Gita. [Just the last name.]`,
  `Henry David {{Thoreau~n~Whitman|Hawthorne|Melville|Alcott}}`,
  `Ralph Waldo {{Emerson~n~Thoreau|Whitman|Hawthorne|Alcott}}`,
  `Herman {{Hesse~n~Mann|Kafka|Goethe|Brecht}}`,
  `Aldous {{Huxley~n~Orwell|Waugh|Lawrence|Hemingway}}`,
  `Albert {{Schweitzer~n~Camus|Speer|Hubbard|Bandura}}`,
  `Mahatma {{Gandhi~n~Nehru|Patel|Jinnah|Tilak}}`,
  `George {{Harrison~n~Lennon|Orwell|Eliot|Starr}}`);
Q(`What is "Karma"?`,
  `The principle of {{reincarnation|rebirth~t~creation|salvation|grace|forgiveness}} .`);
Q(`What is "Atman"?`,
  `The {{individual|personal~t~universal|cosmic|collective|divine}} {{self|soul~t~deity|body|law|spirit}}.`);
Q(`What is "Brahman"?`,
  `The {{immortal~t~mortal|personal|individual|hidden}} {{spirit~t~matter|law|energy|body}} underlying the entire universe.`);
Q(`What is "Dharma"?`,
  `The {{Social~t~Personal|Cosmic|Divine|Moral}} {{Duty~t~Contract|Habit|Release|Reward}}.`);
Q(`What is "Yoga"?`,
  `A {{discipline~t~philosophy|deity|scripture|caste}}`);
Q(`Name the theistic view that both Hinduism and Buddhism hold.`,
  `{{Pantheistic~t~Polytheistic|Deistic|Atheistic|Dualistic}} {{Monism~t~Dualism|Polytheism|Theism|Atheism}}.`);
Q(`What does Buddhism offer that Hinduism does not?`,
  `A way out of {{Karma~t~sin|caste|poverty|war}}.`);
Q(`What kind of political effects does Hinduism produce in Hindu society?`,
  `It preserves the {{Hindu social hierarchy|social hierarchy|caste system|hierarchy~p~Hindu temples|Hindu scriptures|Hindu festivals|Hindu monasteries}}.`,
  `It prevents societal {{transformation|change~t~unity|poverty|violence|education}}.`);
Q(`Name the three reasons Krishna gives to Arjuna for not grieving over killing his enemies/relatives.`,
  `The {{eternal~t~temporary|physical|divine|cyclical}} existence of being.`,
  `The {{reincarnation|rebirth~t~karma|salvation|judgment|sacrifice}}.`,
  `{{Temporality~t~Intensity|Purity|Depth|Fragility}} of feelings.`);
Q(`What metaphor does Gita use to describe karma?`,
  `Changing of {{clothes|garments~t~seasons|skin|masks|names}}.`);
Q(`What does Yoga accomplish?`,
  `It helps shed {{craving~t~weight|wealth|hunger|grief}}.`);
Q(`Name the three terms/concepts that show terminological similarities between Hinduism and Christianity.`,
  `The {{Lord~t~Savior|Shepherd|Trinity|Messiah}}.`,
  `The {{Dharma~n~Karma|Moksha|Atman|Brahman}}/the Law.`,
  `{{Sin|Craving|Craving and the sin|The sin~t~Grace|Faith|Virtue|Karma}}/the flesh.`);
Q(`According to George Peters, which Christian message do the Hindus respond to the best?`,
  `The message of {{forgiveness~t~judgment|wealth|power|prophecy}} and peace.`);

sec('koran', 'The Koran and Islam');
Q(`What is the meaning of "Koran"?`,
  `{{Recitation~t~Book|Law|Wisdom|Path}}`);
Q(`Give the dates of Muhammad's birth and death.`,
  `Birth: {{570~d}} A.D.`,
  `Death: {{632~d}} A.D.`);
Q(`What is the nature of the Koran's revelation? What is the theological (Latin) term that describes it?`,
  `The {{exact~t~inspired|symbolic|approximate|paraphrased}} word of God.`,
  `{{Ipsissima|Ipissima|Ipsissima vox~t~Sola|Vox|Ex|Logos}} {{verba~t~scriptura|cathedra|Dei|vox}}.`);
Q(`What kind of relationship does the Koran have with all the previous revelations (by Moses, by David, and by Jesus)?`,
  `It {{supersedes|supercedes|abrogates|replaces~t~repeats|translates|ignores|summarizes}} them.`);
Q(`Who mediated the transmission of the Koran to Muhammad?`,
  `The {{Angel|Archangel~t~Prophet|Jinn|Saint|Spirit}} {{Gabriel~n~Michael|Raphael|Uriel|Azrael}}.`);
Q(`We read the Bible as a historical narrative. In contrast, the Muslims read the Koran as what?`,
  `The {{eschatological~t~historical|legal|poetic|mythical}} guidance and admonition.`);
Q(`Name the seven characteristics of Allah mentioned in class.`,
  `Transcendent {{Creator~t~Father|Savior|Spirit|Redeemer}}`,
  `{{One~t~Triune|Incarnate~g:allah}}`,
  `{{Merciful~t~Triune|Incarnate~g:allah}}`,
  `{{Holy~t~Triune|Incarnate~g:allah}}`,
  `{{Omnipotent~t~Triune|Incarnate~g:allah}}`,
  `{{Omniscient~t~Triune|Incarnate~g:allah}}`,
  `{{Judge~t~Triune|Incarnate~g:allah}}`);
Q(`Name the two ways in which the Koran defines "sin."`,
  `{{Injustice~t~Ignorance|Laziness|Poverty|Silence~g:sin}}`,
  `{{Moral~t~Physical|Natural|Social~g:sin}} corruption.`);
Q(`What kind of forgiveness does the Koran offer?`,
  `{{Conditional~t~Unconditional|Immediate|Sacramental|Automatic}} forgiveness.`);
Q(`According to the Koran, what gives the absolute assurance of salvation to the Muslims?`,
  `{{Martyrdom~t~Baptism|Pilgrimage|Fasting|Almsgiving}}`);
Q(`What is the name the Koran uses to refer to the Jews and the Christians?`,
  `People of the {{Book~t~Cross|Church|Prophets|Covenant}}.`);
Q(`What three biblical doctrines does the Koran deny?`,
  `The {{deity~t~humanity|miracles|prophethood|birth}} of Christ.`,
  `{{Trinity~t~Creation|Angels|Resurrection|Judgment}}`,
  `Eternal {{security~t~punishment|judgment|torment|decree}} of the believers.`);
Q(`What is the emphasis of the Koran?`,
  `{{Prophetic Tradition|Prophetic|Prophecy~p~Legal tradition|Historical narrative|Sacred ritual|Moral philosophy}} or the last days.`);
Q(`What is the Koran's view of women compared to men?`,
  `{{Inferior~t~Equal|Superior|Identical|Similar}} to men.`);

sec('confucius', 'Confucius');
Q(`What are the dates of Confucius's birth and death?`,
  `Birth: {{551~d}} B.C.`,
  `Death: {{479~d}} B.C.`);
Q(`Name the three characteristics of the waning days of the Chou Dynasty in which Confucius lived.`,
  `Lack of {{central~t~federal|military|foreign|religious}} government.`,
  `Degenerated {{feudalism~t~monarchy|democracy|tribalism|imperialism}}.`,
  `{{Moral~t~Physical|Economic|Military|Cultural}} decay.`);
Q(`What kind of official position did Confucius hold in the state of Lou?`,
  `A minister of {{crime~t~war|finance|rites|agriculture}}.`);
Q(`What one phrase best describes the Confucianism?`,
  `A {{secular~t~religious|mystical|military|divine}} {{social~t~personal|political|natural|spiritual}} philosophy.`);
Q(`With what two religious belief systems did Confucianism co-exist?`,
  `{{Taoism|Daoism~n~Islam|Hinduism|Zoroastrianism|Judaism~g:cf}} and/or {{Buddhism~n~Islam|Hinduism|Zoroastrianism|Judaism~g:cf}}`);
Q(`Confucianism seeks the unity of what two things?`,
  `The {{social~t~moral|political|religious|legal}} norm and the {{natural~t~rational|ritual|political|legal}} behavior.`);
Q(`The Confucianists' respect for tradition manifests in their preference for order over disorder. Name two other ways.`,
  `{{Conservatism~t~Liberalism|Radicalism|Skepticism|Mysticism}}`,
  `{{Ritual~t~Military|Commercial|Medical|Sacrificial}} observances.`);
Q(`What are the four stages of the development of virtue?`,
  `It is a {{learned~t~inherited|divine|random|forced}} pattern.`,
  `It becomes {{spontaneous~t~forced|optional|mandatory|hesitant}}.`,
  `It becomes one's {{desire~t~burden|fear|shame|sorrow}}.`,
  `It becomes one's {{delight~t~burden|fear|shame|sorrow}}.`);
Q(`What is the "Way" (Tao) in the state? What is it in learning?`,
  `State: {{Order~t~War|Wealth|Freedom|Rebellion}}.`,
  `Learning: {{Unifying~t~Divine|Hidden|Secret|Final}} principle.`);
Q(`What are the four desires that the four disciples of Confucius had? Which one did Confucius endorse?`,
  `{{Military~t~Economic|Political|Artistic|Religious}} might.`,
  `{{Population~t~Wealth|Territorial|Moral|Cultural}} increase.`,
  `{{Ceremonial~t~Military|Artistic|Scholarly|Political}} performance.`,
  `{{Enjoyment~t~Fear|Denial|Renunciation|Pursuit}} of life.`,
  `Confucius prefers #{{4|four~y~1|2|3|5}} above.`);
Q(`Whereas Confucianism's "Golden Rule" promotes benevolence, what does the "Golden Rule" of the Bible promote?`,
  `{{Love~t~Knowledge|Service|Worship|Wisdom}} of God and the neighbor.`);
Q(`Why is the above (i.e. the answer to 36) so difficult (and exclusive only to the Christians as evidenced in the parable of the narrow and the broad gate)?`,
  `Because it is only possible through the power of the {{Holy~t~Living|Eternal|Mighty|Ancient}} {{Spirit|Ghost~t~Scripture|Church|Word|Father}}.`);
