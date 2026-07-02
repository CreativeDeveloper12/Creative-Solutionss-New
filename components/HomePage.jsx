'use client';

import { useEffect, useRef, useState } from 'react';

function runScriptsSequentially(container) {
  const scripts = Array.from(container.querySelectorAll('script'));

  return scripts.reduce((chain, oldScript) => {
    return chain.then(() => new Promise((resolve) => {
      const newScript = document.createElement('script');

      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      // Dynamic scripts are async by default. Force ordered execution so
      // jQuery loads before Bootstrap/Slick/app.js.
      newScript.async = false;

      if (oldScript.src) {
        newScript.onload = resolve;
        newScript.onerror = resolve;
      } else {
        newScript.textContent = oldScript.textContent;
      }

      oldScript.parentNode.replaceChild(newScript, oldScript);

      if (!oldScript.src) {
        resolve();
      }
    }));
  }, Promise.resolve());
}

function installPopupFallbacks() {
  if (typeof window.openPopup !== 'function') {
    window.openPopup = function openPopupFallback() {
      const popup = document.querySelector('.popup_form');
      if (!popup) return;
      popup.classList.add('active');
      popup.style.display = 'block';
      document.body.classList.add('popup-open');
    };
  }

  if (typeof window.closePopup !== 'function') {
    window.closePopup = function closePopupFallback() {
      document.querySelectorAll('.popup_form').forEach((popup) => {
        popup.classList.remove('active');
        popup.style.display = 'none';
      });
      document.body.classList.remove('popup-open');
    };
  }
}

function hydrateLiveScripts() {
  installPopupFallbacks();

  if (typeof window.hyHeaderStickyFix === 'function') {
    window.hyHeaderStickyFix();
  }

  // Backup slider initialization in case the live app.js runs before the
  // injected DOM is fully ready.
  if (window.jQuery && window.jQuery.fn && window.jQuery.fn.slick) {
    const $ = window.jQuery;
    ['.trust_signals_slider', '.testi_slider', '.case_slider', '.partners_slider'].forEach((selector) => {
      const element = $(selector);
      if (element.length && !element.hasClass('slick-initialized')) {
        try {
          element.slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            autoplay: true,
            arrows: false,
            dots: false,
            responsive: [{ breakpoint: 768, settings: { slidesToShow: 2 } }]
          });
        } catch (error) {
          console.warn('Slider init skipped:', selector, error);
        }
      }
    });
  }
}

export default function HomePage() {
  const pageRef = useRef(null);
  const scriptsRan = useRef(false);
  const [html, setHtml] = useState('');

  useEffect(() => {
    let cancelled = false;

    fetch('/home-body.html', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load /home-body.html: ${response.status}`);
        }
        return response.text();
      })
      .then((pageHtml) => {
        if (!cancelled) setHtml(pageHtml);
      })
      .catch((error) => {
        console.error('Could not load home-body.html', error);
        if (!cancelled) {
          setHtml('<main style="padding:40px;font-family:Arial,sans-serif">Could not load page HTML.</main>');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!html || !pageRef.current || scriptsRan.current) return;
    scriptsRan.current = true;

    runScriptsSequentially(pageRef.current).then(hydrateLiveScripts);
  }, [html]);

  return <div ref={pageRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
