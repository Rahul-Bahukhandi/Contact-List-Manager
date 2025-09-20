    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const contactList = document.getElementById('contactList');

    function addContact(name, phone, email) {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = `${name} - ${phone} - ${email}`;

      const favBtn = document.createElement('button');
      favBtn.textContent = 'Favorite';

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';

      favBtn.addEventListener('click', function() {
        span.classList.toggle('favorite');
      });

      delBtn.addEventListener('click', function() {
        li.remove();
      });

      li.appendChild(span);
      li.appendChild(favBtn);
      li.appendChild(delBtn);
      contactList.appendChild(li);
    }

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput.value.trim();
      if (name || phone || email) {
        addContact(name, phone, email);
        nameInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
      }
    });