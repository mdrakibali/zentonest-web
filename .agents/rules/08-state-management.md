# State management

Keep interaction state in the component that owns it. Lift shared state to the nearest common parent. Derive values during render when they follow directly from props or state. Use URL state for filters or selections that should be shareable or navigable.

Add a shared store only when a feature needs state across decoupled parts of the app. Evaluate the existing React primitives before adding a dependency.
