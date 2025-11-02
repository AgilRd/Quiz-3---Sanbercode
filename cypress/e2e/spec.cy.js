describe('Fitur Login ', () => {

  // 1. Login dengan Usernam dan Password valid
  it('Pengujian Login dengan Username dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });

  // 2. Login dengan Username dan Password  tidak valid
  it('Pengujian Login dengan Username dan Password tidak valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Adminn');
    cy.get('input[name="password"]').type('admin12345');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });

  
  // 3. Login dengan Username valid dan Password tidak valid
  it('Pengujian Login dengan Username valid dan Password tidak valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin111');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });
  

  // 4. Login dengan Username tidak valid dan Password valid
  it('Pengujian Login dengan Username tidak valid dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('New Admin');
    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });

  // 5. Login dengan Username kosong dan Password valid
  it('Pengujian Login dengan Username kosong dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();

    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 
    cy.wait(4000);
  });

  // 6. Login dengan Username valid dan Password kosong
  it('Pengujian Login dengan Username valid dan Password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');

    cy.get('button[type="submit"]').click();

    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 
    cy.wait(4000);
  });


  // 7. Login dengan Username kosong dan Password kosong
  it('Pengujian Login dengan Username kosong dan Password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('button[type="submit"]').click();

    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 
    cy.wait(4000);
  });

  // 8. Pengujian Login dengan Username teks + karakter khusus dan Password valid
  it('Pengujian Login dengan Username teks + karakter khusus dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admi!@#$');
    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });

  // 9. Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus
  it('Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123!@#');

    cy.get('button[type="submit"]').click();
    cy.wait(4000);
  });

});