import React from 'react';
import styles from './ProfileCard.module.css';

const ProfileCard = () => {
  return (
    <div className={styles.card}>
      <img src="https://picsum.photos/300/300" alt="Profile picture" />
      <h2>Kenn Dominic M. Vergara</h2>
      <p>Age: 19</p>
      <p>Short description: Passionate IT student who aspires to become a professional.</p>
    </div>
  );
};

export default ProfileCard;