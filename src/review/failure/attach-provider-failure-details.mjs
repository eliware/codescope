function attachProviderFailureDetails(failure, { cause }) {
  const event = cause?.event;
  const eventError = event?.error && typeof event.error === "object" ? event.error : event;
  const details = {
    code: cause?.code ?? eventError?.code,
    type: cause?.type ?? eventError?.type,
    status: cause?.status ?? cause?.status_code ?? eventError?.status ?? eventError?.status_code,
    parameter: cause?.parameter ?? cause?.param ?? eventError?.param ?? eventError?.parameter,
    requestId:
      cause?.requestId ??
      cause?.request_id ??
      cause?._request_id ??
      event?.request_id ??
      event?.requestId ??
      event?._request_id,
  };
  for (const field of ["code", "type", "status", "parameter", "requestId"]) {
    const value = details[field];
    if (value !== undefined) failure[field] = value;
  }
  return failure;
}

export { attachProviderFailureDetails as default };
