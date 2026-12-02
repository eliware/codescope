import throwSessionFailure from "../review/failure.mjs";

function writePhaseFailure({ cause, createFailure }) {
  return throwSessionFailure({ cause, createFailure });
}

export { writePhaseFailure as default };
