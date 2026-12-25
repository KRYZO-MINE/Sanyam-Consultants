'use strict';
(() => {
  const $ = (selector,scope=document) => scope.querySelector(selector);
  const all = (selector,scope=document) => [...scope.querySelectorAll(selector)];
  const mobile = matchMedia('(max-width: 1010px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = $('#header');
  const toggle = $('#menuToggle');
  const triggers = all('.nav-button');
  const offer = $('#upgradeOffer');
  const expanded = button => button.getAttribute('aria-expanded') === 'true';
  const target = button => document.getElementById(button.getAttribute('aria-controls'));
  const track = (name, params={}) => {
    if (typeof window.gtag === 'function') window.gtag('event',name,params);
  };

  // Navigation disclosures share the same keyboard and touch behaviour.
  function setMenu(button, open) {
    button.setAttribute('aria-expanded',String(open));
    target(button).hidden = !open;
  }
  function closeMenus() {
    triggers.forEach(button => setMenu(button,false));
    toggle.setAttribute('aria-expanded','false');
  }
  toggle.addEventListener('click',() => {
    if (expanded(toggle)) closeMenus();
    else {
      toggle.setAttribute('aria-expanded','true');
      $('#navLinks').scrollTop = 0;
    }
  });
  triggers.forEach(button => {
    button.addEventListener('click',() => {
      const open = !expanded(button);
      triggers.forEach(el => setMenu(el,el === button && open));
      if (open) {
        target(button).scrollTop = 0;
        if (mobile.matches) button.scrollIntoView({block:'nearest'});
      }
    });
    button.addEventListener('keydown',event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!expanded(button)) button.click();
        $('a',target(button)).focus();
      }
    });
  });
  mobile.addEventListener('change',closeMenus);
  document.addEventListener('focusin',event => {
    if (!header.contains(event.target)) closeMenus();
    else for (const button of triggers) {
      if (!button.parentElement.contains(event.target)) setMenu(button,false);
    }
  });
  document.addEventListener('click',event => {
    const anchor = event.target.closest('a');
    if (!event.target.closest('.nav-item,#menuToggle') || anchor) closeMenus();
    if (!anchor) return;
    const product = anchor.dataset.product;
    if (product) {
      const field = $('#leadInterest');
      if (field && anchor.hash === '#contact') {
        field.value = product;
        field.dispatchEvent(new Event('input',{bubbles:true}));
      }
      track('contact_form_started',{interest:product});
    }
    if (anchor.href.startsWith('https://wa.me/')) {
      track('whatsapp_button_clicked',{message:anchor.dataset.whatsappMessage || 'general'});
    }
    if (anchor.protocol === 'tel:') track('phone_number_clicked');
  });
  document.addEventListener('keydown',event => {
    if (event.key !== 'Escape') return;
    const current = triggers.find(expanded);
    if (current) {
      setMenu(current,false);
      current.focus();
    } else if (expanded(toggle)) {
      closeMenus();
      toggle.focus();
    } else if (offer && !offer.hidden) $('.close',offer).click();
  });

  const toc = all('.toc a');
  const headings = toc.map(link => document.getElementById(link.hash.slice(1)));
  const chapterLinks = new Map();
  if ($('#home')) {
    const primary = $('#navLinks');
    const company = $('.company button');
    for (const section of all('main > section[id]')) {
      const dest = $('a[href="#'+section.id+'"]',primary);
      const active = section.id === 'products' ? triggers[1] : dest?.parentNode === primary && !dest.matches('.mobile-only') ? dest : company;
      chapterLinks.set(section,active);
    }
  }
  const highlights = $('.stats');
  const chatButton = $('.whatsapp');
  let pending = false;
  function highlight() {
    pending = false;
    if (highlights) chatButton.classList.toggle('past-hero',highlights.getBoundingClientRect().bottom < innerHeight-100);
    header.classList.toggle('stuck',window.scrollY > 12);
    const edge = header.offsetHeight+90;
    const mark = (links,current) => links.forEach(link => {
      if (link === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if (toc.length) {
      const current = headings.findLastIndex(h => h.getBoundingClientRect().top <= edge);
      mark(toc,toc[current]);
    }
    if (chapterLinks.size) {
      const current = [...chapterLinks.keys()].filter(section => section.getBoundingClientRect().top <= edge).pop();
      mark(new Set(chapterLinks.values()),chapterLinks.get(current));
    }
  }
  addEventListener('scroll',() => {
    if (!pending) requestAnimationFrame(highlight);
    pending = true;
  },{passive:true});
  addEventListener('resize',highlight);
  highlight();

  const slides = all('.slide');
  if (slides.length) {
    let active = 0;
    const dots = all('.indicator button');
    const move = index => {
      active = (index+slides.length)%slides.length;
      slides.forEach((slide,i) => {
        slide.hidden = i !== active;
        dots[i].setAttribute('aria-pressed',String(i===active));
      });
    };
    dots.forEach((button,i) => button.addEventListener('click',()=>move(i)));
    all('[data-step]').forEach(button => button.addEventListener('click',()=>move(active+Number(button.dataset.step))));
    let start;
    const carousel = $('.slides');
    carousel.addEventListener('touchstart',e => {start = e.touches[0]}, {passive:true});
    carousel.addEventListener('touchend',e => {
      if (!start) return;
      const x = e.changedTouches[0].clientX - start.clientX;
      const y = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(x) > Math.max(55,2*Math.abs(y))) move(active + (x<0 ? 1 : -1));
      start = null;
    }, {passive:true});
  }

  const categories = all('.category button');
  function choose(current) {
    categories.forEach(button => {
      target(button).hidden = button !== current;
      button.setAttribute('aria-pressed',String(button===current));
    });
  }
  choose(categories[0]);
  categories.forEach(button => button.addEventListener('click',() => {
    choose(button);
    if (matchMedia('(max-width:760px)').matches) $('.book').scrollIntoView({block:'start'});
  }));

  for (const group of all('.questions')) {
    const buttons = all('.question button',group);
    function openQuestion(current) {
      for (const button of buttons) {
        button.setAttribute('aria-expanded',String(current===button));
        target(button).inert = current !== button;
      }
    }
    openQuestion(null);
    buttons.forEach(button=>button.addEventListener('click',()=>openQuestion(expanded(button) ? null : button)));
  }

  if (offer) {
    let show = $('.upgrade [data-show-offer]');
    const invite = $('.offer-invite');
    const close = $('.close',offer);
    let manual = false;
    function dismiss() {
      const restore = manual && offer.contains(document.activeElement);
      offer.hidden = true;
      if (restore) show.focus({preventScroll:true});
      manual = false;
      try { sessionStorage.setItem('upgrade-dismissed','yes'); } catch {}
    }
    close.addEventListener('click',dismiss);
    all('a',offer).forEach(link => link.addEventListener('click',dismiss));
    all('[data-show-offer]').forEach(trigger => trigger.addEventListener('click',() => {
      show = trigger;
      manual = true;
      offer.hidden = false;
      close.focus({preventScroll:true});
    }));
    document.addEventListener('pointerdown',e => {
      if (!offer.hidden && !offer.contains(e.target) && !show.contains(e.target)) dismiss();
    });
    // Avoid interrupting form use or obscuring the hero and the controls on phones.
    setTimeout(() => {
      try { if (sessionStorage.getItem('upgrade-dismissed')) return; } catch {}
      if (manual) return;
      invite.hidden = false;
    },9000);
  }

  if ($('#search')) {
    const search = $('#search'), topic = $('#topic'), cards = all('.library .blog-card');
    const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/g,'');
    function filter() {
      const term = normalize(search.value);
      let count = 0;
      for (const card of cards) {
        card.hidden = (topic.value && topic.value !== card.dataset.category) || !normalize(card.textContent).includes(term);
        if (!card.hidden) count++;
      }
      $('#count').textContent = '('+count+')';
      $('#empty').hidden = count>0;
    }
    search.addEventListener('input',filter);
    topic.addEventListener('change',filter);
    $('#clear').addEventListener('click',()=>{
      search.value = topic.value = '';
      filter();
      search.focus();
    });
    addEventListener('pageshow',filter);
  }

  const form = $('#leadForm');
  if (form) {
    const status = $('#leadStatus');
    const submit = $('.lead-submit');
    submit.disabled = false;
    form.addEventListener('focusin',()=>track('contact_form_started'),{once:true});
    function validate(field) {
      let error = '';
      const value = field.value.trim();
      if (field.required && !value) error = field.name === 'interest' ? 'Choose a product or service.' : 'This field is required.';
      else if (field.name === 'phone' && (!/^[+]?[-() 0-9]+$/.test(value) || !/^(?:91)?[6-9]\d{9}$/.test(value.replace(/\D/g,'')))) error = 'Enter a 10-digit Indian mobile number, with or without +91.';
      else if (field.type === 'email' && !field.validity.valid) error = 'Enter a valid email address.';
      const message = document.getElementById('err-'+field.name);
      if (message) message.textContent = error;
      if (error) field.setAttribute('aria-invalid','true');
      else field.removeAttribute('aria-invalid');
      return !error;
    }
    form.addEventListener('input',e => {
      status.replaceChildren();
      if (e.target.hasAttribute('aria-invalid')) validate(e.target);
    });
    form.addEventListener('submit',event => {
      event.preventDefault();
      const fields = Object.fromEntries(new FormData(form));
      if (fields.website || submit.disabled) return;
      const invalid = all('[required],input[type=email]',form).filter(field=>!validate(field));
      if (invalid.length) {
        status.className = 'error';
        status.textContent = 'Please correct the highlighted fields.';
        invalid[0].focus();
        return;
      }
      const message = [
        'Hello Sanyam Consultants, my name is '+fields.customerName.trim()+' and my business is '+fields.businessName.trim()+' in '+fields.city.trim()+'. I want to learn more about '+fields.interest+'.',
        fields.message.trim(),fields.phone.replace(/\D/g,''),fields.email.trim()
      ].filter(Boolean).join('\n');
      const url = 'https://wa.me/917206767999?text='+encodeURIComponent(message);
      const original = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = 'Opening WhatsApp…';
      status.className = '';
      status.textContent = 'Your enquiry is ready. Review it and press Send in WhatsApp.';
      track('enquiry_form_submitted',{interested_product:fields.interest,delivery:'whatsapp'});
      const chat = window.open(url,'_blank');
      if (chat) chat.opener = null;
      else {
        const retry = document.createElement('a');
        retry.href = url;
        retry.textContent = 'Open WhatsApp here';
        status.append(' ',retry);
      }
      setTimeout(()=>{submit.disabled = false; submit.innerHTML = original;},900);
    });
  }

  if ('IntersectionObserver' in window && !reduced.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        node.classList.add('enter');
        node.addEventListener('animationend',()=>node.classList.remove('enter'),{once:true});
        reveal.unobserve(node);
      });
    },{rootMargin:'0px 0px -30px 0px'});
    all('.intro,.service,.timeline li,.review,.feature,.story,.areas>div').forEach(node=>reveal.observe(node));
  }
  // Preserve the two homepage beacons on the production domain only.
  if ($('#home') && ['sanyamconsultants.com','www.sanyamconsultants.com'].includes(location.hostname)) {
    for (const config of [
      {version:'2024.11.0',token:'381167bd89fc4715bde0d7b9deb73bb0',r:1,server_timing:{name:{cfCacheStatus:true,cfEdge:true,cfExtPri:true,cfL4:true,cfOrigin:true,cfSpeedBrain:true},location_startswith:null}},
      {version:'2024.11.0',token:'1c8afb20821b46a3a9075448030d1b43',r:1}
    ]) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://static.cloudflareinsights.com/beacon.min.js/v4513226cdae34746b4dedf0b4dfa099e1781791509496';
      script.crossOrigin = 'anonymous';
      script.integrity = 'sha512-ZE9pZaUXND66v380QUtch/5sE9tPFh2zg45pR2PB0CVkCtOREv2AJKkSidISWkysEuQ0EH8faUU5du78bx87UQ==';
      script.dataset.cfBeacon = JSON.stringify(config);
      document.head.appendChild(script);
    }
  }
})();
