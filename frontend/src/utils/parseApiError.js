export const parseApiError = (
    error,
    fallbackMessage = 'Request failed',
    networkMessage = 'Server unreachable. Please start backend server on port 5000.'
) => {
    if (error?.response?.data?.message) return error.response.data.message;
    if (error?.response?.data?.error) return error.response.data.error;
    if (error?.code === 'ERR_NETWORK' || !error?.response) {
        return networkMessage;
    }
    return fallbackMessage;
};
