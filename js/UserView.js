// UserView.js

class UserView {
  displayUsers(users) {
    const container = $('#user-list');
    container.empty();

    if (!users.length) {
      container.append('<p>No hay usuarios para mostrar.</p>');
      return;
    }

    users.forEach(user => {
      const card = $(`
        <div class="user-card">
          <h3>${user.name}</h3>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Ciudad:</strong> ${user.address.city}</p>
          <p><strong>Teléfono:</strong> ${user.phone}</p>
          <p><strong>Empresa:</strong> ${user.company.name}</p>
        </div>
      `);
      container.append(card);
    });
  }
}
