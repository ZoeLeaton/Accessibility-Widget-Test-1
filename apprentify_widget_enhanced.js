(function() {
  // Load required fonts
  const fontLinks = [
    'https://fonts.googleapis.com/css2?family=Open+Sans&display=swap',
    'https://fonts.googleapis.com/css2?family=Lexend&display=swap',
    'https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600&display=swap'
  ];

  fontLinks.forEach(link => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = link;
    document.head.appendChild(fontLink);
  });

  // Create accessibility icon SVG
  const accessibilityIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: inline-block; vertical-align: middle; margin-right: 6px;">
    <circle cx="12" cy="4" r="2" fill="white"/>
    <path d="M20 9L18.5 8.5C17.5 8.1 16.5 8 15.5 8H8.5C7.5 8 6.5 8.1 5.5 8.5L4 9L5 11L6.5 10.5C7.2 10.3 7.9 10.2 8.6 10.2H9V13L6 20L8 21L11 16V11H13V16L16 21L18 20L15 13V10.2H15.4C16.1 10.2 16.8 10.3 17.5 10.5L19 11L20 9Z" fill="white"/>
  </svg>`;

  // Create toggle button with icon and text
  const toggleButton = document.createElement('button');
  toggleButton.innerHTML = accessibilityIcon + 'Accessibility';
  toggleButton.style.position = 'fixed';
  toggleButton.style.top = '20px';  // Positioned at top
  toggleButton.style.right = '20px';
  toggleButton.style.zIndex = '9999';
  toggleButton.style.padding = '10px 18px';
  toggleButton.style.borderRadius = '50px';
  toggleButton.style.border = 'none';
  toggleButton.style.backgroundColor = '#FF0077';  // Electric Pink
  toggleButton.style.color = '#fff';
  toggleButton.style.cursor = 'pointer';
  toggleButton.style.fontFamily = 'Public Sans, sans-serif';
  toggleButton.style.fontSize = '14px';
  toggleButton.style.fontWeight = '600';
  toggleButton.style.boxShadow = '0 2px 8px rgba(255,0,119,0.3)';
  toggleButton.style.display = 'flex';
  toggleButton.style.alignItems = 'center';
  toggleButton.style.transition = 'all 0.3s ease';
  toggleButton.setAttribute('aria-label', 'Open accessibility tools');
  toggleButton.setAttribute('role', 'button');

  // Button hover effects
  toggleButton.onmouseover = function() {
    this.style.backgroundColor = '#AC00DD';  // Fresh Magenta
    this.style.boxShadow = '0 4px 12px rgba(172,0,221,0.4)';
  };
  toggleButton.onmouseout = function() {
    this.style.backgroundColor = '#FF0077';
    this.style.boxShadow = '0 2px 8px rgba(255,0,119,0.3)';
  };

  // Create widget container
  const widget = document.createElement('div');
  widget.id = 'accessibility-widget';
  widget.style.position = 'fixed';
  widget.style.top = '70px';  // Positioned at top, below button
  widget.style.right = '20px';
  widget.style.zIndex = '9998';
  widget.style.background = '#AAFFE5';  // Magic Mint
  widget.style.border = '2px solid #1B0B41';  // Deep Violet border
  widget.style.padding = '20px';
  widget.style.borderRadius = '12px';
  widget.style.boxShadow = '0 4px 20px rgba(27,11,65,0.2)';
  widget.style.fontFamily = 'Public Sans, sans-serif';
  widget.style.width = '320px';
  widget.style.display = 'none';
  widget.style.maxHeight = '80vh';
  widget.style.overflowY = 'auto';
  widget.setAttribute('role', 'region');
  widget.setAttribute('aria-label', 'Accessibility tools panel');

  // Styles for consistent buttons and controls
  const buttonStyle = 'width:100%; margin-top:8px; padding:10px; border:none; border-radius:6px; background-color:#FF0077; color:#fff; cursor:pointer; box-shadow:0 2px 4px rgba(255,0,119,0.3); font-family:Public Sans, sans-serif; font-size:14px; font-weight:500; transition:all 0.2s ease;';
  const selectStyle = 'width:100%; margin-top:8px; border:2px solid #1B0B41; border-radius:6px; padding:8px; font-family:Public Sans, sans-serif; font-size:14px; background:#fff;';
  const rangeStyle = 'width:100%; margin-top:8px; cursor:pointer;';
  const labelStyle = 'display:block; margin-top:12px; color:#1B0B41; font-weight:600; font-size:14px;';

  // Create widget content
  widget.innerHTML = `
    <div style='display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;'>
      <h3 style='margin:0; color:#1B0B41; font-size:18px;'>Accessibility Tools</h3>
      <button id='minimize-widget' style='background:#1B0B41; color:#fff; border:none; border-radius:4px; padding:5px 10px; cursor:pointer; font-size:12px;' aria-label='Minimize panel'>Minimize ✕</button>
    </div>
    
    <!-- Reading Guide -->
    <div style='margin-bottom:15px; padding:12px; background:#F2E1F8; border-radius:8px;'>
      <label style='${labelStyle}'>
        <input type='checkbox' id='reading-guide-toggle' style='margin-right:8px;'>
        Enable Reading Guide
      </label>
      <small style='display:block; margin-top:4px; color:#39353E;'>Horizontal line that follows your cursor</small>
    </div>
    
    <!-- Font Settings -->
    <div style='margin-bottom:15px;'>
      <label style='${labelStyle}'>Font Settings</label>
      <select id='font-selector' style='${selectStyle}' aria-label='Select font'>
        <option value="">Default Font</option>
        <option value="OpenDyslexic">OpenDyslexic</option>
        <option value="Lexend">Lexend</option>
        <option value="Open Sans">Open Sans</option>
        <option value="Arial">Arial</option>
        <option value="Verdana">Verdana</option>
        <option value="Georgia">Georgia</option>
        <option value="Courier New">Courier New</option>
        <option value="Comic Sans MS">Comic Sans</option>
      </select>
    </div>
    
    <!-- Overlay Options with Transparency -->
    <div style='margin-bottom:15px;'>
      <label style='${labelStyle}'>Screen Overlay</label>
      <select id='overlay-color' style='${selectStyle}' aria-label='Select overlay color'>
        <option value="">No Overlay</option>
        <option value="255,255,204">Pale Yellow</option>
        <option value="204,229,255">Light Blue</option>
        <option value="204,255,204">Soft Green</option>
        <option value="255,229,204">Peach</option>
        <option value="242,225,248">Very Violet</option>
      </select>
      
      <label style='${labelStyle}' id='transparency-label'>Transparency: <span id='transparency-value'>30%</span></label>
      <input type='range' id='overlay-transparency' min='10' max='80' value='30' style='${rangeStyle}' aria-label='Adjust overlay transparency'>
    </div>
    
    <!-- Text Spacing -->
    <div style='margin-bottom:15px;'>
      <button id='text-spacing-btn' style='${buttonStyle}' aria-label='Toggle text spacing'>Toggle Text Spacing</button>
    </div>
    
    <!-- Screen Mask -->
    <div style='margin-bottom:15px;'>
      <button id='screen-mask-btn' style='${buttonStyle}' aria-label='Toggle screen mask'>Toggle Screen Mask</button>
    </div>
    
    <!-- Speech Controls with Voice Selection -->
    <div style='margin-bottom:15px;'>
      <label style='${labelStyle}'>Text-to-Speech Voice</label>
      <select id='voice-selector' style='${selectStyle}' aria-label='Select voice'>
        <option value="">Default Voice</option>
      </select>
      
      <label style='${labelStyle}'>Speech Speed</label>
      <select id='speech-speed' style='${selectStyle}' aria-label='Select speech speed'>
        <option value="0.5">Slow (0.5x)</option>
        <option value="0.75">Slower (0.75x)</option>
        <option value="1" selected>Normal</option>
        <option value="1.25">Faster (1.25x)</option>
        <option value="1.5">Fast (1.5x)</option>
        <option value="2">Very Fast (2x)</option>
      </select>
      
      <button id='start-speech-btn' style='${buttonStyle}' aria-label='Start text to speech'>Start Reading</button>
      <button id='stop-speech-btn' style='${buttonStyle}' aria-label='Stop text to speech'>Stop Reading</button>
    </div>
    
    <!-- Reset -->
    <div>
      <button id='reset-all-btn' style='${buttonStyle}' aria-label='Reset all accessibility settings'>Reset All Settings</button>
    </div>
  `;

  // Append elements to page
  document.body.appendChild(toggleButton);
  document.body.appendChild(widget);

  // Initialize variables
  let maskOverlay = null;
  let overlay = null;
  let readingGuide = null;
  let speechUtterance = null;
  let selectedVoice = null;
  let speechSpeed = 1;
  let isWidgetOpen = false;

  // Populate voice options
  function loadVoices() {
    const voiceSelector = document.getElementById('voice-selector');
    const voices = window.speechSynthesis.getVoices();
    
    // Clear existing options except default
    voiceSelector.innerHTML = '<option value="">Default Voice</option>';
    
    // Group voices by language and add human-friendly names
    const englishVoices = voices.filter(voice => voice.lang.startsWith('en'));
    const otherVoices = voices.filter(voice => !voice.lang.startsWith('en'));
    
    // Add English voices first
    if (englishVoices.length > 0) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = 'English Voices';
      
      englishVoices.forEach(voice => {
        const option = document.createElement('option');
        option.value = voice.name;
        option.textContent = `${voice.name} (${voice.lang})`;
        if (voice.localService) {
          option.textContent += ' - Enhanced';
        }
        optgroup.appendChild(option);
      });
      
      voiceSelector.appendChild(optgroup);
    }
    
    // Add other language voices
    if (otherVoices.length > 0) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = 'Other Languages';
      
      otherVoices.forEach(voice => {
        const option = document.createElement('option');
        option.value = voice.name;
        option.textContent = `${voice.name} (${voice.lang})`;
        optgroup.appendChild(option);
      });
      
      voiceSelector.appendChild(optgroup);
    }
  }

  // Load voices when they're available
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  loadVoices();

  // Reading Guide functionality
  function createReadingGuide() {
    if (!readingGuide) {
      readingGuide = document.createElement('div');
      readingGuide.style.position = 'fixed';
      readingGuide.style.left = '0';
      readingGuide.style.width = '100%';
      readingGuide.style.height = '3px';
      readingGuide.style.backgroundColor = '#FF0077';
      readingGuide.style.zIndex = '9997';
      readingGuide.style.pointerEvents = 'none';
      readingGuide.style.transition = 'top 0.1s ease';
      readingGuide.style.boxShadow = '0 2px 8px rgba(255,0,119,0.5)';
      document.body.appendChild(readingGuide);
    }
  }

  function updateReadingGuide(e) {
    if (readingGuide) {
      readingGuide.style.top = e.clientY + 'px';
    }
  }

  // Toggle functions
  toggleButton.onclick = function() {
    isWidgetOpen = !isWidgetOpen;
    widget.style.display = isWidgetOpen ? 'block' : 'none';
    toggleButton.setAttribute('aria-expanded', isWidgetOpen);
  };

  // Minimize button
  document.getElementById('minimize-widget').onclick = function() {
    widget.style.display = 'none';
    isWidgetOpen = false;
    toggleButton.setAttribute('aria-expanded', 'false');
  };

  // Reading guide toggle
  document.getElementById('reading-guide-toggle').onchange = function() {
    if (this.checked) {
      createReadingGuide();
      document.addEventListener('mousemove', updateReadingGuide);
    } else {
      if (readingGuide) {
        readingGuide.remove();
        readingGuide = null;
      }
      document.removeEventListener('mousemove', updateReadingGuide);
    }
  };

  // Font selector
  document.getElementById('font-selector').onchange = function() {
    const font = this.value;
    if (font) {
      document.querySelectorAll('*').forEach(el => {
        if (!el.closest('#accessibility-widget')) {
          el.style.fontFamily = font;
        }
      });
    } else {
      document.querySelectorAll('*').forEach(el => {
        if (!el.closest('#accessibility-widget')) {
          el.style.fontFamily = '';
        }
      });
    }
  };

  // Overlay with transparency control
  function updateOverlay() {
    const colorSelect = document.getElementById('overlay-color');
    const transparencySlider = document.getElementById('overlay-transparency');
    const color = colorSelect.value;
    const transparency = transparencySlider.value / 100;
    
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
    
    if (color) {
      overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.backgroundColor = `rgba(${color},${transparency})`;
      overlay.style.zIndex = '9996';
      overlay.style.pointerEvents = 'none';
      document.body.appendChild(overlay);
    }
  }

  document.getElementById('overlay-color').onchange = updateOverlay;
  
  document.getElementById('overlay-transparency').oninput = function() {
    document.getElementById('transparency-value').textContent = this.value + '%';
    updateOverlay();
  };

  // Text spacing
  document.getElementById('text-spacing-btn').onclick = function() {
    document.querySelectorAll('p, div, span, li, h1, h2, h3, h4, h5, h6').forEach(el => {
      if (!el.closest('#accessibility-widget')) {
        const currentSpacing = el.style.letterSpacing;
        el.style.letterSpacing = currentSpacing === '2px' ? 'normal' : '2px';
        el.style.lineHeight = currentSpacing === '2px' ? 'normal' : '1.8';
        el.style.wordSpacing = currentSpacing === '2px' ? 'normal' : '4px';
      }
    });
  };

  // Screen mask
  document.getElementById('screen-mask-btn').onclick = function() {
    if (!maskOverlay) {
      maskOverlay = document.createElement('div');
      maskOverlay.style.position = 'fixed';
      maskOverlay.style.top = '0';
      maskOverlay.style.left = '0';
      maskOverlay.style.width = '100%';
      maskOverlay.style.height = '100%';
      maskOverlay.style.backgroundColor = 'rgba(27,11,65,0.5)';  // Deep Violet mask
      maskOverlay.style.zIndex = '9995';
      maskOverlay.style.pointerEvents = 'none';
      document.body.appendChild(maskOverlay);
    } else {
      maskOverlay.remove();
      maskOverlay = null;
    }
  };

  // Voice selection
  document.getElementById('voice-selector').onchange = function() {
    const voices = window.speechSynthesis.getVoices();
    selectedVoice = voices.find(voice => voice.name === this.value) || null;
  };

  // Speech speed
  document.getElementById('speech-speed').onchange = function() {
    speechSpeed = parseFloat(this.value);
  };

  // Start speech
  document.getElementById('start-speech-btn').onclick = function() {
    // Try to find main content
    let content = document.querySelector('main, article, .main-content, #main-content, .content, #content');
    
    if (!content) {
      // Fallback to largest text container
      const candidates = Array.from(document.querySelectorAll('div')).filter(el => {
        return el.offsetHeight > 300 && el.offsetWidth > 300 && !el.id.includes('widget');
      });
      content = candidates.length ? candidates[0] : document.body;
    }
    
    const text = content ? content.innerText : 'No readable content found on this page.';
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    speechUtterance = new SpeechSynthesisUtterance(text);
    speechUtterance.rate = speechSpeed;
    
    if (selectedVoice) {
      speechUtterance.voice = selectedVoice;
    }
    
    // Add event listeners for better control
    speechUtterance.onstart = function() {
      console.log('Speech started');
    };
    
    speechUtterance.onerror = function(event) {
      console.error('Speech error:', event);
    };
    
    window.speechSynthesis.speak(speechUtterance);
  };

  // Stop speech
  document.getElementById('stop-speech-btn').onclick = function() {
    window.speechSynthesis.cancel();
  };

  // Reset all
  document.getElementById('reset-all-btn').onclick = function() {
    // Remove all modifications
    document.querySelectorAll('*').forEach(el => {
      if (!el.closest('#accessibility-widget')) {
        el.style.letterSpacing = '';
        el.style.fontFamily = '';
        el.style.lineHeight = '';
        el.style.wordSpacing = '';
      }
    });
    
    // Remove overlays and guides
    if (maskOverlay) {
      maskOverlay.remove();
      maskOverlay = null;
    }
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
    if (readingGuide) {
      readingGuide.remove();
      readingGuide = null;
      document.removeEventListener('mousemove', updateReadingGuide);
    }
    
    // Stop speech
    window.speechSynthesis.cancel();
    
    // Reset form controls
    document.getElementById('font-selector').value = '';
    document.getElementById('overlay-color').value = '';
    document.getElementById('overlay-transparency').value = '30';
    document.getElementById('transparency-value').textContent = '30%';
    document.getElementById('speech-speed').value = '1';
    document.getElementById('voice-selector').value = '';
    document.getElementById('reading-guide-toggle').checked = false;
    
    selectedVoice = null;
    speechSpeed = 1;
  };

  // Save settings to localStorage for persistence
  function saveSettings() {
    const settings = {
      font: document.getElementById('font-selector').value,
      overlayColor: document.getElementById('overlay-color').value,
      overlayTransparency: document.getElementById('overlay-transparency').value,
      speechSpeed: document.getElementById('speech-speed').value,
      voice: document.getElementById('voice-selector').value,
      readingGuide: document.getElementById('reading-guide-toggle').checked
    };
    localStorage.setItem('apprentify-accessibility', JSON.stringify(settings));
  }

  // Load saved settings
  function loadSettings() {
    const saved = localStorage.getItem('apprentify-accessibility');
    if (saved) {
      try {
        const settings = JSON.parse(saved);
        
        if (settings.font) {
          document.getElementById('font-selector').value = settings.font;
          document.getElementById('font-selector').dispatchEvent(new Event('change'));
        }
        
        if (settings.overlayColor) {
          document.getElementById('overlay-color').value = settings.overlayColor;
          document.getElementById('overlay-transparency').value = settings.overlayTransparency || '30';
          document.getElementById('transparency-value').textContent = (settings.overlayTransparency || '30') + '%';
          updateOverlay();
        }
        
        if (settings.speechSpeed) {
          document.getElementById('speech-speed').value = settings.speechSpeed;
          speechSpeed = parseFloat(settings.speechSpeed);
        }
        
        if (settings.voice) {
          // Wait for voices to load before setting
          setTimeout(() => {
            document.getElementById('voice-selector').value = settings.voice;
            document.getElementById('voice-selector').dispatchEvent(new Event('change'));
          }, 100);
        }
        
        if (settings.readingGuide) {
          document.getElementById('reading-guide-toggle').checked = true;
          document.getElementById('reading-guide-toggle').dispatchEvent(new Event('change'));
        }
      } catch (e) {
        console.error('Error loading accessibility settings:', e);
      }
    }
  }

  // Add event listeners to save settings
  ['font-selector', 'overlay-color', 'overlay-transparency', 'speech-speed', 'voice-selector'].forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener('change', saveSettings);
      if (id === 'overlay-transparency') {
        element.addEventListener('input', saveSettings);
      }
    }
  });
  
  document.getElementById('reading-guide-toggle').addEventListener('change', saveSettings);

  // Load settings on initialization
  setTimeout(loadSettings, 500);

  // Keyboard shortcuts for accessibility
  document.addEventListener('keydown', function(e) {
    // Alt + A to toggle widget
    if (e.altKey && e.key === 'a') {
      toggleButton.click();
      e.preventDefault();
    }
    
    // Alt + R to toggle reading guide
    if (e.altKey && e.key === 'r') {
      const readingGuideToggle = document.getElementById('reading-guide-toggle');
      if (readingGuideToggle) {
        readingGuideToggle.checked = !readingGuideToggle.checked;
        readingGuideToggle.dispatchEvent(new Event('change'));
        e.preventDefault();
      }
    }
    
    // Alt + S to start/stop speech
    if (e.altKey && e.key === 's') {
      if (window.speechSynthesis.speaking) {
        document.getElementById('stop-speech-btn').click();
      } else {
        document.getElementById('start-speech-btn').click();
      }
      e.preventDefault();
    }
  });

  console.log('Apprentify Accessibility Widget Enhanced loaded successfully!');
  console.log('Keyboard shortcuts: Alt+A (toggle widget), Alt+R (reading guide), Alt+S (speech)');
})();