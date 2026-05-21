export const STAFF_PIN = '9876';
export const OWNER_PIN = '1234';

export const roster = [
  { name: 'Darius Coleman', role: 'Server', initials: 'DC' },
  { name: 'Imani Wallace', role: 'Server', initials: 'IW' },
  { name: 'Trevon Banks', role: 'Server', initials: 'TB' },
  { name: 'Aaliyah Fontenot', role: 'Host', initials: 'AF' },
  { name: 'Marcus Whitfield', role: 'Host', initials: 'MW' },
  { name: 'Jasmine Okafor', role: 'Bartender', initials: 'JO' },
  { name: 'Kendrick Salas', role: 'Bartender', initials: 'KS' },
  { name: 'Simone Reeves', role: 'Busser', initials: 'SR' },
  { name: 'Devon Ashworth', role: 'Busser', initials: 'DA' },
];

export const trainingStatus = {
  'Darius Coleman': 'done',
  'Imani Wallace': 'done',
  'Trevon Banks': 'pending',
  'Aaliyah Fontenot': 'done',
  'Marcus Whitfield': 'pending',
  'Jasmine Okafor': 'pending',
  'Kendrick Salas': 'pending',
  'Simone Reeves': 'done',
  'Devon Ashworth': 'pending',
};

export const mockScores = [
  { label: 'Overall experience', val: 3.6, color: '#E8A84C' },
  { label: 'Quality of service', val: 3.4, color: '#E8A84C' },
  { label: 'Food quality', val: 4.1, color: '#6BAF8A' },
  { label: 'Ambiance', val: 4.3, color: '#6BAF8A' },
  { label: 'Value for price', val: 3.2, color: '#E07070' },
  { label: 'Staff attentiveness', val: 2.9, color: '#E07070' },
];

export const ownerInsight = `Guest feedback from the past 12 responses reveals a consistent pattern: food quality and ambiance are performing well above expectations, while staff attentiveness is the primary driver of lower overall scores. Guests describe feeling "overlooked" and note that servers appeared unfamiliar with the menu. Prioritizing proactive tableside engagement and beverage knowledge training before grand opening will have the highest impact on overall perception and repeat visits.`;

export const focusByRole = {
  Server: {
    title: 'Staff attentiveness & service recovery',
    desc: "Recent guest feedback shows attentiveness averaging 2.9 out of 5. Tonight's training focuses on proactive guest engagement, reading the table, and recovering gracefully when a guest feels overlooked.",
  },
  Host: {
    title: 'First impressions & guest arrival experience',
    desc: "Guests have noted the arrival experience does not yet match the elevated ambiance of the space. Tonight's focus is on elevating the host greeting and escort experience to fine dining standards.",
  },
  Bartender: {
    title: 'Beverage knowledge & cocktail storytelling',
    desc: "Bar guests have noted limited knowledge of the cocktail program. Tonight's focus is on descriptive selling, menu knowledge, and creating a memorable bar experience.",
  },
  Busser: {
    title: 'Plate clearing protocol & invisible service',
    desc: "Feedback has noted premature plate clearing and visible urgency in service. Tonight's focus is on proper clearing timing and the invisible service standard.",
  },
};

export const modules = {
  Server: [
    { title: 'Reading the table', meta: '5 min · Attentiveness', key: 'read_table' },
    { title: 'Sequencing of fine dining service', meta: '7 min · Service standards', key: 'sequencing' },
    { title: 'Menu mastery & upselling gracefully', meta: '6 min · Product knowledge', key: 'menu' },
    { title: 'Recovering from a service misstep', meta: '5 min · Guest recovery', key: 'recovery' },
  ],
  Host: [
    { title: 'The art of the first impression', meta: '5 min · Guest experience', key: 'first_impression' },
    { title: 'Pacing & table management', meta: '6 min · Operations', key: 'pacing' },
    { title: 'Handling wait times gracefully', meta: '4 min · Guest communication', key: 'wait_times' },
  ],
  Bartender: [
    { title: 'Cocktail knowledge & storytelling', meta: '6 min · Beverage', key: 'cocktails' },
    { title: 'Reading bar guests', meta: '5 min · Attentiveness', key: 'bar_guests' },
    { title: 'Pairing suggestions at a fine dining level', meta: '7 min · Product knowledge', key: 'pairing' },
  ],
  Busser: [
    { title: 'Invisible service — the busser standard', meta: '5 min · Service standards', key: 'invisible' },
    { title: 'Table timing & sequencing', meta: '5 min · Operations', key: 'bus_timing' },
    { title: 'Anticipating the team', meta: '4 min · Teamwork', key: 'anticipate' },
  ],
};

