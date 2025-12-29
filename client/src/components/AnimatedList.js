import React, { useState, useEffect } from 'react';
import './AnimatedList.css';

export const AnimatedListItem = ({ children, index }) => {
    return (
        <div
            className="animated-list-item"
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            {children}
        </div>
    );
};

export const AnimatedList = ({
    children,
    className = '',
    delay = 1000,
    staggerDelay = 100
}) => {
    const [visibleItems, setVisibleItems] = useState(0);
    const childrenArray = React.Children.toArray(children);

    useEffect(() => {
        if (visibleItems < childrenArray.length) {
            const timeout = setTimeout(() => {
                setVisibleItems(prev => prev + 1);
            }, delay);

            return () => clearTimeout(timeout);
        }
    }, [visibleItems, childrenArray.length, delay]);

    return (
        <div className={`animated-list ${className}`}>
            {childrenArray.slice(0, visibleItems).map((item, index) => (
                <AnimatedListItem key={index} index={index}>
                    {item}
                </AnimatedListItem>
            ))}
        </div>
    );
};

export default AnimatedList;
