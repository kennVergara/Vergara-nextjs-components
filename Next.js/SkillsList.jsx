import React from 'react';

const SkillsList = () => {
  const skills = ['JavaScript', 'React', 'Next.js'];
  return (
    <section style={{ padding: '20px', textAlign: 'center' }}>
      <h2>My Skills</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {skills.map((skill, index) => (
          <li key={index} style={{ margin: '10px 0', fontWeight: 'bold' }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SkillsList;