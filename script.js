(function () {
  // API Configuration
  const API_URL = 'http://localhost:3000/students';
  
  let students = [];
  let selectedId = null;
  let searchQuery = '';

  const tableBody = document.getElementById('student-table-body');
  const emptyState = document.getElementById('empty-search-state');
  const searchInput = document.getElementById('student-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const rosterCountBadge = document.getElementById('roster-count-badge');

  const detailPanel = document.getElementById('student-detail-panel');
  const addPanel = document.getElementById('add-student-panel');
  const headerAddBtn = document.getElementById('header-add-btn');
  const closeFormBtn = document.getElementById('close-form-btn');
  const cancelFormBtn = document.getElementById('cancel-form-btn');

  const addForm = document.getElementById('add-student-form');
  const inputId = document.getElementById('input-student-id');
  const inputFirst = document.getElementById('input-first-name');
  const inputLast = document.getElementById('input-last-name');
  const inputEmail = document.getElementById('input-email');
  const formErrorAlert = document.getElementById('form-error-alert');
  const formErrorText = document.getElementById('form-error-text');

  const successBanner = document.getElementById('success-banner');
  const successBannerText = document.getElementById('success-banner-text');
  const dismissBannerBtn = document.getElementById('dismiss-banner-btn');

  const detailAvatar = document.getElementById('detail-avatar');
  const detailFullName = document.getElementById('detail-full-name');
  const detailIdBadge = document.getElementById('detail-id-badge');
  const detailStudentId = document.getElementById('detail-student-id');
  const detailFirstName = document.getElementById('detail-first-name');
  const detailLastName = document.getElementById('detail-last-name');
  const detailEmail = document.getElementById('detail-email');
  const deactivateBtn = document.getElementById('deactivate-student-btn');
  const detailStatusBadge = document.getElementById('detail-status-badge');

  // ===== FETCH STUDENTS FROM API =====
  async function loadStudents() {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();
      
      if (result.success) {
        students = result.data;
        renderTable();
        
        // If we have students and no selection, select the first one
        if (students.length > 0 && !selectedId) {
          selectedId = students[0].id;
          renderDetail(students[0]);  
          detailPanel.classList.remove('hidden');
        }
      }
    } catch (error) {
      console.error('Failed to load students:', error);
      alert('Cannot connect to backend server. Make sure it is running on http://localhost:3000');
    }
  }

  // getting the first letter of the student's firstname and the last name... 
  function getInitials(first, last) {
    return ((first[0] || '') + (last[0] || '')).toUpperCase();
  }

  //displaying the selected student in the rigth side ...
  function renderDetail(student) {
    if (!student) return;
    detailAvatar.textContent = getInitials(student.firstName, student.lastName);
    detailFullName.textContent = student.firstName + ' ' + student.lastName;
    detailIdBadge.textContent = student.id;
    detailStudentId.textContent = student.id;
    detailFirstName.textContent = student.firstName;
    detailLastName.textContent = student.lastName;
    detailEmail.textContent = student.email;
    detailEmail.href = 'mailto:' + student.email;

    // Update status badge and button
    if (student.active) {
      detailStatusBadge.textContent = 'Active Record';
      detailStatusBadge.className = 'inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm';
      deactivateBtn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">person_off</span><span data-design-text-token="label-lg">Deactivate Student</span>';
      deactivateBtn.className = 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-error text-light-on-error font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-error/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error active:opacity-90';
    } else {
      detailStatusBadge.textContent = 'Inactive Record';
      detailStatusBadge.className = 'inline-flex items-center px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm';
      deactivateBtn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">person_add</span><span data-design-text-token="label-lg">Activate Student</span>';
      deactivateBtn.className = 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-success text-on-success font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-success/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success active:opacity-90';
    }
  }

  function renderTable() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = students.filter(function (s) {
      if (!q) return true;
      return (
        s.id.toLowerCase().includes(q) ||
        s.firstName.toLowerCase().includes(q) ||
        s.lastName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    });

    rosterCountBadge.textContent = students.length + (students.length === 1 ? ' Student' : ' Students');
    tableBody.innerHTML = '';

    if (filtered.length === 0 && q) {
      emptyState.classList.remove('hidden');
      return;
    }
    emptyState.classList.add('hidden');

    if (students.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="4" class="px-6 py-12 text-center"><div class="flex flex-col items-center gap-3"><span class="material-symbols-outlined text-headline-lg text-light-on-surface-variant" aria-hidden="true">person_add</span><div class="flex flex-col gap-1"><p data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">No students yet</p><p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant">Click "Add Student" to register your first student.</p></div></div></td></tr>';
      detailPanel.classList.add('hidden');
      return;
    }

    filtered.forEach(function (student) {
      const isSelected = student.id === selectedId;
      const tr = document.createElement('tr');
      tr.setAttribute('tabindex', '0');
      if (isSelected) {
        tr.setAttribute('aria-selected', 'true');
        tr.className = 'bg-light-secondary-container/50 cursor-pointer transition-colors duration-state-change';
      } else {
        tr.className = 'hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change';
      }

      const nameToken = isSelected ? 'label-lg' : 'body-md';
      const nameClass = isSelected ? 'font-label text-label-lg text-light-on-surface' : 'font-body text-body-md text-light-on-surface';

      tr.innerHTML =
        '<td class="px-4 py-3.5 whitespace-nowrap">' +
          '<span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums ' + (isSelected ? 'text-light-primary' : 'text-light-on-surface-variant') + '">' + escapeHtml(student.id) + '</span>' +
        '</td>' +
        '<td class="px-4 py-3.5 whitespace-nowrap">' +
          '<span data-design-text-token="' + nameToken + '" class="' + nameClass + '">' + escapeHtml(student.firstName) + '</span>' +
        '</td>' +
        '<td class="px-4 py-3.5 whitespace-nowrap">' +
          '<span data-design-text-token="' + nameToken + '" class="' + nameClass + '">' + escapeHtml(student.lastName) + '</span>' +
        '</td>' +
        '<td class="px-4 py-3.5 whitespace-nowrap">' +
          '<span data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant">' + escapeHtml(student.email) + '</span>' +
        '</td>';

      function selectRow() {
        selectedId = student.id;
        showDetailMode();
        renderDetail(student);
        renderTable();
      }

      tr.addEventListener('click', selectRow);
      tr.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRow();
        }
      });

      tableBody.appendChild(tr);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showAddMode() {
    detailPanel.classList.add('hidden');
    addPanel.classList.remove('hidden');
    formErrorAlert.classList.add('hidden');
    if (!inputId.value) {
      const nextNum = 4091 + students.length;
      inputId.placeholder = 'e.g. OAK-' + nextNum;
    }
    inputId.focus();
  }

  function showDetailMode() {
    addPanel.classList.add('hidden');
    if (students.length > 0) {
      detailPanel.classList.remove('hidden');
    }
  }

  headerAddBtn.addEventListener('click', showAddMode);
  closeFormBtn.addEventListener('click', showDetailMode);
  cancelFormBtn.addEventListener('click', function () {
    addForm.reset();
    formErrorAlert.classList.add('hidden');
    showDetailMode();
  });

  dismissBannerBtn.addEventListener('click', function () {
    successBanner.classList.add('hidden');
  });

  searchInput.addEventListener('input', function (e) {
    searchQuery = e.target.value;
    renderTable();
  });

  clearSearchBtn.addEventListener('click', function () {
    searchQuery = '';
    searchInput.value = '';
    renderTable();
    searchInput.focus();
  });

  addForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const idVal = inputId.value.trim();
    const firstVal = inputFirst.value.trim();
    const lastVal = inputLast.value.trim();
    const emailVal = inputEmail.value.trim();

    if (!idVal || !firstVal || !lastVal || !emailVal) {
      formErrorText.textContent = 'Please fill in Student ID, First Name, Last Name, and Email.';
      formErrorAlert.classList.remove('hidden');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      formErrorText.textContent = 'Please enter a valid email address.';
      formErrorAlert.classList.remove('hidden');
      inputEmail.focus();
      return;
    }

    // ===== SEND TO BACKEND API =====
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: idVal,
          firstName: firstVal,
          lastName: lastVal,
          email: emailVal,
          active: true
        })
      });

      const result = await response.json();

      if (!result.success) {
        // Show backend error
        formErrorText.textContent = result.message;
        formErrorAlert.classList.remove('hidden');
        return;
      }

      // Success! Reload students from backend
      await loadStudents();
      
      selectedId = result.data.id;
      searchQuery = '';
      searchInput.value = '';

      addForm.reset();
      formErrorAlert.classList.add('hidden');
      detailPanel.classList.remove('hidden');
      showDetailMode();
      renderDetail(result.data);

      successBannerText.textContent = firstVal + ' ' + lastVal + ' (' + idVal + ') added to directory.';
      successBanner.classList.remove('hidden');
      
    } catch (error) {
      console.error('Error adding student:', error);
      formErrorText.textContent = 'Cannot connect to backend server. Make sure it is running.';
      formErrorAlert.classList.remove('hidden');
    }
  });

  deactivateBtn.addEventListener('click', function () {
    const student = students.find(function (s) {
      return s.id === selectedId;
    });

    if (!student) return;

    // Toggle active status
    student.active = !student.active;
    
    // Update the display
    renderDetail(student);
    renderTable();
    
    // Show success message
    const action = student.active ? 'activated' : 'deactivated';
    successBannerText.textContent = student.firstName + ' ' + student.lastName + ' has been ' + action + '.';
    successBanner.classList.remove('hidden');
  });

  // Initialize the page - Load students from backend
  loadStudents();
})();
