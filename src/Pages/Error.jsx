import React from 'react';
import { useRouteError } from 'react-router';

const Error = () => {
    const error = useRouteError();
    return (
        <>
            <div>{error.message}</div>
            <div>404 error</div>
        </>
    );
};

export default Error;