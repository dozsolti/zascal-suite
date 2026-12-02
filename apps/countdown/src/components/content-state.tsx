export type ContentState = "loading" | "empty" | "content";

type ContentWrapperProps = {
  state: ContentState;
  testState?: ContentState;
  states: Record<ContentState, React.ReactNode>;
};
export function ContentWrapper({
  state,
  states,
  testState,
}: ContentWrapperProps) {
  return <>{states[testState ?? state]}</>;
}
