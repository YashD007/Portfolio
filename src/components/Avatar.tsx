import React from 'react';

// Drop a picture at /public/avatar.png and set this to '/avatar.png' to use your own face.
export const AVATAR_URL = '/avatar.jpg';

const Avatar: React.FC<{ size?: string }> = ({ size = 'min(300px,42vw)' }) => (
  <div className="avatar" style={{ width: size, height: size }}>
    {AVATAR_URL ? (
      <img src={AVATAR_URL} alt="Yash Dhanawde" />
    ) : (
      <span className="avatar-initials">YD</span>
    )}
  </div>
);

export default Avatar;
