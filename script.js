/* ==========================================================================
   VIA Admin Dashboard — Vanilla JavaScript Application
   Vibrant Institute of Academics, Hisar
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'via_admin_portal_vanilla_v1';

  var SECTION_META = {
    overview: {
      title: 'Overview',
      subtitle: 'Academic operations and website content summary for VIA, Hisar'
    },
    students: {
      title: 'Students Manager',
      subtitle: 'Directory, batch assignments, fee tracking, and score highlights'
    },
    courses: {
      title: 'Courses & Fee Manager',
      subtitle: 'Manage course catalog, INR fees, batch timings, and website status'
    },
    director: {
      title: "Director's Message & Profile",
      subtitle: 'Update leadership portrait, headline quote, and welcome message'
    },
    gallery: {
      title: 'Gallery & Selections Manager',
      subtitle: 'Curate campus photography and featured topper results'
    },
    brochure: {
      title: 'Brochure Manager',
      subtitle: 'Upload and manage the live PDF prospectus for website visitors'
    },
    contact: {
      title: 'Contact & Map Settings',
      subtitle: 'Institute phone numbers, Hisar address, and Google Maps link'
    }
  };

  var DEFAULT_IMAGES = {
    director:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqdyPzPympruLziRP1cRSvWZbZaYI1mv1MEKOh6PMcNbjurlO85xDfkPcM4FxBVNTKjgyC6MdpqJrEsbu0BcfgmYgkU3lnVBLKVW0RyqB9fJ7YrgAa9vR7BCZbMdZtaz8M3vXfcSFYf6ZpYeUCZPZ2qspbZqSJ4Zcx-o39W-M5jeGZVJYOyUu_7YYDbR3GHT2kI1GZpoHkDqy3QC01_cbdov8Efihm_reGZuQ4a_KA9lW0U1lfnvkbKrmX',
    campus:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_k_-47Gs2_mxv275EJBbud1qRzd62ENNo2GaH9F7ln8osJcaZZbi3QkZ-Pyxxv2tQ0xPf1q95YNWihW0Hv3qGBiLSZKKqZEXw1NrbYE5sqplXhzXKIFjI4Poq9wuJqArVxMfKmmvlWze12A6p4RL3qUaLmBk0PJ8J6A1gF1LVS_c7CLDDig2Ea3C9BzoT2RWpdaC744PzTdyomxl_mik3ilEOrUM7vdXdA71ZE7rraEsTC2RZYtH4_w',
    lab:
      'https://lh3.googleusercontent.com/aida/ALJJyrD7QVIMImZowe8PGyBMm2Ot-ZJrwUS4xBWQT6hJMHUvNTJsGxdO61IoGApphL2W6RZ9VJQ9NRPow1f6KLoMSQSgqbB-WNzNDGD9-KRvSdmPS_It60w8D4y_UPp-ZwjrsNOH6BKdQ5B65-9X3uBrZQ-f74emE3zJ1P4wlmZbB8IlZU-VilBjCxO3NjThJOSQH9fMIJuBx4K34n1TJguTVBZiMuvuYXFS1ODgkp9eJrESD6PI3Aw',
    event:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNt7MjNFls92ohikqX_pxyYn_GltOahkQWlmJKS68uDj1HCeh313EbbTFlDZ2U3xn-tT-Y_iTqlwI8UkWDPrT71UVvsEdI37qATiRHl26QJWRxvmtgYCumMlu4zbcEvqH5abm8r7FlHLJLD3aWh3_-no28J7-X_GsUuLq8m14U8DcXkORaY5qwo1JE6LBZ8ZYjEq2rO70RG0o4YGDW3wADYRNXzQzqh4b4BWoKLR8BiP9E7uW5OZ5y',
    topperAarav:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkGr2QRYTMEU73M9317h9ktko3ldMkn8BDW4AJXN14J4WJHKckOWNl8-DBBrd_biOozFtmN88a6InjmrLwAqmhFgQgeuKilxfRo55YmNXUAHI8pQ1c-qr1hz-oF2YUS_q4RZk7bT_QhqmGN2SF5ye-6qh7Jf-nJg59m9zNUHncDApR-PZvdcHBQQfY-cADqVX9BdptJzVrQeh89VXAEWSS8OC4Oo2g2pGil2WjC65PiXALtpbZ',
    topperAnanya:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqzb3F2425zoirrYmXcAnmKH8FgwHGEbNZmQDRTipfq_-UYtS5d8BORaTBx3u25_FfLfMo1HT3_lsYF2_9ryLROvrK_X9EAAliPjumw5H9-HarIuLwbCUuGyzcN3cNQ5RiIaQ9d5vI808rm4h5oTAstwOBz5wW-HUIihnQv02eb5b17_mtd4ZpP7_Zctkk5omhyRe_jczp4-1VsQat__gfyYrkPcqqia5wzUZ8G9Gq7slC3wx2JQ',
    topperRohan:
      'https://lh3.googleusercontent.com/aida/ALJJyrBRZT-nAOJ5oBYyxP2E_YzE-KzOkd_-eR3nJpDhMqaPCgAgKbwsx0h99FBx1BBiF-tDlwZP8Kk-qo4-EFfNm65yNHnEU7uiYpHGD6-jrKxFbaV9VZUB9bkSTX9tOjjeuPx6qMpli-fyce_qwtaZ5-RoPMETTX4OWV8oh3497qi_YAflnhQMH1r2eVDLysIh9Ra4idGHt5kZ7HHfIj0WIYVb6mWMRqTQ0h5LuTcjrc0yM_BK-0SS'
  };

  function getDefaultState() {
    return {
      students: [
        {
          id: 'stu-1',
          roll: 'VIA-26-101',
          name: 'Aarav Sharma',
          batch: 'Non-Medical',
          contact: '+91 98120 44102',
          fee: 'Paid',
          score: '99.4%ile JEE Mock'
        },
        {
          id: 'stu-2',
          roll: 'VIA-26-102',
          name: 'Ananya Verma',
          batch: 'Medical',
          contact: '+91 94160 88219',
          fee: 'Paid',
          score: '685 / 720 NEET Test'
        },
        {
          id: 'stu-3',
          roll: 'VIA-26-103',
          name: 'Ishaan Malik',
          batch: 'Classes 5–12 Schooling + Coaching',
          contact: '+91 98960 11204',
          fee: 'Pending',
          score: '96.2% Half-Yearly'
        },
        {
          id: 'stu-4',
          roll: 'VIA-26-104',
          name: 'Diya Sangwan',
          batch: 'Commerce',
          contact: '+91 97281 55390',
          fee: 'Overdue',
          score: '94.8% Accountancy'
        },
        {
          id: 'stu-5',
          roll: 'VIA-26-105',
          name: 'Rohan Bishnoi',
          batch: 'JEE',
          contact: '+91 94662 31094',
          fee: 'Paid',
          score: 'AIR 412 Practice Series'
        },
        {
          id: 'stu-6',
          roll: 'VIA-26-106',
          name: 'Meera Hooda',
          batch: 'CUET',
          contact: '+91 98131 70412',
          fee: 'Paid',
          score: '788 / 800 Mock'
        },
        {
          id: 'stu-7',
          roll: 'VIA-26-107',
          name: 'Kabir Poonia',
          batch: 'Humanities',
          contact: '+91 99911 24501',
          fee: 'Pending',
          score: '95.0% Pol. Science'
        },
        {
          id: 'stu-8',
          roll: 'VIA-26-108',
          name: 'Sanya Gill',
          batch: 'NEET',
          contact: '+91 98124 63018',
          fee: 'Paid',
          score: '672 / 720 Grand Test'
        }
      ],
      courses: [
        {
          id: 1,
          name: 'JEE Main + Advanced Integrated',
          stream: 'Non-Medical / JEE',
          duration: '2 Years',
          fee: 112000,
          timings: '08:00 AM – 01:30 PM',
          published: true
        },
        {
          id: 2,
          name: 'NEET UG Target Batch',
          stream: 'Medical / NEET',
          duration: '1 Year',
          fee: 88000,
          timings: '09:00 AM – 02:30 PM',
          published: true
        },
        {
          id: 3,
          name: 'Class 5–10 Foundation + Schooling',
          stream: 'Foundation (5–10)',
          duration: 'Foundation',
          fee: 48000,
          timings: '03:30 PM – 06:00 PM',
          published: true
        },
        {
          id: 4,
          name: 'Class 11–12 Commerce + CUET',
          stream: 'Commerce',
          duration: '1 Year',
          fee: 54000,
          timings: '04:00 PM – 06:30 PM',
          published: true
        },
        {
          id: 5,
          name: 'CUET Humanities Crash Course',
          stream: 'Humanities',
          duration: '6 Months',
          fee: 24500,
          timings: '04:30 PM – 06:30 PM',
          published: false
        }
      ],
      director: {
        name: 'Dr. Rajeshwar Singh Chauhan',
        title: 'Founder & Academic Director, VIA Hisar',
        quote: "Consistent mentorship and conceptual clarity turn Hisar's ambition into national ranks.",
        message:
          'At Vibrant Institute of Academics, our mission has always been simple: deliver rigorous board-level schooling alongside focused JEE, NEET, and CUET preparation under one roof in Hisar. Every student receives structured doubt-clearing, weekly performance analytics, and personal faculty guidance so parents stay informed at every milestone.',
        portraitUrl: DEFAULT_IMAGES.director,
        status: 'Published'
      },
      gallery: [
        {
          id: 'gal-1',
          title: 'VIA Sector-4 Campus Facade',
          tag: 'Campus',
          img: DEFAULT_IMAGES.campus
        },
        {
          id: 'gal-2',
          title: 'Physics & Chemistry Practical Lab',
          tag: 'Labs',
          img: DEFAULT_IMAGES.lab
        },
        {
          id: 'gal-3',
          title: 'Annual Rankers Felicitation 2026',
          tag: 'Events',
          img: DEFAULT_IMAGES.event
        }
      ],
      toppers: [
        {
          id: 'top-1',
          name: 'Aarav Sharma',
          exam: 'JEE Main',
          badge: '99.4 %ile',
          year: '2026 Batch',
          img: DEFAULT_IMAGES.topperAarav
        },
        {
          id: 'top-2',
          name: 'Ananya Verma',
          exam: 'NEET UG',
          badge: '685 / 720',
          year: '2026 Batch',
          img: DEFAULT_IMAGES.topperAnanya
        },
        {
          id: 'top-3',
          name: 'Rohan Bishnoi',
          exam: 'CBSE Class 12',
          badge: '98.6% Aggregate',
          year: '2026 Batch',
          img: DEFAULT_IMAGES.topperRohan
        }
      ],
      brochure: {
        present: true,
        filename: 'VIA_Hisar_Prospectus_2026-27.pdf',
        uploadDate: '04 Dec 2026',
        fileSize: '4.8 MB',
        downloads: 2840,
        dataUrl: ''
      },
      contact: {
        instituteName: 'Vibrant Institute of Academics (VIA)',
        primaryPhone: '+91 96716 10611',
        secondaryPhone: '+91 99922 10611',
        email: 'contact@vibrantinstitutehisar.com',
        address: '1558, Sec-4, Hisar, Haryana',
        mapUrl: 'https://maps.google.com/?q=1558+Sector+4+Hisar+Haryana'
      },
      updates: [
        {
          id: 'upd-1',
          activity: 'Published JEE Main Session 1 Toppers',
          module: 'Selections',
          status: 'Live',
          date: '09 Dec 2026'
        },
        {
          id: 'upd-2',
          activity: 'Updated NEET Dropper Batch Fee (₹88,000)',
          module: 'Courses & Fees',
          status: 'Live',
          date: '07 Dec 2026'
        },
        {
          id: 'upd-3',
          activity: 'Uploaded VIA Prospectus 2026–27 PDF',
          module: 'Brochure',
          status: 'Live',
          date: '04 Dec 2026'
        },
        {
          id: 'upd-4',
          activity: 'Drafted CUET Humanities Crash Course',
          module: 'Courses & Fees',
          status: 'Draft',
          date: '02 Dec 2026'
        }
      ]
    };
  }

  var state = loadState();
  var activeSection = 'overview';
  var activeGalleryTab = 'photos';
  var pendingGalleryDataUrl = '';
  var pendingTopperDataUrl = '';
  var sessionBrochureBlobUrl = '';
  var toastTimer = null;

  /* ------------------------------------------------------------------------
     Persistence & Helpers
     ------------------------------------------------------------------------ */
  function loadState() {
    var defaults = getDefaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      var parsed = JSON.parse(raw);
      return {
        students: Array.isArray(parsed.students) ? parsed.students : defaults.students,
        courses: Array.isArray(parsed.courses) ? parsed.courses : defaults.courses,
        director: parsed.director ? Object.assign({}, defaults.director, parsed.director) : defaults.director,
        gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
        toppers: Array.isArray(parsed.toppers) ? parsed.toppers : defaults.toppers,
        brochure: parsed.brochure ? Object.assign({}, defaults.brochure, parsed.brochure) : defaults.brochure,
        contact: parsed.contact ? Object.assign({}, defaults.contact, parsed.contact) : defaults.contact,
        updates: Array.isArray(parsed.updates) ? parsed.updates : defaults.updates
      };
    } catch (e) {
      return defaults;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Fallback if uploaded base64 exceeds localStorage quota
      try {
        var slim = Object.assign({}, state, {
          brochure: Object.assign({}, state.brochure, { dataUrl: '' })
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
      } catch (innerErr) {
        // Keep in-memory state working
      }
    }
  }

  function formatTodayDate() {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function logUpdate(activity, moduleName, status) {
    state.updates.unshift({
      id: 'upd-' + Date.now(),
      activity: activity,
      module: moduleName,
      status: status || 'Live',
      date: formatTodayDate()
    });
    if (state.updates.length > 20) {
      state.updates = state.updates.slice(0, 20);
    }
  }

  function showToast(message) {
    var banner = document.getElementById('toast-banner');
    var msgEl = document.getElementById('toast-message');
    if (!banner || !msgEl) return;
    msgEl.textContent = message;
    banner.classList.remove('is-hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3500);
  }

  function hideToast() {
    var banner = document.getElementById('toast-banner');
    if (banner) banner.classList.add('is-hidden');
  }

  function createSamplePdfBlob(filename) {
    var safeTitle = (filename || 'VIA_Hisar_Prospectus_2026-27.pdf').replace(/[()\\]/g, '');
    var content =
      '%PDF-1.4\n' +
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n' +
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n' +
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n' +
      '4 0 obj << /Length 215 >> stream\n' +
      'BT /F1 18 Tf 54 720 Td (Vibrant Institute of Academics - Hisar) Tj\n' +
      '0 -28 Td /F1 12 Tf (Official Prospectus 2026-27: ' + safeTitle + ') Tj\n' +
      '0 -24 Td (Classes 5-12 Schooling + Coaching | JEE | NEET | CUET) Tj\n' +
      '0 -24 Td (1558, Sec-4, Hisar, Haryana | +91 96716 10611) Tj ET\n' +
      'endstream endobj\n' +
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n' +
      'xref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000241 00000 n \n0000000506 00000 n \n' +
      'trailer << /Size 6 /Root 1 0 R >>\nstartxref\n574\n%%EOF';
    return new Blob([content], { type: 'application/pdf' });
  }

  /* ------------------------------------------------------------------------
     Navigation & Sidebar Controls
     ------------------------------------------------------------------------ */
  function switchSection(sectionId) {
    activeSection = sectionId;
    var sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(function (sec) {
      sec.classList.add('is-hidden');
    });
    var target = document.getElementById('section-' + sectionId);
    if (target) {
      target.classList.remove('is-hidden');
    }

    var navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(function (btn) {
      var isTarget = btn.getAttribute('data-nav') === sectionId;
      btn.classList.toggle('is-active', isTarget);
      if (isTarget) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    var meta = SECTION_META[sectionId];
    if (meta) {
      document.getElementById('page-title').textContent = meta.title;
      document.getElementById('page-subtitle').textContent = meta.subtitle;
    }

    toggleMobileSidebar(false);
  }

  function toggleMobileSidebar(open) {
    var rail = document.getElementById('sidebar-rail');
    var backdrop = document.getElementById('sidebar-backdrop');
    if (!rail || !backdrop) return;
    rail.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-hidden', !open);
  }

  /* ------------------------------------------------------------------------
     Module 1: Overview
     ------------------------------------------------------------------------ */
  function renderOverview() {
    var totalStudents = 1474 + state.students.length;
    var monthlyNew = 40 + state.students.length;
    document.getElementById('kpi-students-count').textContent = totalStudents.toLocaleString('en-IN');
    document.getElementById('kpi-students-sub').textContent = '+' + monthlyNew + ' enrolled this month';

    var publishedCourses = state.courses.filter(function (c) { return c.published; }).length;
    var draftCourses = state.courses.length - publishedCourses;
    document.getElementById('kpi-courses-count').textContent = String(13 + state.courses.length);
    document.getElementById('kpi-courses-sub').textContent =
      (11 + publishedCourses) + ' published • ' + (2 + draftCourses) + ' upcoming';

    document.getElementById('kpi-selections-count').textContent = String(139 + state.toppers.length);

    if (state.brochure.present) {
      document.getElementById('kpi-brochure-status').textContent =
        state.brochure.downloads.toLocaleString('en-IN');
      document.getElementById('kpi-brochure-sub').textContent =
        'Live • Updated ' + state.brochure.uploadDate;
    } else {
      document.getElementById('kpi-brochure-status').textContent = 'Not Set';
      document.getElementById('kpi-brochure-sub').textContent = 'No PDF brochure active';
    }

    var updatesTbody = document.getElementById('overview-updates-tbody');
    updatesTbody.innerHTML = state.updates
      .slice(0, 6)
      .map(function (item) {
        var badgeClass = item.status === 'Live' ? 'badge-success' : 'badge-warning';
        return (
          '<tr>' +
          '<td class="cell-primary">' + escapeHtml(item.activity) + '</td>' +
          '<td class="cell-secondary">' + escapeHtml(item.module) + '</td>' +
          '<td><span class="badge ' + badgeClass + '">' + escapeHtml(item.status) + '</span></td>' +
          '<td class="cell-secondary text-right tabular-nums">' + escapeHtml(item.date) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    var enrollTbody = document.getElementById('overview-enrollments-tbody');
    enrollTbody.innerHTML = state.students
      .slice(0, 4)
      .map(function (stu) {
        return (
          '<tr>' +
          '<td class="cell-primary">' + escapeHtml(stu.name) + '</td>' +
          '<td class="cell-secondary">' + escapeHtml(stu.batch) + '</td>' +
          '<td class="text-right">' + feeBadgeHtml(stu.fee) + '</td>' +
          '</tr>'
        );
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Module 2: Students Manager
     ------------------------------------------------------------------------ */
  function feeBadgeHtml(status) {
    var cls = 'badge-danger';
    if (status === 'Paid') cls = 'badge-success';
    else if (status === 'Pending') cls = 'badge-warning';
    return '<span class="badge ' + cls + '">' + escapeHtml(status) + '</span>';
  }

  function renderStudents() {
    var query = (document.getElementById('student-search').value || '').trim().toLowerCase();
    var batchFilter = document.getElementById('student-batch-filter').value;
    var feeFilter = document.getElementById('student-fee-filter').value;
    var tbody = document.getElementById('students-tbody');

    var filtered = state.students.filter(function (stu) {
      var matchesQuery =
        !query ||
        stu.name.toLowerCase().indexOf(query) !== -1 ||
        stu.roll.toLowerCase().indexOf(query) !== -1;
      var matchesBatch = batchFilter === 'all' || stu.batch === batchFilter;
      var matchesFee = feeFilter === 'all' || stu.fee === feeFilter;
      return matchesQuery && matchesBatch && matchesFee;
    });

    if (filtered.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="7" class="table-empty-cell">' +
        '<div class="empty-state">' +
        '<p>No students match the selected filters.</p>' +
        '<button type="button" id="clear-student-filters-btn" class="btn btn-outline">Clear Filters</button>' +
        '</div></td></tr>';
      var clearBtn = document.getElementById('clear-student-filters-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          document.getElementById('student-search').value = '';
          document.getElementById('student-batch-filter').value = 'all';
          document.getElementById('student-fee-filter').value = 'all';
          renderStudents();
        });
      }
      return;
    }

    tbody.innerHTML = filtered
      .map(function (stu) {
        return (
          '<tr>' +
          '<td class="cell-secondary mono tabular-nums">' + escapeHtml(stu.roll) + '</td>' +
          '<td class="cell-primary">' + escapeHtml(stu.name) + '</td>' +
          '<td class="cell-secondary">' + escapeHtml(stu.batch) + '</td>' +
          '<td class="cell-text tabular-nums">' + escapeHtml(stu.contact) + '</td>' +
          '<td>' + feeBadgeHtml(stu.fee) + '</td>' +
          '<td class="cell-text">' + escapeHtml(stu.score || '—') + '</td>' +
          '<td class="text-right">' +
          '<div class="action-links">' +
          '<button type="button" class="action-link" data-edit-student="' + escapeHtml(stu.id) + '">Edit</button>' +
          '<button type="button" class="action-link action-link-danger" data-delete-student="' + escapeHtml(stu.id) + '">Delete</button>' +
          '</div></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function openStudentDrawer(studentId) {
    var backdrop = document.getElementById('student-drawer-backdrop');
    var deleteBtn = document.getElementById('drawer-delete-btn');
    var form = document.getElementById('student-form');
    var existing = null;

    if (studentId) {
      existing = state.students.find(function (s) { return s.id === studentId; }) || null;
    }

    if (existing) {
      document.getElementById('drawer-title').textContent = 'Edit Student';
      document.getElementById('edit-student-id').value = existing.id;
      document.getElementById('stu-name').value = existing.name;
      document.getElementById('stu-roll').value = existing.roll;
      document.getElementById('stu-batch').value = existing.batch;
      document.getElementById('stu-contact').value = existing.contact;
      document.getElementById('stu-fee').value = existing.fee;
      document.getElementById('stu-score').value = existing.score;
      deleteBtn.classList.remove('is-hidden');
    } else {
      form.reset();
      document.getElementById('drawer-title').textContent = 'Add Student';
      document.getElementById('edit-student-id').value = '';
      document.getElementById('stu-roll').value = 'VIA-26-' + (101 + state.students.length);
      deleteBtn.classList.add('is-hidden');
    }

    backdrop.classList.remove('is-hidden');
    document.getElementById('stu-name').focus();
  }

  function closeStudentDrawer() {
    document.getElementById('student-drawer-backdrop').classList.add('is-hidden');
  }

  function handleSaveStudent(e) {
    e.preventDefault();
    var editId = document.getElementById('edit-student-id').value;
    var record = {
      id: editId || 'stu-' + Date.now(),
      name: document.getElementById('stu-name').value.trim(),
      roll: document.getElementById('stu-roll').value.trim(),
      batch: document.getElementById('stu-batch').value,
      contact: document.getElementById('stu-contact').value.trim(),
      fee: document.getElementById('stu-fee').value,
      score: document.getElementById('stu-score').value.trim()
    };

    if (editId) {
      state.students = state.students.map(function (s) {
        return s.id === editId ? record : s;
      });
      showToast('Updated student record for ' + record.name);
    } else {
      state.students.unshift(record);
      showToast('Added ' + record.name + ' to Students Directory');
    }

    saveState();
    closeStudentDrawer();
    renderStudents();
    renderOverview();
  }

  function deleteStudentById(id) {
    var target = state.students.find(function (s) { return s.id === id; });
    if (!target) return;
    state.students = state.students.filter(function (s) { return s.id !== id; });
    saveState();
    closeStudentDrawer();
    renderStudents();
    renderOverview();
    showToast('Removed ' + target.name + ' from Students Directory');
  }

  /* ------------------------------------------------------------------------
     Module 3: Courses & Fee Manager
     ------------------------------------------------------------------------ */
  function renderCourses() {
    var tbody = document.getElementById('courses-tbody');
    var editingId = document.getElementById('course-edit-id').value;

    if (state.courses.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" class="table-empty-cell">' +
        '<div class="empty-state"><p>No courses added yet. Create a course using the form.</p></div>' +
        '</td></tr>';
      return;
    }

    tbody.innerHTML = state.courses
      .map(function (course) {
        var rowClass = String(course.id) === editingId ? 'row-selected' : '';
        var statusCls = course.published ? 'badge-success' : 'badge-warning';
        var statusTxt = course.published ? 'Published' : 'Draft';
        return (
          '<tr class="' + rowClass + '">' +
          '<td><p class="cell-primary">' + escapeHtml(course.name) + '</p>' +
          '<p class="cell-secondary tabular-nums">' + escapeHtml(course.timings) + '</p></td>' +
          '<td class="cell-secondary">' + escapeHtml(course.stream) + '</td>' +
          '<td class="cell-text tabular-nums">' + escapeHtml(course.duration) + '</td>' +
          '<td class="cell-primary tabular-nums">₹' + Number(course.fee).toLocaleString('en-IN') + '</td>' +
          '<td><button type="button" class="badge badge-button ' + statusCls + '" data-toggle-course="' + course.id + '" title="Toggle publish status">' + statusTxt + '</button></td>' +
          '<td class="text-right">' +
          '<div class="action-links">' +
          '<button type="button" class="action-link" data-edit-course="' + course.id + '">Edit</button>' +
          '<button type="button" class="action-link action-link-danger" data-delete-course="' + course.id + '">Delete</button>' +
          '</div></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function resetCourseForm(focusName) {
    document.getElementById('course-edit-id').value = '';
    document.getElementById('course-form').reset();
    document.getElementById('course-published').checked = true;
    document.getElementById('course-form-title').textContent = 'Add / Edit Course';
    document.getElementById('course-delete-btn').classList.add('is-hidden');
    renderCourses();
    if (focusName) {
      document.getElementById('course-name').focus();
    }
  }

  function editCourseById(id) {
    var course = state.courses.find(function (c) { return c.id === id; });
    if (!course) return;
    document.getElementById('course-edit-id').value = String(course.id);
    document.getElementById('course-name').value = course.name;
    document.getElementById('course-stream').value = course.stream;
    document.getElementById('course-duration').value = course.duration;
    document.getElementById('course-fee').value = String(course.fee);
    document.getElementById('course-timings').value = course.timings;
    document.getElementById('course-published').checked = !!course.published;
    document.getElementById('course-form-title').textContent = 'Edit Course';
    document.getElementById('course-delete-btn').classList.remove('is-hidden');
    renderCourses();
    document.getElementById('course-name').focus();
  }

  function handleSaveCourse(e) {
    e.preventDefault();
    var editIdStr = document.getElementById('course-edit-id').value;
    var editId = editIdStr ? Number(editIdStr) : null;
    var item = {
      id: editId || Date.now(),
      name: document.getElementById('course-name').value.trim(),
      stream: document.getElementById('course-stream').value,
      duration: document.getElementById('course-duration').value,
      fee: parseInt(document.getElementById('course-fee').value, 10) || 0,
      timings: document.getElementById('course-timings').value.trim(),
      published: document.getElementById('course-published').checked
    };

    if (editId !== null) {
      state.courses = state.courses.map(function (c) {
        return c.id === editId ? item : c;
      });
      logUpdate(
        'Updated ' + item.name + ' (₹' + item.fee.toLocaleString('en-IN') + ')',
        'Courses & Fees',
        item.published ? 'Live' : 'Draft'
      );
      showToast('Updated course "' + item.name + '"');
    } else {
      state.courses.unshift(item);
      logUpdate(
        'Added ' + item.name + ' (₹' + item.fee.toLocaleString('en-IN') + ')',
        'Courses & Fees',
        item.published ? 'Live' : 'Draft'
      );
      showToast('Added course "' + item.name + '"');
    }

    saveState();
    resetCourseForm(false);
    renderOverview();
  }

  function toggleCourseStatus(id) {
    var target = state.courses.find(function (c) { return c.id === id; });
    if (!target) return;
    target.published = !target.published;
    logUpdate(
      (target.published ? 'Published: ' : 'Moved to draft: ') + target.name,
      'Courses & Fees',
      target.published ? 'Live' : 'Draft'
    );
    saveState();
    renderCourses();
    renderOverview();
    showToast(target.name + (target.published ? ' published to website' : ' moved to draft'));
  }

  function deleteCourseById(id) {
    var target = state.courses.find(function (c) { return c.id === id; });
    if (!target) return;
    state.courses = state.courses.filter(function (c) { return c.id !== id; });
    logUpdate('Deleted course: ' + target.name, 'Courses & Fees', 'Draft');
    saveState();
    resetCourseForm(false);
    renderOverview();
    showToast('Deleted course "' + target.name + '"');
  }

  /* ------------------------------------------------------------------------
     Module 4: Director's Message & Profile
     ------------------------------------------------------------------------ */
  function renderDirector() {
    var img = document.getElementById('director-preview-img');
    var fallback = document.getElementById('director-portrait-fallback');
    img.onload = function () {
      img.classList.remove('is-hidden');
      fallback.classList.add('is-hidden');
    };
    img.onerror = function () {
      img.classList.add('is-hidden');
      fallback.classList.remove('is-hidden');
    };
    img.src = state.director.portraitUrl || '';
    if (!state.director.portraitUrl) {
      img.classList.add('is-hidden');
      fallback.classList.remove('is-hidden');
    }

    document.getElementById('director-name').value = state.director.name;
    document.getElementById('director-title').value = state.director.title;
    document.getElementById('director-quote').value = state.director.quote;
    document.getElementById('director-message').value = state.director.message;
  }

  function saveDirectorProfile(status) {
    state.director.name = document.getElementById('director-name').value.trim();
    state.director.title = document.getElementById('director-title').value.trim();
    state.director.quote = document.getElementById('director-quote').value.trim();
    state.director.message = document.getElementById('director-message').value.trim();
    state.director.status = status;

    logUpdate(
      status === 'Published'
        ? "Published Director's Message & Profile"
        : "Saved Director's Message draft",
      'Director Profile',
      status === 'Published' ? 'Live' : 'Draft'
    );
    saveState();
    renderOverview();
    showToast(
      status === 'Published'
        ? "Director's Message & Profile published to vibrantinstitutehisar.com"
        : "Director's Message saved as draft"
    );
  }

  /* ------------------------------------------------------------------------
     Module 5: Gallery & Selections Manager
     ------------------------------------------------------------------------ */
  function switchGalleryTab(tab) {
    activeGalleryTab = tab;
    var photosPanel = document.getElementById('panel-gallery-photos');
    var toppersPanel = document.getElementById('panel-gallery-toppers');
    var btnPhotos = document.getElementById('tab-btn-photos');
    var btnToppers = document.getElementById('tab-btn-toppers');

    var isPhotos = tab === 'photos';
    photosPanel.classList.toggle('is-hidden', !isPhotos);
    toppersPanel.classList.toggle('is-hidden', isPhotos);
    btnPhotos.classList.toggle('is-active', isPhotos);
    btnToppers.classList.toggle('is-active', !isPhotos);
    btnPhotos.setAttribute('aria-selected', String(isPhotos));
    btnToppers.setAttribute('aria-selected', String(!isPhotos));
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (state.gallery.length === 0) {
      grid.innerHTML =
        '<div class="card table-empty-cell"><p class="helper-text">No campus photos yet. Add a photo above.</p></div>';
      return;
    }

    grid.innerHTML = state.gallery
      .map(function (item, idx) {
        return (
          '<article class="card media-card">' +
          '<div>' +
          '<div class="media-image-box">' +
          '<img src="' + escapeHtml(item.img) + '" alt="' + escapeHtml(item.title) + '" referrerpolicy="no-referrer" />' +
          '</div>' +
          '<div class="media-card-body">' +
          '<span class="badge badge-success" style="align-self:flex-start">' + escapeHtml(item.tag) + '</span>' +
          '<h4 class="card-title">' + escapeHtml(item.title) + '</h4>' +
          '</div></div>' +
          '<footer class="media-card-footer">' +
          '<div class="reorder-group">' +
          '<button type="button" class="icon-btn" data-move-gallery="' + idx + '" data-dir="-1" ' + (idx === 0 ? 'disabled' : '') + ' aria-label="Move photo left">' +
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12" stroke-linecap="round"/><polyline points="12 19 5 12 12 5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<button type="button" class="icon-btn" data-move-gallery="' + idx + '" data-dir="1" ' + (idx === state.gallery.length - 1 ? 'disabled' : '') + ' aria-label="Move photo right">' +
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" stroke-linecap="round"/><polyline points="12 5 19 12 12 19" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '</div>' +
          '<button type="button" class="btn-text-danger" data-delete-gallery="' + escapeHtml(item.id) + '">Delete</button>' +
          '</footer>' +
          '</article>'
        );
      })
      .join('');
  }

  function handleAddGallery(e) {
    e.preventDefault();
    var title = document.getElementById('gallery-caption').value.trim();
    var tag = document.getElementById('gallery-tag').value;
    var urlInput = document.getElementById('gallery-url').value.trim();
    var imgSrc = pendingGalleryDataUrl || urlInput || DEFAULT_IMAGES.campus;

    state.gallery.unshift({
      id: 'gal-' + Date.now(),
      title: title,
      tag: tag,
      img: imgSrc
    });

    logUpdate('Added gallery photo: ' + title, 'Gallery', 'Live');
    saveState();
    e.target.reset();
    pendingGalleryDataUrl = '';
    document.getElementById('gallery-file-label').textContent = 'Choose File';
    document.getElementById('gallery-live-preview').classList.add('is-hidden');
    renderGallery();
    showToast('Added "' + title + '" to Campus Gallery');
  }

  function renderToppers() {
    var grid = document.getElementById('toppers-grid');
    if (state.toppers.length === 0) {
      grid.innerHTML =
        '<div class="card table-empty-cell"><p class="helper-text">No toppers published yet. Add a student selection above.</p></div>';
      return;
    }

    grid.innerHTML = state.toppers
      .map(function (topper) {
        return (
          '<article class="card topper-card">' +
          '<div class="topper-card-main">' +
          '<img class="topper-avatar" src="' + escapeHtml(topper.img) + '" alt="' + escapeHtml(topper.name) + '" referrerpolicy="no-referrer" />' +
          '<div class="topper-info">' +
          '<h4 class="card-title">' + escapeHtml(topper.name) + '</h4>' +
          '<p class="topper-exam-meta">' + escapeHtml(topper.exam) + ' • <span class="tabular-nums">' + escapeHtml(topper.year) + '</span></p>' +
          '<span class="badge badge-warning" style="align-self:flex-start">' + escapeHtml(topper.badge) + '</span>' +
          '</div>' +
          '</div>' +
          '<footer class="topper-card-footer">' +
          '<button type="button" class="action-link" data-edit-topper="' + escapeHtml(topper.id) + '">Edit</button>' +
          '<button type="button" class="btn-text-danger" data-delete-topper="' + escapeHtml(topper.id) + '">Remove</button>' +
          '</footer>' +
          '</article>'
        );
      })
      .join('');
  }

  function resetTopperForm() {
    document.getElementById('topper-edit-id').value = '';
    document.getElementById('topper-form').reset();
    document.getElementById('topper-year').value = '2026 Batch';
    document.getElementById('topper-file-label').textContent = 'Choose File';
    document.getElementById('topper-submit-btn').textContent = 'Add Topper';
    document.getElementById('topper-cancel-btn').classList.add('is-hidden');
    pendingTopperDataUrl = '';
  }

  function editTopperById(id) {
    var topper = state.toppers.find(function (t) { return t.id === id; });
    if (!topper) return;
    document.getElementById('topper-edit-id').value = topper.id;
    document.getElementById('topper-name').value = topper.name;
    document.getElementById('topper-exam').value = topper.exam;
    document.getElementById('topper-badge').value = topper.badge;
    document.getElementById('topper-year').value = topper.year;
    pendingTopperDataUrl = topper.img;
    document.getElementById('topper-file-label').textContent = 'Keep / Replace';
    document.getElementById('topper-submit-btn').textContent = 'Save Topper';
    document.getElementById('topper-cancel-btn').classList.remove('is-hidden');
    document.getElementById('topper-name').focus();
  }

  function handleSaveTopper(e) {
    e.preventDefault();
    var editId = document.getElementById('topper-edit-id').value;
    var name = document.getElementById('topper-name').value.trim();
    var exam = document.getElementById('topper-exam').value.trim();
    var badge = document.getElementById('topper-badge').value.trim();
    var year = document.getElementById('topper-year').value.trim();

    if (editId) {
      state.toppers = state.toppers.map(function (t) {
        if (t.id !== editId) return t;
        return {
          id: editId,
          name: name,
          exam: exam,
          badge: badge,
          year: year,
          img: pendingTopperDataUrl || t.img
        };
      });
      logUpdate('Updated topper ' + name + ' (' + exam + ' ' + badge + ')', 'Selections', 'Live');
      showToast('Updated topper ' + name);
    } else {
      state.toppers.unshift({
        id: 'top-' + Date.now(),
        name: name,
        exam: exam,
        badge: badge,
        year: year,
        img: pendingTopperDataUrl || DEFAULT_IMAGES.topperAarav
      });
      logUpdate('Published topper ' + name + ' (' + exam + ' ' + badge + ')', 'Selections', 'Live');
      showToast('Published topper ' + name + ' to Selections');
    }

    saveState();
    resetTopperForm();
    renderToppers();
    renderOverview();
  }

  /* ------------------------------------------------------------------------
     Module 6: Brochure Manager
     ------------------------------------------------------------------------ */
  function renderBrochure() {
    var nameEl = document.getElementById('brochure-filename');
    var subEl = document.getElementById('brochure-subtitle');
    var badgeEl = document.getElementById('brochure-status-badge');
    var dateEl = document.getElementById('brochure-date');
    var sizeEl = document.getElementById('brochure-size');
    var downloadsEl = document.getElementById('brochure-downloads');
    var dlBtn = document.getElementById('brochure-download-btn');
    var copyBtn = document.getElementById('brochure-copy-btn');
    var removeBtn = document.getElementById('brochure-remove-btn');

    if (state.brochure.present) {
      nameEl.textContent = state.brochure.filename;
      subEl.textContent = 'Active website download file';
      badgeEl.textContent = 'Live';
      badgeEl.className = 'badge badge-success';
      dateEl.textContent = state.brochure.uploadDate;
      sizeEl.textContent = state.brochure.fileSize;
      downloadsEl.textContent = state.brochure.downloads.toLocaleString('en-IN');
      dlBtn.disabled = false;
      copyBtn.disabled = false;
      removeBtn.classList.remove('is-hidden');
    } else {
      nameEl.textContent = 'No brochure uploaded';
      subEl.textContent = 'Upload a PDF file to enable website downloads';
      badgeEl.textContent = 'Missing';
      badgeEl.className = 'badge badge-warning';
      dateEl.textContent = '—';
      sizeEl.textContent = '—';
      downloadsEl.textContent = '0';
      dlBtn.disabled = true;
      copyBtn.disabled = true;
      removeBtn.classList.add('is-hidden');
    }
  }

  function handleBrochureFile(file) {
    if (!file) return;
    var sizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1) + ' MB';
    var today = formatTodayDate();

    if (sessionBrochureBlobUrl) {
      URL.revokeObjectURL(sessionBrochureBlobUrl);
    }
    sessionBrochureBlobUrl = URL.createObjectURL(file);

    state.brochure.present = true;
    state.brochure.filename = file.name;
    state.brochure.fileSize = sizeMb;
    state.brochure.uploadDate = today;

    if (file.size <= 2 * 1024 * 1024) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        if (typeof ev.target.result === 'string') {
          state.brochure.dataUrl = ev.target.result;
          saveState();
        }
      };
      reader.readAsDataURL(file);
    } else {
      state.brochure.dataUrl = '';
    }

    logUpdate('Uploaded ' + file.name, 'Brochure', 'Live');
    saveState();
    renderBrochure();
    renderOverview();
    showToast('Uploaded ' + file.name + ' as live prospectus');
  }

  function downloadActiveBrochure() {
    if (!state.brochure.present) return;
    var anchor = document.createElement('a');
    var tempUrl = '';

    if (sessionBrochureBlobUrl) {
      anchor.href = sessionBrochureBlobUrl;
    } else if (state.brochure.dataUrl) {
      anchor.href = state.brochure.dataUrl;
    } else {
      tempUrl = URL.createObjectURL(createSamplePdfBlob(state.brochure.filename));
      anchor.href = tempUrl;
    }

    anchor.download = state.brochure.filename || 'VIA_Hisar_Prospectus.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    if (tempUrl) {
      setTimeout(function () {
        URL.revokeObjectURL(tempUrl);
      }, 1500);
    }

    state.brochure.downloads += 1;
    saveState();
    renderBrochure();
    renderOverview();
    showToast('Downloading ' + state.brochure.filename);
  }

  /* ------------------------------------------------------------------------
     Module 7: Contact & Map Settings
     ------------------------------------------------------------------------ */
  function renderContactForm() {
    document.getElementById('contact-name').value = state.contact.instituteName;
    document.getElementById('contact-phone-1').value = state.contact.primaryPhone;
    document.getElementById('contact-phone-2').value = state.contact.secondaryPhone;
    document.getElementById('contact-email').value = state.contact.email;
    document.getElementById('contact-address').value = state.contact.address;
    document.getElementById('contact-map-url').value = state.contact.mapUrl;
    updateContactPreview();
  }

  function updateContactPreview() {
    var name = document.getElementById('contact-name').value.trim() || state.contact.instituteName;
    var p1 = document.getElementById('contact-phone-1').value.trim();
    var p2 = document.getElementById('contact-phone-2').value.trim();
    var email = document.getElementById('contact-email').value.trim();
    var address = document.getElementById('contact-address').value.trim() || state.contact.address;
    var mapUrl = document.getElementById('contact-map-url').value.trim() || state.contact.mapUrl;

    document.getElementById('preview-institute-name').textContent = name;
    document.getElementById('preview-address').textContent = address;
    document.getElementById('preview-phones').textContent = p2 ? p1 + ' • ' + p2 : p1;
    document.getElementById('preview-email').textContent = email;

    var linkEl = document.getElementById('map-preview-link');
    var anchorEl = document.getElementById('preview-map-anchor');
    linkEl.href = mapUrl || '#';
    anchorEl.href = mapUrl || '#';

    var iframe = document.getElementById('map-embed-iframe');
    var overlay = document.getElementById('map-pin-overlay');
    if (mapUrl && (mapUrl.indexOf('/embed') !== -1 || mapUrl.indexOf('output=embed') !== -1)) {
      iframe.src = mapUrl;
      iframe.classList.remove('is-hidden');
      overlay.classList.add('is-hidden');
    } else {
      iframe.classList.add('is-hidden');
      iframe.removeAttribute('src');
      overlay.classList.remove('is-hidden');
    }
  }

  function handleSaveContact(e) {
    e.preventDefault();
    state.contact = {
      instituteName: document.getElementById('contact-name').value.trim(),
      primaryPhone: document.getElementById('contact-phone-1').value.trim(),
      secondaryPhone: document.getElementById('contact-phone-2').value.trim(),
      email: document.getElementById('contact-email').value.trim(),
      address: document.getElementById('contact-address').value.trim(),
      mapUrl: document.getElementById('contact-map-url').value.trim()
    };
    logUpdate('Updated Campus Contact & Map settings', 'Contact & Map', 'Live');
    saveState();
    updateContactPreview();
    renderOverview();
    showToast('Contact & Map settings published to vibrantinstitutehisar.com');
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-nav');
        if (target) switchSection(target);
      });
    });

    // Quick jump links & buttons
    document.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-jump');
        if (target) switchSection(target);
      });
    });

    document.getElementById('quick-enroll-btn').addEventListener('click', function () {
      switchSection('students');
      openStudentDrawer(null);
    });

    document.getElementById('quick-topper-btn').addEventListener('click', function () {
      switchSection('gallery');
      switchGalleryTab('toppers');
    });

    // Mobile sidebar drawer
    document.getElementById('sidebar-open-btn').addEventListener('click', function () {
      toggleMobileSidebar(true);
    });
    document.getElementById('sidebar-close-btn').addEventListener('click', function () {
      toggleMobileSidebar(false);
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', function () {
      toggleMobileSidebar(false);
    });

    // Header publish & toast close
    document.getElementById('publish-site-btn').addEventListener('click', function () {
      showToast('All pending CMS changes synced to vibrantinstitutehisar.com');
    });
    document.getElementById('toast-close-btn').addEventListener('click', hideToast);

    // Reset Sample Data (two-step inline confirmation)
    var resetTrigger = document.getElementById('reset-trigger-btn');
    var resetConfirmRow = document.getElementById('reset-confirm-row');
    resetTrigger.addEventListener('click', function () {
      resetTrigger.classList.add('is-hidden');
      resetConfirmRow.classList.remove('is-hidden');
    });
    document.getElementById('reset-cancel-btn').addEventListener('click', function () {
      resetConfirmRow.classList.add('is-hidden');
      resetTrigger.classList.remove('is-hidden');
    });
    document.getElementById('reset-confirm-btn').addEventListener('click', function () {
      if (sessionBrochureBlobUrl) {
        URL.revokeObjectURL(sessionBrochureBlobUrl);
        sessionBrochureBlobUrl = '';
      }
      state = getDefaultState();
      saveState();
      renderAll();
      resetConfirmRow.classList.add('is-hidden');
      resetTrigger.classList.remove('is-hidden');
      showToast('Sample data restored for Vibrant Institute of Academics, Hisar');
    });

    // Students manager
    document.getElementById('add-student-btn').addEventListener('click', function () {
      openStudentDrawer(null);
    });
    document.getElementById('student-search').addEventListener('input', renderStudents);
    document.getElementById('student-batch-filter').addEventListener('change', renderStudents);
    document.getElementById('student-fee-filter').addEventListener('change', renderStudents);
    document.getElementById('student-form').addEventListener('submit', handleSaveStudent);
    document.getElementById('drawer-close-btn').addEventListener('click', closeStudentDrawer);
    document.getElementById('drawer-cancel-btn').addEventListener('click', closeStudentDrawer);
    document.getElementById('student-drawer-backdrop').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closeStudentDrawer();
    });
    document.getElementById('drawer-delete-btn').addEventListener('click', function () {
      var id = document.getElementById('edit-student-id').value;
      if (id) deleteStudentById(id);
    });
    document.getElementById('students-tbody').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-student]');
      if (editBtn) {
        openStudentDrawer(editBtn.getAttribute('data-edit-student'));
        return;
      }
      var delBtn = e.target.closest('[data-delete-student]');
      if (delBtn) {
        deleteStudentById(delBtn.getAttribute('data-delete-student'));
      }
    });

    // Courses manager
    document.getElementById('new-course-btn').addEventListener('click', function () {
      resetCourseForm(true);
    });
    document.getElementById('course-clear-btn').addEventListener('click', function () {
      resetCourseForm(false);
    });
    document.getElementById('course-delete-btn').addEventListener('click', function () {
      var idStr = document.getElementById('course-edit-id').value;
      if (idStr) deleteCourseById(Number(idStr));
    });
    document.getElementById('course-form').addEventListener('submit', handleSaveCourse);
    document.getElementById('courses-tbody').addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('[data-toggle-course]');
      if (toggleBtn) {
        toggleCourseStatus(Number(toggleBtn.getAttribute('data-toggle-course')));
        return;
      }
      var editBtn = e.target.closest('[data-edit-course]');
      if (editBtn) {
        editCourseById(Number(editBtn.getAttribute('data-edit-course')));
        return;
      }
      var delBtn = e.target.closest('[data-delete-course]');
      if (delBtn) {
        deleteCourseById(Number(delBtn.getAttribute('data-delete-course')));
      }
    });

    // Director section
    document.getElementById('director-portrait-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        if (typeof ev.target.result === 'string') {
          state.director.portraitUrl = ev.target.result;
          saveState();
          renderDirector();
          showToast('Director portrait preview updated');
        }
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });
    document.getElementById('director-draft-btn').addEventListener('click', function () {
      saveDirectorProfile('Draft');
    });
    document.getElementById('director-form').addEventListener('submit', function (e) {
      e.preventDefault();
      saveDirectorProfile('Published');
    });

    // Gallery & Toppers
    document.getElementById('tab-btn-photos').addEventListener('click', function () {
      switchGalleryTab('photos');
    });
    document.getElementById('tab-btn-toppers').addEventListener('click', function () {
      switchGalleryTab('toppers');
    });
    document.getElementById('gallery-file-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      document.getElementById('gallery-file-label').textContent = file.name;
      var reader = new FileReader();
      reader.onload = function (ev) {
        if (typeof ev.target.result === 'string') {
          pendingGalleryDataUrl = ev.target.result;
          document.getElementById('gallery-live-preview-img').src = pendingGalleryDataUrl;
          document.getElementById('gallery-live-preview').classList.remove('is-hidden');
        }
      };
      reader.readAsDataURL(file);
    });
    document.getElementById('gallery-url').addEventListener('input', function (e) {
      var val = e.target.value.trim();
      if (val && !pendingGalleryDataUrl) {
        document.getElementById('gallery-live-preview-img').src = val;
        document.getElementById('gallery-live-preview').classList.remove('is-hidden');
      } else if (!val && !pendingGalleryDataUrl) {
        document.getElementById('gallery-live-preview').classList.add('is-hidden');
      }
    });
    document.getElementById('gallery-form').addEventListener('submit', handleAddGallery);
    document.getElementById('gallery-grid').addEventListener('click', function (e) {
      var moveBtn = e.target.closest('[data-move-gallery]');
      if (moveBtn) {
        var idx = Number(moveBtn.getAttribute('data-move-gallery'));
        var dir = Number(moveBtn.getAttribute('data-dir'));
        var target = idx + dir;
        if (target >= 0 && target < state.gallery.length) {
          var tmp = state.gallery[idx];
          state.gallery[idx] = state.gallery[target];
          state.gallery[target] = tmp;
          saveState();
          renderGallery();
          showToast('Gallery display order updated');
        }
        return;
      }
      var delBtn = e.target.closest('[data-delete-gallery]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-delete-gallery');
        state.gallery = state.gallery.filter(function (g) { return g.id !== id; });
        saveState();
        renderGallery();
        showToast('Photo removed from gallery');
      }
    });

    document.getElementById('topper-file-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      document.getElementById('topper-file-label').textContent = file.name;
      var reader = new FileReader();
      reader.onload = function (ev) {
        if (typeof ev.target.result === 'string') {
          pendingTopperDataUrl = ev.target.result;
        }
      };
      reader.readAsDataURL(file);
    });
    document.getElementById('topper-form').addEventListener('submit', handleSaveTopper);
    document.getElementById('topper-cancel-btn').addEventListener('click', resetTopperForm);
    document.getElementById('toppers-grid').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-topper]');
      if (editBtn) {
        editTopperById(editBtn.getAttribute('data-edit-topper'));
        return;
      }
      var delBtn = e.target.closest('[data-delete-topper]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-delete-topper');
        state.toppers = state.toppers.filter(function (t) { return t.id !== id; });
        saveState();
        renderToppers();
        renderOverview();
        showToast('Topper removed from website');
      }
    });

    // Brochure manager
    var dropzone = document.getElementById('brochure-dropzone');
    document.getElementById('brochure-file-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) {
        handleBrochureFile(file);
        e.target.value = '';
      }
    });
    dropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzone.classList.add('is-dragging');
    });
    dropzone.addEventListener('dragleave', function () {
      dropzone.classList.remove('is-dragging');
    });
    dropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzone.classList.remove('is-dragging');
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleBrochureFile(file);
    });
    document.getElementById('brochure-download-btn').addEventListener('click', downloadActiveBrochure);
    document.getElementById('brochure-copy-btn').addEventListener('click', function () {
      var url = 'https://vibrantinstitutehisar.com/downloads/' + encodeURIComponent(state.brochure.filename);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      showToast('Public download link copied to clipboard');
    });
    document.getElementById('brochure-remove-btn').addEventListener('click', function () {
      if (sessionBrochureBlobUrl) {
        URL.revokeObjectURL(sessionBrochureBlobUrl);
        sessionBrochureBlobUrl = '';
      }
      state.brochure.present = false;
      state.brochure.dataUrl = '';
      logUpdate('Removed live PDF brochure', 'Brochure', 'Draft');
      saveState();
      renderBrochure();
      renderOverview();
      showToast('Active PDF brochure removed');
    });
    document.getElementById('brochure-publish-btn').addEventListener('click', function () {
      if (!state.brochure.present) {
        showToast('Select a PDF file first to publish the brochure');
        return;
      }
      showToast('Live brochure verified on vibrantinstitutehisar.com');
    });

    // Contact & Map
    ['contact-name', 'contact-phone-1', 'contact-phone-2', 'contact-email', 'contact-address', 'contact-map-url']
      .forEach(function (id) {
        document.getElementById(id).addEventListener('input', updateContactPreview);
      });
    document.getElementById('contact-form').addEventListener('submit', handleSaveContact);

    // Keyboard escape closes student drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeStudentDrawer();
        toggleMobileSidebar(false);
      }
    });
  }

  function renderAll() {
    renderOverview();
    renderStudents();
    renderCourses();
    renderDirector();
    renderGallery();
    renderToppers();
    renderBrochure();
    renderContactForm();
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    renderAll();
    switchSection('overview');
  });
})();
