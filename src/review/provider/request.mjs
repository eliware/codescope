async function requestProviderResponse(
  client,
  request,
  signal,
  debugRequest = false,
  debugMarkers,
) {
  let response;
  if (debugRequest) {
    const streamRequest = { ...request, stream: true };
    if (debugMarkers?.request) console.error(debugMarkers.request);
    console.error(JSON.stringify(streamRequest, null, 2));
    const events = [];
    let requestId;
    let stream;
    const result = client.responses.create(streamRequest, { signal });
    if (typeof result?.withResponse === "function") {
      const resultWithResponse = await result.withResponse();
      stream = resultWithResponse.data;
      requestId = resultWithResponse.request_id;
    } else {
      stream = await result;
    }

    let streamFailure;
    if (stream?.[Symbol.asyncIterator]) {
      for await (const event of stream) {
        events.push({
          type: event.type,
          response_id: event.response_id ?? event.responseId ?? event.response?.id,
          request_id: event.request_id ?? event.requestId ?? requestId,
          ...(event.type === "response.reasoning_summary_text.delta" ? { delta: event.delta } : {}),
        });
        if (event.type === "response.completed") response = event.response;
        if (event.type === "response.failed") {
          const eventError = event.error ?? event.response?.error ?? {};
          streamFailure = new Error(eventError.message ?? "OpenAI response failed");
          streamFailure.name = "ResponsesError";
          streamFailure.event = event;
          streamFailure.providerResponse = event.response;
          streamFailure.code = eventError.code;
          streamFailure.type = eventError.type;
          streamFailure.status = eventError.status ?? eventError.status_code;
          streamFailure.parameter = eventError.param ?? eventError.parameter;
          streamFailure.requestId =
            event.request_id ?? event.requestId ?? requestId ?? event.response?.request_id;
        }
      }
    }

    console.error("--- RESPONSE EVENTS ---");
    console.error(JSON.stringify(events, null, 2));
    if (streamFailure) throw streamFailure;
    if (response === undefined) {
      throw new Error("OpenAI event stream returned no completed response");
    }
  } else {
    response = await client.responses.create(request, { signal });
  }

  if (debugRequest && debugMarkers?.response) {
    console.error(debugMarkers.response);
    console.error(JSON.stringify(response, null, 2));
  }
  return response;
}

export { requestProviderResponse as default };
