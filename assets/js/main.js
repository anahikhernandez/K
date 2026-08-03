document.addEventListener('DOMContentLoaded', function(){
  const year = new Date().getFullYear();
  document.getElementById('year')?.textContent = year;
  document.getElementById('year-catalog')?.textContent = year;
  document.getElementById('year-citas')?.textContent = year;

  // Location button: opens Google Maps search for the address in data-address
  const locateBtn = document.getElementById('find-location');
  if (locateBtn) {
    locateBtn.addEventListener('click', function(){
      const address = locateBtn.getAttribute('data-address') || '';
      if (!address) {
        alert('Aún no has configurado la dirección. Edita el atributo data-address en el botón.');
        return;
      }
      const url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
      window.open(url, '_blank');
    });
  }

  // Appointment form handling (si existe)
  const form = document.getElementById('appointment-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name');
      const phone = data.get('phone');
      const email = data.get('email') || '';
      const service = data.get('service');
      const date = data.get('date');
      const time = data.get('time');
      const message = data.get('message') || '';

      const subject = encodeURIComponent('Solicitud de cita desde la web');
      const body = encodeURIComponent(
        `Nombre: ${name}\nTeléfono: ${phone}\nEmail: ${email}\nServicio: ${service}\nFecha: ${date}\nHora: ${time}\nMensaje: ${message}`
      );
      // Enviar por correo a la dirección suministrada
      window.location.href = `mailto:Karolasnailsgt@gmail.com?subject=${subject}&body=${body}`;

      const el = document.getElementById('form-result');
      if(el) el.textContent = 'Se ha abierto tu cliente de correo para enviar la solicitud. También podemos configurar WhatsApp o guardar en una base de datos.';
      form.reset();
    });
  }
});
