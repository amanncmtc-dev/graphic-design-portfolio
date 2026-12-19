const projects = [
  {
    title: 'Two tickets to Bali', category: 'Travel', format: 'Illustrated carousel',
    images: [['bali', 'Two travellers arrive at a Balinese temple with very different expressions.'],
             ['bali-receipt', 'Arjun looks at a long bill in disbelief.']],
    copy: 'Two friends pay the same price for very different holidays. The cover sets up the contrast with their expressions. A long receipt gives away the problem in Arjun’s story.'
  },
  {
    title: 'Auli by helicopter', category: 'Travel', format: 'Campaign poster',
    images: [['auli', 'White brush lettering above snowy peaks and a red cable car in Auli.']],
    copy: 'The sky gives the destination and price a clean backdrop. Along the snowline, six small photographs break the itinerary into activities.'
  },
  {
    title: 'Meditation at dusk', category: 'Wellness', format: 'Colour grading',
    images: [['meditation', 'A meditation group lit from the side in a quiet wooden room.']],
    copy: 'Amber light brings out the faces against a cool window. The dark upper half leaves room for a headline without covering the group.'
  },
  {
    title: 'Kashi and moksha', category: 'Culture', format: 'Hindi Reel cover',
    images: [['kashi', 'A figure in saffron faces the Ganges under the Hindi question काशी को मोक्षधाम क्यों कहते हैं?']],
    copy: 'The question takes up the top of the frame. Yellow lettering on मोक्षधाम echoes the light on the river, linking the title to the scene below.'
  },
  {
    title: 'Pongal in the hills', category: 'Travel', format: 'Festival poster',
    images: [['pongal', 'A traditional Pongal pot surrounded by sugarcane on a pale blue poster.']],
    copy: 'A decorated pot and sugarcane bring the festival into a Himalayan winter palette. The two columns keep the trip details short enough to scan.'
  },
  {
    title: 'Evening practice', category: 'Wellness', format: 'Social campaign visual',
    images: [['yoga', 'A group practising yoga on blue mats under warm lights.']],
    copy: 'The blue mats draw a diagonal through the class. Warm pools of light separate each person from the dark windows behind them.'
  }
];

const byId = id => document.getElementById(id);
const gallery = byId('gallery');
const dialog = document.querySelector('dialog');
const filters = document.querySelector('nav');
const number = n => String(n).padStart(2, '0');
let visible = projects;
let current = 0;
let frame = 0;

function showImage(element, [file, alt]) {
  element.src = 'work/' + file + '.jpg';
  element.alt = alt;
}

function setFrame(n) {
  const images = visible[current].images;
  frame = n % images.length;
  showImage(byId('art'), images[frame]);
  byId('frame').hidden = images.length < 2;
  byId('frame').textContent = frame ? 'Show cover' : 'Show slide 03';
}

function view(index) {
  current = (index + visible.length) % visible.length;
  const project = visible[current];
  byId('position').textContent = number(current + 1) + ' / ' + number(visible.length);
  byId('project').textContent = project.title;
  byId('format').textContent = project.format;
  byId('description').textContent = project.copy;
  byId('prev').disabled = byId('next').disabled = visible.length < 2;
  setFrame(0);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function filter(category) {
  visible = projects.filter(p => category === 'All' || p.category === category);
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  byId('count').textContent = number(visible.length);
  gallery.replaceChildren();
  visible.forEach((p, i) => {
    const card = document.createElement('button');
    card.className = 'card';
    const img = new Image();
    showImage(img, p.images[0]);
    const preview = document.createElement('span');
    preview.className = 'preview ' + (p.images[0][0] === 'kashi' ? 'portrait' : '');
    preview.append(img);
    const title = document.createElement('strong');
    title.textContent = p.title;
    const label = document.createElement('small');
    label.textContent = p.format;
    card.append(preview, title, label);
    card.addEventListener('click', () => view(i));
    gallery.append(card);
  });
}

for (const name of ['All', ...new Set(projects.map(p => p.category))]) {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => filter(name);
  filters.append(button);
}
byId('close').onclick = () => dialog.close();
byId('next').onclick = () => view(current + 1);
byId('prev').onclick = () => view(current - 1);
byId('frame').onclick = () => setFrame(frame + 1);
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') view(current - 1);
  if (e.key === 'ArrowRight') view(current + 1);
});
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});
filter('All');
