// Polling pauses after an error, so temporary problems have to be retried.
// Errors such as "not found" are final.
export function getPollingOptions(refreshInterval) {
  return {
    refreshInterval,
    errorRetryInterval: refreshInterval,
    shouldRetryOnError: ({ status }) => !status || status === 429 || status >= 500,
  };
}
