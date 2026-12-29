'use client';
import { useState } from 'react';
import styles from './page.module.css';

export default function ContactForm() {
  const [checked, setChecked] = useState(false);

  return (
    <form
      className={styles.contactForm}
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
    >
      <div className={styles.formGroup}>
        <label htmlFor="name">Nombre*</label>
        <input type="text" id="name" name="name" autoComplete="name" className={styles.formInput} required />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="phone">Teléfono*</label>
        <input type="tel" id="phone" name="phone" autoComplete="tel" className={styles.formInput} required />
      </div>
      <div className={styles.formSubmit}>
        <button type="submit" className={styles.submitButton}>Enviar →</button>
        <p role="status">{checked && 'Tus datos están bien, pero el formulario todavía no está conectado: no se envió nada.'}</p>
      </div>
    </form>
  );
}
