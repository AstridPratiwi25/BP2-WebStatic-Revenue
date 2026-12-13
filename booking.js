(() => {
  const endpoint = 'backend/api';
  const roomImages = {
    'Standard Twin': 'assets/standard-twin-room.png',
    'Standard Double': 'assets/standard-double-room.jpg',
    'Superior Double': 'assets/superior-room.png',
    'Deluxe Double': 'assets/deluxe-2-bedroom-king-room.png',
    'Executive Double': 'assets/executive-2-bedroom-master.png',
    'Junior Suite Double': 'assets/junior-suite-3-bedroom-master.png'
  };
  const roomDisplayNames = {
    'Deluxe Double': 'Deluxe 2 Bedroom',
    'Executive Double': 'Executive 2 Bedroom',
    'Junior Suite Double': 'Junior Suite 3 Bedroom'
  };
  const standardRoomDetails = {
    'Standard Twin': {
      description: 'Modern Bali-inspired interiors with natural wood accents, tropical details, and a mini living area.',
      bed: '2 Single Beds'
    },
    'Standard Double': {
      description: 'Modern Bali-inspired interiors with natural wood accents, tropical details, and a mini living area.',
      bed: '1 King Bed'
    }
  };
  const standardRoomInclusions = [
    'Mini Living Area',
    'Smart TV',
    'Work Desk',
    'Rain Shower',
    'Private Bathroom',
    'Breakfast for 2'
  ];
  const roomDescriptions = {
    'Superior Double': 'A comfortable room featuring a king bed, private balcony, and serene tropical garden views. Designed with warm natural wood accents and modern Bali-inspired details for a relaxing stay.',
    'Deluxe Double': 'A private two-bedroom villa with a king bedroom, a twin bedroom, a comfortable living area, and a private pool with tropical garden views.',
    'Executive Double': 'A spacious two-bedroom villa with a king-bed master bedroom, a second bedroom with three single beds, a generous living area, dining space, and a fully equipped mini kitchen, complemented by a private pool and tropical garden views.',
    'Junior Suite Double': 'A premium three-bedroom villa with a king-bed master room, a twin bedroom, and a bunk bedroom. Enjoy an expansive living area, dining space, a fully equipped mini kitchen, a private billiard room, laundry and ironing rooms, plus a private pool and tropical garden views.'
  };
  const roomFacilities = {
    'Superior Double': [
      '1 King Bed',
      'Mini Living Room',
      'Private Balcony',
      'Garden View',
      'Smart TV',
      'Work Desk',
      'Coffee & Tea Maker',
      'Rain Shower',
      'Private Bathroom',
      'Breakfast for 2'
    ],
    'Deluxe Double': [
      '2 Bedrooms',
      '1 King Bed & 2 Single Beds',
      'Living Area',
      'Private Pool',
      'Tropical Garden View',
      'Bathtub & Rain Shower',
      'Private Terrace',
      'Smart TV',
      'Coffee & Tea Maker',
      'Breakfast for 4'
    ],
    'Executive Double': [
      '2 Bedrooms',
      '1 King Bed & 3 Single Beds',
      'Spacious Living Area',
      'Dining Room (6 Seats)',
      'Mini Kitchen (Pantry)',
      'Private Pool',
      'Private Terrace with Sun Loungers',
      'Bathtub & Rain Shower',
      'Smart TV',
      'Refrigerator',
      'Microwave',
      'Coffee & Tea Maker',
      'Breakfast for 5'
    ],
    'Junior Suite Double': [
      '3 Bedrooms',
      '1 King Bed, 2 Single Beds & 1 Bunk Bed',
      'Expansive Living Area',
      'Dining Room (6-8 Seats)',
      'Mini Kitchen (Full Pantry)',
      'Private Billiard Room',
      'Laundry Room (Washer & Dryer)',
      'Ironing Room (Iron & Board)',
      'Private Swimming Pool',
      'Bathtub & Rain Shower',
      'Smart TV (Each Bedroom)',
      'Breakfast for Up to 6'
    ]
  };
  const roomTourPhotos = {
    'Standard Twin': [
      { image: roomImages['Standard Twin'], caption: 'Twin beds with tropical seating and work desk' },
      { image: 'assets/mini-living-room-blue-chair.jpg', caption: 'Tropical-inspired mini living area' },
      { image: 'assets/private-bathroom-two-white-towels.png', caption: 'Private bathroom with two white towels' }
    ],
    'Standard Double': [
      { image: roomImages['Standard Double'], caption: 'One large bed · Double' },
      { image: 'assets/mini-living-room-blue-chair.jpg', caption: 'Tropical-inspired mini living area' },
      { image: 'assets/private-bathroom-two-white-towels.png', caption: 'Private bathroom with two white towels' }
    ],
    'Superior Double': [
      { image: roomImages['Superior Double'], caption: 'Superior room with a king bed and garden view' },
      { image: 'assets/superior-living-room.png', caption: 'Tropical-inspired private living room' },
      { image: 'assets/superior-balcony.png', caption: 'Private balcony with tropical garden views' },
      { image: 'assets/superior-bathroom.png', caption: 'Tropical-inspired private bathroom' }
    ],
    'Deluxe Double': [
      { image: roomImages['Deluxe Double'], caption: 'Deluxe villa bedroom with a king bed' },
      { image: 'assets/deluxe-2-bedroom-twin-room.png', caption: 'Second bedroom with twin beds' },
      { image: 'assets/deluxe-2-bedroom-living-area.png', caption: 'Comfortable living area' },
      { image: 'assets/deluxe-2-bedroom-bathroom.png', caption: 'Private bathroom with bathtub and rain shower' },
      { image: 'assets/deluxe-2-bedroom-pool-terrace.png', caption: 'Private pool and terrace with tropical garden views' }
    ],
    'Executive Double': [
      { image: roomImages['Executive Double'], caption: 'Master bedroom with a king bed' },
      { image: 'assets/executive-2-bedroom-triple-single.png', caption: 'Second bedroom with three single beds' },
      { image: 'assets/executive-2-bedroom-living-area.png', caption: 'Spacious living room' },
      { image: 'assets/executive-2-bedroom-dining-kitchen.png', caption: 'Dining area and mini kitchen' },
      { image: 'assets/executive-2-bedroom-bathroom.png', caption: 'Private bathroom with bathtub and rain shower' },
      { image: 'assets/executive-2-bedroom-pool-terrace.png', caption: 'Private pool and terrace' }
    ],
    'Junior Suite Double': [
      { image: roomImages['Junior Suite Double'], caption: 'Master bedroom with a king bed' },
      { image: 'assets/junior-suite-3-bedroom-twin-room.png', caption: 'Second bedroom with two single beds' },
      { image: 'assets/junior-suite-3-bedroom-bunk-room.png', caption: 'Third bedroom with a bunk bed' },
      { image: 'assets/junior-suite-3-bedroom-living-area.png', caption: 'Expansive living room' },
      { image: 'assets/junior-suite-3-bedroom-dining-kitchen.png', caption: 'Dining area and mini kitchen' },
      { image: 'assets/junior-suite-3-bedroom-billiard-room.png', caption: 'Private billiard room' },
      { image: 'assets/junior-suite-3-bedroom-laundry-room.png', caption: 'Laundry room with washer and dryer' },
      { image: 'assets/junior-suite-3-bedroom-ironing-room.png', caption: 'Dedicated ironing room' },
      { image: 'assets/junior-suite-3-bedroom-pool-terrace.png', caption: 'Private swimming pool and terrace' },
      { image: 'assets/junior-suite-3-bedroom-master-bathroom.png', caption: 'Master bathroom with bathtub and rain shower' },
      { image: 'assets/junior-suite-3-bedroom-secondary-bathroom.png', caption: 'Secondary bathroom with rain shower' }
    ]
  };
  const tourPhotos = [
    { image: 'photo-1611892440504-42a792e24d32', caption: 'A restful room inspiration' },
    { image: 'photo-1616594039964-ae9021a400a0', caption: 'Room detail inspiration' },
    { image: 'photo-1618221195710-dd6b41faaea6', caption: 'Suite interior inspiration' }
  ];
  const modal = document.getElementById('bookingModal');
  const form = document.getElementById('guestBookingForm');
  const notice = document.getElementById('bookingNotice');
  const grid = document.querySelector('.room-grid');
  const roomSelect = document.getElementById('roomType');
  const tourModal = document.getElementById('roomTourModal');
  const tourCard = tourModal.querySelector('.tour-card');
  const tourImage = document.getElementById('tourImage');
  const tourTitle = document.getElementById('tourTitle');
  const tourCaption = document.getElementById('tourCaption');
  const tourMeta = document.getElementById('tourMeta');
  const tourCount = document.getElementById('tourCount');
  const tourDots = document.getElementById('tourDots');
  const tourBookButton = document.getElementById('tourBookButton');
  const tourCloseButton = document.getElementById('tourCloseButton');
  let rooms = [];
  let selectedStay = null;
  let activeTourRoom = null;
  let activeTourPhotos = [];
  let activeTourIndex = 0;
  let tourTrigger = null;

  const localDate = (date = new Date()) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const today = localDate();
  const money = value => new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'IDR', currencyDisplay: 'code', maximumFractionDigits: 0
  }).format(value);
  const nightsBetween = (start, end) => Math.round(
    (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86400000
  );
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const displayRoomName = name => roomDisplayNames[name] || name;
  const imageUrl = (image, width, quality) => image.startsWith('photo-')
    ? `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=${quality}`
    : image;

  async function api(path, options = {}) {
    const response = await fetch(`${endpoint}/${path}`, {
      ...options,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { Accept: 'application/json', ...(options.headers || {}) }
    });
    let result;
    try {
      result = await response.json();
    } catch (error) {
      if (response.ok) {
        throw new Error('The room service returned an invalid response. Run this site through PHP/Apache instead of VS Code Live Server.');
      }
      throw new Error('Your request could not be processed.');
    }
    if (!response.ok) throw new Error(result.error || 'Your request could not be processed.');
    return result;
  }

  function populateRoomSelect(selected = '') {
    roomSelect.innerHTML = rooms.map(room =>
      `<option value="${escapeHtml(room.name)}"${room.name === selected ? ' selected' : ''}>${escapeHtml(displayRoomName(room.name))}</option>`
    ).join('');
    const searchSelect = document.getElementById('searchRoom');
    const previous = searchSelect.value;
    searchSelect.innerHTML = '<option value="all">All room types</option>' + rooms.map(room =>
      `<option value="${escapeHtml(room.name)}">${escapeHtml(displayRoomName(room.name))}</option>`
    ).join('');
    if (rooms.some(room => room.name === previous)) searchSelect.value = previous;
    else searchSelect.value = 'all';
  }

  function renderTourSlide() {
    if (!activeTourRoom) return;
    const slide = activeTourPhotos[activeTourIndex];
    tourImage.src = imageUrl(slide.image, 1400, 82);
    tourImage.style.objectPosition = slide.objectPosition || 'center';
    tourImage.alt = `Illustrative interior for ${displayRoomName(activeTourRoom.name)}`;
    tourCaption.textContent = slide.caption;
    tourCount.textContent = `${activeTourIndex + 1} / ${activeTourPhotos.length}`;
    tourDots.replaceChildren();
    activeTourPhotos.forEach((photo, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'tour-dot';
      dot.setAttribute('aria-label', `View illustration ${index + 1}`);
      dot.setAttribute('aria-current', index === activeTourIndex ? 'true' : 'false');
      dot.addEventListener('click', () => {
        activeTourIndex = index;
        renderTourSlide();
      });
      tourDots.append(dot);
    });
  }

  function openRoomTour(room, trigger) {
    activeTourRoom = room;
    const primaryImage = roomImages[room.name] || tourPhotos[0].image;
    activeTourPhotos = roomTourPhotos[room.name] || [
      { image: primaryImage, caption: 'Selected room inspiration' },
      ...tourPhotos.filter(photo => photo.image !== primaryImage).slice(0, 2)
    ];
    activeTourIndex = 0;
    tourTrigger = trigger;
    tourTitle.textContent = displayRoomName(room.name);
    tourMeta.replaceChildren();
    const standardDetails = standardRoomDetails[room.name];
    const features = standardDetails
      ? [standardDetails.bed, ...standardRoomInclusions]
      : roomFacilities[room.name] || [];
    const availableCount = Number(room.available);
    [
      `Up to ${Number(room.capacity)} ${Number(room.capacity) === 1 ? 'guest' : 'guests'}`,
      availableCount > 0 ? `${availableCount} ${availableCount === 1 ? 'room' : 'rooms'} available` : 'Fully booked',
      `${money(Number(room.rate))} / night`,
      ...features
    ].forEach(detail => {
      const item = document.createElement('span');
      item.textContent = detail;
      tourMeta.append(item);
    });
    tourBookButton.disabled = Number(room.available) < 1;
    tourBookButton.textContent = Number(room.available) < 1 ? 'Fully booked' : 'Book this room';
    renderTourSlide();
    tourModal.classList.add('open');
    document.body.classList.add('tour-open');
    tourCard.scrollTop = 0;
    tourCloseButton.focus({ preventScroll: true });
  }

  function closeRoomTour() {
    tourModal.classList.remove('open');
    document.body.classList.remove('tour-open');
    if (tourTrigger?.isConnected) tourTrigger.focus({ preventScroll: true });
    tourTrigger = null;
  }

  function renderRooms(filter = 'all', stay = null) {
    const nights = stay ? nightsBetween(stay.checkIn, stay.checkOut) : 0;
    const visibleRooms = rooms.filter(room => filter === 'all' || room.name === filter);
    if (!visibleRooms.length) {
      grid.innerHTML = '<p class="room-empty">No active room types are available.</p>';
      return;
    }
    grid.innerHTML = visibleRooms.map((room, index) => {
      const available = Number(room.available) || 0;
      const image = roomImages[room.name] || roomImages['Superior Double'];
      const standardDetails = standardRoomDetails[room.name];
      const features = standardDetails
        ? [standardDetails.bed, ...standardRoomInclusions]
        : roomFacilities[room.name] || [];
      const availableLabel = available === 1 ? '1 room available' : `${available} rooms available`;
      const soldOut = stay && available < 1;
      return `<article class="room-card${soldOut ? ' sold-out' : ''}" data-room="${escapeHtml(room.name)}">
        <div class="room-photo" role="img" aria-label="Room ${escapeHtml(room.name)}" style="background-image:url('${imageUrl(image, 1000, 80)}')"></div>
        <div class="room-info">
          <h3><button type="button" class="room-title-tour" data-tour="${escapeHtml(room.name)}">${escapeHtml(roomDisplayNames[room.name] || (standardDetails ? room.name : room.name.replace(' Double', '')))}</button></h3>
          <p>${escapeHtml(standardDetails ? standardDetails.description : roomDescriptions[room.name] || room.description)}</p>
          ${features.length ? `<div class="room-features">${features.map(feature => `<span>${escapeHtml(feature)}</span>`).join('')}</div>` : ''}
          <div class="room-meta">
            <span>Up to ${Number(room.capacity)} ${Number(room.capacity) === 1 ? 'guest' : 'guests'} · ${available > 0 ? availableLabel : 'Unavailable'}</span>
            <strong>${money(Number(room.rate))} <small>/ night</small></strong>
            <button type="button" class="tour-trigger" data-tour="${escapeHtml(room.name)}">VIEW TOUR →</button>
          </div>
          ${nights > 0 ? `<p class="stay-price">${nights} night${nights === 1 ? '' : 's'} · total ${money(Number(room.rate) * nights)} per room</p>` : ''}
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('.room-card').forEach((card, index) => {
      card.querySelectorAll('[data-tour]').forEach(button => {
        button.addEventListener('click', () => openRoomTour(visibleRooms[index], button));
      });
    });
  }

  async function loadRooms(checkIn = '', checkOut = '') {
    const query = new URLSearchParams();
    if (checkIn && checkOut) {
      query.set('check_in', checkIn);
      query.set('check_out', checkOut);
    }
    const result = await api(`rooms.php${query.size ? `?${query}` : ''}`);
    if (!Array.isArray(result.rooms)) {
      throw new Error('The room service response did not contain a room list.');
    }
    rooms = result.rooms;
    populateRoomSelect(roomSelect.value);
    return rooms;
  }

  function updateTotal() {
    const checkIn = document.getElementById('checkin').value;
    const checkOut = document.getElementById('checkout').value;
    const count = Number(document.getElementById('roomsCount').value) || 1;
    const guestCount = Number(document.getElementById('guestCount').value) || 1;
    const room = rooms.find(item => item.name === roomSelect.value);
    const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
    document.getElementById('guestCount').setCustomValidity(
      room && guestCount > Number(room.capacity) * count
        ? `The number of guests exceeds the capacity of ${count} ${count === 1 ? 'room' : 'rooms'} (${room.name}).`
        : ''
    );
    document.getElementById('staySummary').textContent = nights > 0
      ? `${nights} night${nights === 1 ? '' : 's'} · ${count} ${count === 1 ? 'room' : 'rooms'}`
      : 'Choose your dates';
    document.getElementById('stayTotal').textContent = nights > 0 && room
      ? money(nights * count * Number(room.rate))
      : '—';
  }

  function openBooking(roomName = '') {
    const selected = roomName || document.getElementById('searchRoom').value;
    if (rooms.some(room => room.name === selected)) roomSelect.value = selected;
    const checkIn = document.getElementById('searchCheckin').value;
    const checkOut = document.getElementById('searchCheckout').value;
    if (checkIn) document.getElementById('checkin').value = checkIn;
    if (checkOut) document.getElementById('checkout').value = checkOut;
    document.getElementById('checkout').min = checkIn || today;
    const guestCount = Number(document.getElementById('searchGuests').value.split(' ')[0]) || 1;
    document.getElementById('guestCount').value = String(guestCount);
    const selectedRoom = rooms.find(room => room.name === roomSelect.value);
    if (selectedRoom) {
      document.getElementById('roomsCount').value = String(Math.min(3, Math.max(1, Math.ceil(guestCount / Number(selectedRoom.capacity)))));
    }
    notice.classList.remove('show');
    modal.classList.add('open');
    updateTotal();
    document.getElementById('guestName').focus();
  }

  ['searchCheckin', 'searchCheckout', 'checkin', 'checkout'].forEach(id => {
    document.getElementById(id).min = today;
  });
  document.getElementById('searchCheckin').addEventListener('change', event => {
    document.getElementById('searchCheckout').min = event.target.value || today;
  });
  document.getElementById('searchForm').addEventListener('submit', async event => {
    event.preventDefault();
    const checkIn = document.getElementById('searchCheckin').value;
    const checkOut = document.getElementById('searchCheckout').value;
    const message = document.getElementById('roomSearchMessage');
    if (nightsBetween(checkIn, checkOut) < 1) {
      document.getElementById('searchCheckout').setCustomValidity('Check-out must be after check-in.');
      document.getElementById('searchCheckout').reportValidity();
      return;
    }
    document.getElementById('searchCheckout').setCustomValidity('');
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'SEARCHING…';
    try {
      await loadRooms(checkIn, checkOut);
      selectedStay = { checkIn, checkOut };
      const choice = document.getElementById('searchRoom').value;
      renderRooms(choice === 'all' ? 'all' : choice, selectedStay);
      document.querySelector('#rooms .section-head p').textContent =
        `Options for ${nightsBetween(checkIn, checkOut)} night${nightsBetween(checkIn, checkOut) === 1 ? '' : 's'} · ${checkIn} to ${checkOut}.`;
      if (message) message.textContent = rooms.some(room => room.available > 0)
        ? 'The latest availability has been loaded.'
        : 'No rooms are available for the selected dates.';
      document.getElementById('rooms').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      if (message) message.textContent = error.message;
    } finally {
      button.disabled = false;
      button.textContent = 'Find rooms';
    }
  });
  document.getElementById('searchRoom').addEventListener('change', () => {
    if (selectedStay) renderRooms(document.getElementById('searchRoom').value, selectedStay);
  });

  ['checkin', 'checkout', 'roomType', 'roomsCount', 'guestCount'].forEach(id => {
    document.getElementById(id).addEventListener('change', updateTotal);
  });
  document.getElementById('checkin').addEventListener('change', event => {
    const checkout = document.getElementById('checkout');
    checkout.min = event.target.value || today;
    if (checkout.value && checkout.value <= event.target.value) checkout.value = '';
    updateTotal();
  });

  document.querySelectorAll('.nav-cta, .hero .button, .experience .button').forEach(link => {
    link.addEventListener('click', event => {
      if (link.getAttribute('href') === '#booking') {
        event.preventDefault();
        openBooking();
      }
    });
  });
  document.querySelectorAll('.close, .close-action').forEach(button => {
    button.addEventListener('click', () => modal.classList.remove('open'));
  });
  modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('open'); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.classList.remove('open'); });

  tourCloseButton.addEventListener('click', closeRoomTour);
  tourModal.addEventListener('click', event => {
    if (event.target === tourModal) closeRoomTour();
  });
  document.getElementById('tourPrev').addEventListener('click', () => {
    activeTourIndex = (activeTourIndex + activeTourPhotos.length - 1) % activeTourPhotos.length;
    renderTourSlide();
  });
  document.getElementById('tourNext').addEventListener('click', () => {
    activeTourIndex = (activeTourIndex + 1) % activeTourPhotos.length;
    renderTourSlide();
  });
  tourBookButton.addEventListener('click', () => {
    if (!activeTourRoom || Number(activeTourRoom.available) < 1) return;
    const roomName = activeTourRoom.name;
    closeRoomTour();
    openBooking(roomName);
  });
  document.addEventListener('keydown', event => {
    if (!tourModal.classList.contains('open')) return;
    if (event.key === 'Escape') closeRoomTour();
    if (event.key === 'ArrowLeft') {
      activeTourIndex = (activeTourIndex + activeTourPhotos.length - 1) % activeTourPhotos.length;
      renderTourSlide();
    }
    if (event.key === 'ArrowRight') {
      activeTourIndex = (activeTourIndex + 1) % activeTourPhotos.length;
      renderTourSlide();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (document.getElementById('companyWebsite').value.trim()) return;
    const checkInDate = document.getElementById('checkin').value;
    const checkOutDate = document.getElementById('checkout').value;
    if (nightsBetween(checkInDate, checkOutDate) < 1) {
      document.getElementById('checkout').setCustomValidity('Check-out must be after check-in.');
      document.getElementById('checkout').reportValidity();
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'SENDING…';
    notice.classList.remove('show');
    try {
      const result = await api('reservations.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guest: document.getElementById('guestName').value.trim(),
          email: document.getElementById('guestEmail').value.trim(),
          phone: document.getElementById('guestPhone').value.trim(),
          room: roomSelect.value,
          rooms: Number(document.getElementById('roomsCount').value),
          guests: Number(document.getElementById('guestCount').value),
          checkInDate,
          checkOutDate,
          website: document.getElementById('companyWebsite').value.trim()
        })
      });
      notice.textContent = `Your booking request ${result.id} has been received and is awaiting confirmation from the property.`;
      notice.classList.add('show');
      form.reset();
      document.getElementById('checkout').min = today;
      updateTotal();
    } catch (error) {
      notice.textContent = error.message || 'Your booking request could not be sent. Please try again.';
      notice.classList.add('show');
    } finally {
      button.disabled = false;
      button.textContent = 'Submit request';
    }
  });

  loadRooms().then(() => renderRooms()).catch(error => {
    grid.innerHTML = `<p class="room-empty">${escapeHtml(error.message)} Refresh the page or contact the property.</p>`;
    document.querySelector('#rooms .section-head p').textContent = 'Rooms are currently unavailable.';
  });
})();
