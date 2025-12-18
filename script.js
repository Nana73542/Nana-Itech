/* ===== MODERNIZED ECONOMICS PAGE SCRIPT ===== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== VIEW-FIRST PDF LOGIC =====
  document.querySelectorAll('.year-block').forEach(block => {
    const iframe = block.querySelector('.pdf-viewer iframe');
    const downloadBtn = block.querySelector('.pdf-download a');

    iframe.addEventListener('load', () => {
      downloadBtn.classList.add('enabled');
    });
  });

  // ===== ANSWERS TOGGLE =====
  document.querySelectorAll('.answers-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      const answers = btn.closest('.year-block').querySelector('.answers-viewer');
      answers.classList.toggle('show'); // Use CSS max-height animation
      btn.textContent = answers.classList.contains('show') ? 'Hide Solution' : 'View Solution';
    });
  });

  // ===== SEARCH / FILTER BY YEAR =====
  const searchInput = document.getElementById('yearSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const value = searchInput.value.trim();
      document.querySelectorAll('.year-block').forEach(block => {
        const year = block.querySelector('h2').textContent.match(/\d{4}/)?.[0] || '';
        block.style.display = year.includes(value) ? 'block' : 'none';
      });
    });
  }

  // ===== BACK TO TOP BUTTON =====
  const backToTopBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ===== DROPDOWN YEAR SELECT =====
  const yearSelect = document.getElementById('yearSelect');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      const year = yearSelect.value;
      if (!year) return;

      const block = document.querySelector('.year-block');
      const pdf = block.querySelector('.pdf-viewer iframe');
      const pdfDownload = block.querySelector('.pdf-download a');
      const solution = block.querySelector('.answers-viewer iframe');
      const videos = block.querySelectorAll('.video-section video');
      const images = block.querySelectorAll('.image-section img');
      const title = block.querySelector('h2');

      // Update Titles and PDF/Solution
      title.textContent = `Economics – ${year}`;
      pdf.src = `docs/economics/${year}/PassQuestions.pdf`;
      pdfDownload.href = `docs/economics/${year}/PassQuestions.pdf`;
      solution.src = `docs/economics/${year}/Solution.pdf`;
      solution.parentElement.classList.remove('show'); // Close solution viewer

      // Update videos
      videos.forEach((video, i) => {
        video.src = `videos/economics/${year}/tutorial${i + 1}.mp4`;
      });

      // Update images
      images.forEach((img, i) => {
        img.src = `images/economics/${year}/image${i + 1}.jpg`;
        img.alt = `Economics ${year} Image ${i + 1}`;
      });

      // Scroll into view
      block.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ===== ADMIN FILE UPLOAD (FILESTACK) =====
  const uploadBtn = document.getElementById('uploadAdminBtn');
  const logoutBtn = document.getElementById('logoutAdminBtn');
  let isAdmin = false; // Set to true after login logic

  if (isAdmin && uploadBtn && logoutBtn) {
    [uploadBtn, logoutBtn].forEach(btn => btn.style.display = 'block');

    const client = filestack.init('YOUR_FILESTACK_API_KEY');

    uploadBtn.addEventListener('click', () => {
      client.picker({
        fromSources: ['local_file_system', 'url', 'googledrive', 'dropbox'],
        onUploadDone: res => {
          const url = res.filesUploaded[0].url;
          alert(`Upload successful! File URL: ${url}`);
        }
      }).open();
    });

    logoutBtn.addEventListener('click', () => {
      isAdmin = false;
      uploadBtn.style.display = logoutBtn.style.display = 'none';
      alert('Logged out from admin mode.');
    });
  }

});