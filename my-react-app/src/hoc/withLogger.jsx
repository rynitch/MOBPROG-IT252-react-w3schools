import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`[${componentName}] rendered with props:`, props);
    }, [props]);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