export const lessons = {
  read_table: {
    title: 'Reading the table',
    content: [
      { heading: 'Why this matters tonight', body: 'Guest feedback shows attentiveness is our lowest-scored category at 2.9 out of 5. Guests are not feeling seen. This module teaches you to read non-verbal cues so guests feel attended to without being interrupted.' },
      { heading: 'The signals to watch for', points: ['An empty glass that has been empty for more than 90 seconds is a service failure in fine dining.', 'A guest who closes their menu is ready to order. Do not make them wait more than 60 seconds.', 'Two guests leaning in toward each other signals intimate conversation. Approach quietly, do not interrupt.', 'A guest scanning the room is looking for you. Make eye contact immediately and acknowledge them.'] },
      { heading: 'The fine dining standard', body: 'At this price point, guests should never have to ask for anything. Your goal is to anticipate every need before it is spoken.' },
    ],
    quiz: { q: "A guest's water glass has been empty for two minutes. They haven't made eye contact with you. What is the correct action?", options: ['Wait until they signal you', 'Refill the glass immediately without being asked', 'Ask them if they would like more water', 'Send the busser to handle it'], correct: 1, feedback: 'Correct. In fine dining, you refill proactively and silently. The guest should never need to request it.', wrong_feedback: 'In fine dining, proactive and silent service is the standard. A guest should never need to ask for a water refill.' },
  },
  sequencing: {
    title: 'Sequencing of fine dining service',
    content: [
      { heading: 'The service sequence', points: ['Greet the table within 90 seconds of seating. Introduce yourself once, warmly.', 'Present menus and offer the beverage program. Do not rush to take orders.', 'Return for drink orders after 3 to 4 minutes.', 'Food orders are taken after drinks are delivered. Never before.', 'Clear each course completely before the next arrives. Never stack plates tableside.', 'The check is presented only when requested, never dropped unsolicited.'] },
      { heading: "Common mistakes at Michael's", body: 'Based on recent feedback, guests have felt rushed during the ordering process and have noticed plates arriving before previous courses were fully cleared.' },
    ],
    quiz: { q: 'When should food orders be taken at a fine dining establishment?', options: ['Immediately after the guests are seated', 'After menus are presented', 'After drinks have been delivered to the table', 'Whenever the guest is ready'], correct: 2, feedback: 'Correct. Taking food orders after drinks are delivered is the proper sequence.', wrong_feedback: 'The correct sequence is: greet, present menus, take drink orders, deliver drinks, then take food orders.' },
  },
  menu: {
    title: 'Menu mastery & upselling gracefully',
    content: [
      { heading: 'Know the menu cold', body: 'You should be able to describe every dish without looking at the menu. Guests notice when a server hesitates. Preparation is respect.' },
      { heading: 'How to upsell without selling', points: ['Never say "would you like to add..." — it sounds transactional.', "Instead: \"The chef's recommendation with that dish is the truffle butter finish — it's exceptional.\"", 'Speak from genuine enthusiasm. Guests can sense when a suggestion is authentic.', 'Know the three highest-margin items and how to describe them compellingly.'] },
    ],
    quiz: { q: 'A guest asks for your recommendation. Which response is most aligned with fine dining standards?', options: ['"Everything is great, you can\'t go wrong."', '"The salmon is popular tonight."', '"Personally, the braised short rib is extraordinary — the preparation takes 18 hours and the flavor shows it."', '"Would you like to add a side for an extra charge?"'], correct: 2, feedback: 'Correct. Specific, confident, personal recommendations signal expertise and build trust.', wrong_feedback: 'Fine dining guests expect specific, enthusiastic, knowledgeable recommendations.' },
  },
  recovery: {
    title: 'Recovering from a service misstep',
    content: [
      { heading: 'The recovery matters more than the mistake', body: 'A guest who has a problem handled beautifully will often rate their experience higher than a guest who had no problems at all.' },
      { heading: 'The four-step recovery', points: ['Acknowledge immediately. Never deflect or explain.', 'Take ownership. Do not blame the kitchen, another staff member, or circumstances.', 'Resolve swiftly. Whatever you can do, do it now.', 'Follow up. Return to the table within five minutes to ensure satisfaction.'] },
    ],
    quiz: { q: "A guest's entree arrives cold. What is the first thing you say?", options: ['"The kitchen has been really backed up tonight."', '"Are you sure? Let me feel it."', '"I sincerely apologize. Let me take that back immediately and have a fresh one prepared for you."', '"I can get you a discount on the bill."'], correct: 2, feedback: 'Correct. Immediate acknowledgment, ownership, and swift action is the standard.', wrong_feedback: 'The correct approach is immediate acknowledgment and swift action. Never blame the kitchen.' },
  },
  first_impression: {
    title: 'The art of the first impression',
    content: [
      { heading: 'You set the tone for the entire evening', body: 'A guest forms their first impression within seven seconds of walking through the door. Your posture, eye contact, and greeting establish what kind of experience they are about to have.' },
      { heading: 'The host standard', points: ['Make eye contact and smile before the guest reaches you.', 'Greet by party name when possible: "Welcome, we have been expecting you."', 'Escort — do not point. Walk guests to their table, do not gesture toward it.', 'Present menus personally.', 'Offer a genuine welcome: "I hope you have a wonderful evening with us."'] },
    ],
    quiz: { q: 'A party of four arrives. Their table is ready. What do you do?', options: ['Point them toward their table and return to the host stand', 'Tell them a server will be right with them', 'Escort them personally to their table, present menus, and welcome them warmly', 'Ask them to wait a moment while you check with the server'], correct: 2, feedback: 'Correct. Escorting guests personally and presenting menus is the fine dining standard.', wrong_feedback: 'Hosts escort, they do not point. Every guest should be walked to their table.' },
  },
  pacing: {
    title: 'Pacing & table management',
    content: [
      { heading: 'The host controls the rhythm of the room', body: 'Your seating decisions directly affect kitchen load, server stress, and guest experience. Pacing tables intentionally is a skill.' },
      { heading: 'Pacing principles', points: ['Never seat two large parties at the same time if avoidable.', 'Communicate wait times honestly — guests respect honesty over optimism.', 'Know the server sections and rotate seating to distribute the load evenly.', 'A table that feels rushed will not return. Give guests room to breathe.'] },
    ],
    quiz: { q: 'Two large parties of 8 arrive at the same time. Both tables are ready. What do you do?', options: ['Seat both parties immediately', 'Seat one party and ask the other to wait 5 minutes, then seat them', 'Tell both parties there will be a wait', 'Seat the party who arrived first and waitlist the other'], correct: 1, feedback: 'Correct. Staggering large parties protects the kitchen and ensures both tables receive proper attention.', wrong_feedback: 'Seating large parties simultaneously overwhelms the kitchen. Stagger them by a few minutes.' },
  },
  wait_times: {
    title: 'Handling wait times gracefully',
    content: [
      { heading: 'The wait is part of the experience', body: 'How you manage a guest during a wait determines whether they arrive at their table feeling valued or frustrated.' },
      { heading: 'The graceful wait', points: ['Never give an optimistic time estimate. Give a realistic one and beat it.', 'Offer a complimentary beverage or amuse-bouche for waits over 15 minutes.', 'Check in with waiting guests every 5 minutes.', 'When the table is ready, apologize briefly and thank them for their patience.'] },
    ],
    quiz: { q: 'A guest has been waiting 20 minutes and approaches the host stand looking frustrated. What do you say first?', options: ['"Just a few more minutes."', '"I\'m so sorry for the wait — your table is almost ready. May I offer you a complimentary drink while you wait?"', '"We\'re very busy tonight."', '"Let me check on that for you."'], correct: 1, feedback: 'Correct. Acknowledge, apologize, and offer something tangible. That combination diffuses frustration immediately.', wrong_feedback: 'Always acknowledge the inconvenience and offer something tangible.' },
  },
  cocktails: {
    title: 'Cocktail knowledge & storytelling',
    content: [
      { heading: 'Sell the story, not the drink', body: 'At a fine dining bar, guests are not just ordering a cocktail — they are beginning an experience.' },
      { heading: 'How to describe a cocktail', points: ['Lead with the spirit: "This starts with a small-batch bourbon, very smooth."', 'Describe the build: "We add house-made honey syrup and a smoked rosemary sprig."', 'Close with the experience: "It finishes warm with just a hint of sweetness."', 'Know the origin story of your signature cocktails.'] },
    ],
    quiz: { q: 'A guest asks what makes your signature cocktail special. What is the best response?', options: ['"It\'s our most popular drink."', '"It has bourbon, honey, and rosemary — it\'s very good."', '"It starts with a small-batch bourbon, house-made honey syrup, and a smoked rosemary garnish. The smokiness sets it apart — it finishes like a slow evening."', '"I\'d recommend trying it and seeing for yourself."'], correct: 2, feedback: 'Correct. Specific, sensory, story-driven descriptions create desire and justify premium pricing.', wrong_feedback: 'Fine dining beverage service requires specific, sensory language. Tell the story of the drink.' },
  },
  bar_guests: {
    title: 'Reading bar guests',
    content: [
      { heading: 'The bar is its own world', body: 'Bar guests often want conversation, recommendations, or simply to be seen. Reading what each guest wants is the difference between a good bartender and a great one.' },
      { heading: 'Reading the signals', points: ['A guest who makes eye contact and smiles wants to engage. Invite conversation.', 'A guest looking at their phone wants efficiency. Be quick, accurate, and unobtrusive.', 'A guest studying the menu wants guidance. Offer two specific recommendations.', 'A guest who looks uncertain about their drink needs reassurance, not more options.'] },
    ],
    quiz: { q: 'A bar guest is studying the cocktail menu and looks uncertain. What is the best approach?', options: ['Leave them alone until they decide', 'List every cocktail you offer', '"I can make two recommendations based on what you are in the mood for — something light or something bold?"', 'Ask if they have any allergies'], correct: 2, feedback: 'Correct. Narrowing the decision with a simple question removes overwhelm and positions you as a trusted guide.', wrong_feedback: 'When a guest looks uncertain, simplify the decision. Offer two directions, not more options.' },
  },
  pairing: {
    title: 'Pairing suggestions at a fine dining level',
    content: [
      { heading: 'Pairing is confidence, not memorization', body: 'You do not need to be a sommelier. You need to know three to five pairings well enough to recommend them with conviction.' },
      { heading: 'How to suggest a pairing', points: ["Lead with the food: \"Since you're having the salmon...\"", '...the Sauvignon Blanc works beautifully because its acidity cuts through the richness.', 'Keep it simple: one pairing, one reason, delivered with confidence.', 'If you do not know, say "Let me find our best recommendation for that" — never guess.'] },
    ],
    quiz: { q: 'A guest orders the ribeye and asks if you have a wine suggestion. What do you say?', options: ['"We have a great selection — let me bring you a wine list."', '"Most people just get whatever they like."', '"Our Cabernet Franc is exceptional with the ribeye — the tannins complement the fat in the cut beautifully."', '"I\'m not really a wine person but anything red should work."'], correct: 2, feedback: 'Correct. One specific pairing with a clear reason delivered with confidence is the fine dining standard.', wrong_feedback: 'One specific pairing with a reason is always better than deflecting or offering a wine list without guidance.' },
  },
  invisible: {
    title: 'Invisible service — the busser standard',
    content: [
      { heading: 'The goal: guests should not notice you', body: 'Elite bussing is invisible. Glasses are refilled before they are empty. Plates are cleared before the guest thinks to ask.' },
      { heading: 'The invisible service checklist', points: ['Never reach across a guest. Always serve and clear from the correct side.', 'Clear plates only when all guests at the table have finished.', 'Replenish bread and water silently, without announcing yourself.', 'Crumb the table between courses using a crumber and folded napkin.', 'Move with purpose and calm. Never rush visibly.'] },
    ],
    quiz: { q: 'Three of four guests at a table have finished their entrees. One guest is still eating. What do you do?', options: ['Clear the three finished plates immediately', 'Wait until all four guests have finished before clearing any plates', 'Ask the guest who is still eating if it is okay to clear the others', 'Clear only plates pushed to the edge of the table'], correct: 1, feedback: 'Correct. Fine dining protocol requires waiting until all guests have finished before clearing.', wrong_feedback: 'Always wait for the full table to finish before clearing.' },
  },
  bus_timing: {
    title: 'Table timing & sequencing',
    content: [
      { heading: "Your timing is the server's rhythm", body: 'A busser who clears too early rushes the guest. A busser who clears too late creates clutter. Your timing is a form of hospitality.' },
      { heading: 'Timing rules', points: ['Clear appetizer plates only after all guests have finished and the server signals you.', 'Reset the table for the next course within 90 seconds of clearing.', 'Never let a table sit with empty glasses for more than 60 seconds.', 'Bread plates are cleared with the appetizer course, not before.'] },
    ],
    quiz: { q: 'The server has not signaled you but all guests at a table appear to be finished with their appetizers. What do you do?', options: ['Clear the plates immediately', "Wait for the server's signal before clearing", 'Ask the guests if they are finished', 'Begin clearing from the guest who finished first'], correct: 1, feedback: "Correct. Always wait for the server's signal. The server controls the pace.", wrong_feedback: "The server controls the timing. Always wait for their signal before clearing." },
  },
  anticipate: {
    title: 'Anticipating the team',
    content: [
      { heading: 'Great bussers make great servers', body: 'The best bussers do not wait to be asked. They read the room, read their team, and act before the need is spoken.' },
      { heading: 'How to anticipate', points: ["Watch the server's body language — if they look stressed, find the nearest table to clear.", 'Know which tables are on which course so you can position yourself correctly.', 'Refill water at every table during course transitions, not just your assigned section.', 'At the end of service, reset tables without being asked.'] },
    ],
    quiz: { q: 'Your server looks overwhelmed and is managing three tables at once. What is the most helpful thing you can do?', options: ['Ask them what they need', 'Clear every finished plate in their section immediately and quietly', 'Tell the manager your server needs help', 'Continue working only your assigned tasks'], correct: 1, feedback: "Correct. Proactive clearing in a teammate's section during a rush is exactly what invisible teamwork looks like.", wrong_feedback: "Great bussers read the room and act. If your server is overwhelmed, clear their tables without being asked." },
  },
};