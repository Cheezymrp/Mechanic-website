const publicServices = [
  {
    name: 'Oil & filter change',
    price: 20,
    description: 'Fresh oil and filter to keep your engine running smoothly. Price of oil not included.',
  },
  {
    name: 'Brake pad replacement',
    price: 40,
    description: 'Brake pad replacement. Price of pads not included.',
  },
];
const serviceList = document.querySelector('#service-list');
const icons = ['⚙', '◉'];

publicServices.forEach((service, index) => {
  const card = document.createElement('article');
  card.className = 'service-card';
  const icon = document.createElement('span');
  icon.className = 'service-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = icons[index];

  const details = document.createElement('div');
  details.className = 'service-details';
  const title = document.createElement('h3');
  title.textContent = service.name;
  const description = document.createElement('p');
  description.textContent = service.description;
  details.append(title, description);

  const price = document.createElement('div');
  price.className = 'service-price';
  const label = document.createElement('span');
  label.textContent = 'STARTING AT';
  const amount = document.createElement('strong');
  amount.textContent = `$${service.price}`;
  price.append(label, amount);

  card.append(icon, details, price);
  serviceList.append(card);
});

document.querySelector('#year').textContent = new Date().getFullYear();

const workMedia = [
  { type: 'image', src: 'Media/IMG_20251103_202717020_HDR.jpg', alt: 'Recent vehicle repair project' },
  { type: 'image', src: 'Media/IMG_20260516_140412720_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'image', src: 'Media/IMG_20260516_140416538_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'image', src: 'Media/IMG_20260516_143051472_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'video', src: 'Media/Snapchat-859967519.mp4', alt: 'Video of recent work' },
  { type: 'image', src: 'Media/IMG_20260516_143055328_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'video', src: 'Media/VID_20251104_165524993.mp4', alt: 'Video of recent work' },
  { type: 'image', src: 'Media/IMG_20260516_143101368_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'image', src: 'Media/IMG_20260516_143108456_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'image', src: 'Media/IMG_20260516_143111178_HDR_AE.jpg', alt: 'Recent vehicle repair project' },
  { type: 'video', src: 'Media/VID_20251117_223253597.mp4', alt: 'Video of recent work' },
];

const workSlides = document.querySelector('#work-slides');
const carouselDots = document.querySelector('#carousel-dots');
const playbackButton = document.querySelector('#carousel-playback');
const lightbox = document.querySelector('#media-lightbox');
const lightboxContent = document.querySelector('#lightbox-content');
let activeSlide = 0;
let autoplayTimer;
let slideshowPlaying = true;

function createMedia(item, className = '') {
  if (item.type === 'video') {
    const video = document.createElement('video');
    video.className = className;
    video.src = new URL(item.src, document.baseURI).href;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', item.alt);
    video.autoplay = true;
    return video;
  }
  const image = document.createElement('img');
  image.className = className;
  image.src = new URL(item.src, document.baseURI).href;
  image.alt = item.alt;
  image.loading = 'lazy';
  return image;
}

[...workSlides.children].forEach((slide, index) => {
  const media = slide.querySelector('img, video');
  if (media) media.addEventListener('click', () => openLightbox(index));

  const dot = document.createElement('button');
  dot.className = 'carousel-dot';
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show slide ${index + 1}`);
  dot.addEventListener('click', () => showSlide(index, true));
  carouselDots.append(dot);
});

function showSlide(index, restartAutoplay = false) {
  activeSlide = (index + workMedia.length) % workMedia.length;
  const slides = [...workSlides.children];
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('is-active', slideIndex === activeSlide);
    slide.setAttribute('aria-hidden', slideIndex === activeSlide ? 'false' : 'true');
    const video = slide.querySelector('video');
    if (video) {
      if (slideIndex === activeSlide && slideshowPlaying) video.play().catch(() => {});
      else video.pause();
    }
  });
  [...carouselDots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === activeSlide);
    dot.setAttribute('aria-current', dotIndex === activeSlide ? 'true' : 'false');
  });
  if (restartAutoplay) restartAutoplayTimer();
}

function nextSlide() { showSlide(activeSlide + 1, true); }
function previousSlide() { showSlide(activeSlide - 1, true); }

function restartAutoplayTimer() {
  clearInterval(autoplayTimer);
  if (slideshowPlaying) autoplayTimer = setInterval(nextSlide, 6500);
}

function togglePlayback() {
  slideshowPlaying = !slideshowPlaying;
  playbackButton.setAttribute('aria-label', slideshowPlaying ? 'Pause slideshow' : 'Play slideshow');
  playbackButton.innerHTML = slideshowPlaying ? '<span aria-hidden="true">Ⅱ</span>' : '<span aria-hidden="true">▶</span>';
  restartAutoplayTimer();
  showSlide(activeSlide);
}

document.querySelector('.carousel-prev').addEventListener('click', previousSlide);
document.querySelector('.carousel-next').addEventListener('click', nextSlide);
playbackButton.addEventListener('click', togglePlayback);

function openLightbox(index) {
  activeSlide = index;
  showSlide(index);
  lightboxContent.replaceChildren(createMedia(workMedia[index], ''));
  const media = lightboxContent.firstElementChild;
  if (media.tagName === 'VIDEO') {
    media.controls = true;
    media.muted = true;
    media.loop = true;
    media.play().catch(() => {});
  }
  if (typeof lightbox.showModal === 'function') lightbox.showModal();
  else lightbox.setAttribute('open', '');
  clearInterval(autoplayTimer);
}

function closeLightbox() {
  if (typeof lightbox.close === 'function') lightbox.close();
  else lightbox.removeAttribute('open');
  lightboxContent.replaceChildren();
  restartAutoplayTimer();
}

function lightboxStep(direction) {
  activeSlide = (activeSlide + direction + workMedia.length) % workMedia.length;
  showSlide(activeSlide);
  lightboxContent.replaceChildren(createMedia(workMedia[activeSlide], ''));
  const media = lightboxContent.firstElementChild;
  if (media.tagName === 'VIDEO') {
    media.controls = true;
    media.muted = true;
    media.loop = true;
    media.play().catch(() => {});
  }
}

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev').addEventListener('click', () => lightboxStep(-1));
document.querySelector('.lightbox-next').addEventListener('click', () => lightboxStep(1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => {
  lightboxContent.replaceChildren();
  restartAutoplayTimer();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && lightbox.open) closeLightbox();
  if (!lightbox.open && event.key === 'ArrowLeft') previousSlide();
  if (!lightbox.open && event.key === 'ArrowRight') nextSlide();
});

showSlide(0);
restartAutoplayTimer();
