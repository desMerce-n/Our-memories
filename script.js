// 🌸 Flocus-inspired Relationship Memories JS

const memCount = document.getElementById('memCount');
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const fab = document.getElementById('openFormBtn');
const modal = document.getElementById('memoryModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const memoryForm = document.getElementById('memoryForm');
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const storyInput = document.getElementById('story');
const photoInput = document.getElementById('photo');
const whoInput = document.getElementById('who');

const STORAGE_KEY = 'relationship_memories';

// 🧩 Storage Handling
function loadMemories() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveMemories(memories) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
}

// 🧮 Update memory counter
function updateCount(count) {
  memCount.textContent = `${count} Memory${count !== 1 ? 'ies' : ''}`;
}

// 🩷 Toast Notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '80px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'linear-gradient(90deg,#b868c7,#7cd7ea)',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    fontWeight: '600',
    opacity: '0',
    transition: 'opacity 0.3s',
    zIndex: '200'
  });
  document.body.appendChild(toast);

  setTimeout(() => toast.style.opacity = '1', 100);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 1800);
}

// 📝 Render memories
function renderMemories() {
  const memories = loadMemories();
  // Sort newest → oldest
  memories.sort((a, b) => new Date(b.date) - new Date(a.date));

  list.innerHTML = '';
  updateCount(memories.length);

  if (memories.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  memories.forEach((mem, idx) => {
    const card = document.createElement('div');
    card.className = 'memory-card';

    const title = document.createElement('div');
    title.className = 'memory-title';
    title.textContent = mem.title;

    const date = document.createElement('div');
    date.className = 'memory-date';
    date.textContent = mem.date ? (new Date(mem.date)).toLocaleDateString() : '';

    const story = document.createElement('div');
    story.className = 'memory-story';
    story.textContent = mem.story;

    card.appendChild(title);
    card.appendChild(date);
    card.appendChild(story);

    // 👥 Who was involved
    if (mem.who && mem.who.trim()) {
      const whoDiv = document.createElement('div');
      whoDiv.className = 'memory-who';
      whoDiv.textContent = `With: ${mem.who}`;
      card.appendChild(whoDiv);
    }

    // 🖼️ Photo
    if (mem.photo) {
      const img = document.createElement('img');
      img.className = 'memory-photo';
      img.src = mem.photo;
      img.alt = 'Memory photo';
      card.appendChild(img);
    }

    // 🗑️ Delete Button
    const delBtn = document.createElement('button');
    delBtn.textContent = '✕';
    delBtn.className = 'close-btn';
    delBtn.title = 'Delete memory';
    delBtn.style.position = 'absolute';
    delBtn.style.top = '10px';
    delBtn.style.right = '14px';
    delBtn.onclick = () => {
      if (confirm('Delete this memory?')) {
        memories.splice(idx, 1);
        saveMemories(memories);
        renderMemories();
        showToast('🗑️ Memory Deleted');
      }
    };
    card.appendChild(delBtn);

    list.appendChild(card);
  });
}

// 🎀 Modal Handling
function openModal() {
  modal.classList.add('active');
  memoryForm.reset();
}
function closeModal() {
  modal.classList.remove('active');
  memoryForm.reset();
}

// 💾 Save new memory
memoryForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const date = dateInput.value;
  const story = storyInput.value.trim();
  const who = whoInput.value.trim();

  // Photo
  const file = photoInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (evt) {
      saveMemory({ title, date, story, who, photo: evt.target.result });
    };
    reader.readAsDataURL(file);
  } else {
    saveMemory({ title, date, story, who, photo: '' });
  }
});

function saveMemory(mem) {
  const memories = loadMemories();
  memories.unshift(mem);
  saveMemories(memories);
  renderMemories();
  closeModal();
  showToast('💖 Memory Saved!');
}

// 🎈 Event Listeners
fab.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

// 🚀 Initial render
renderMemories();
