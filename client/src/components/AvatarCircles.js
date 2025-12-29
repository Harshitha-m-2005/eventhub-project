import React from 'react';
import './AvatarCircles.css';

const AvatarCircles = ({
    avatarUrls = [],
    numPeople = 0,
    className = '',
    maxVisible = 4
}) => {
    const visibleAvatars = avatarUrls.slice(0, maxVisible);
    const remainingCount = Math.max(0, (numPeople || avatarUrls.length) - maxVisible);

    return (
        <div className={`avatar-circles ${className}`}>
            {visibleAvatars.map((avatar, index) => (
                <div
                    key={index}
                    className="avatar-circle"
                    style={{ zIndex: maxVisible - index }}
                    title={avatar.name || `User ${index + 1}`}
                >
                    {avatar.imageUrl ? (
                        <img
                            src={avatar.imageUrl}
                            alt={avatar.name || `Avatar ${index + 1}`}
                            className="avatar-image"
                        />
                    ) : (
                        <div className="avatar-placeholder">
                            {avatar.name ? avatar.name.charAt(0).toUpperCase() : '?'}
                        </div>
                    )}
                </div>
            ))}

            {remainingCount > 0 && (
                <div
                    className="avatar-circle avatar-count"
                    style={{ zIndex: 0 }}
                    title={`${remainingCount} more`}
                >
                    <span>+{remainingCount}</span>
                </div>
            )}
        </div>
    );
};

export default AvatarCircles;
