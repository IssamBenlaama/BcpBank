import React, { forwardRef } from 'react';

const MyComponent = (props, ref) => {
    // ...existing code...
    return <div ref={ref} {...props}>Hello</div>;
};

export default forwardRef(MyComponent);