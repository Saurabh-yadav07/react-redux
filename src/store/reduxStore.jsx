import { createStore } from "redux";

const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "INCREMENTBY2":
      return { count: state.count + 2 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "DECREMENTBY2":
      return { count: state.count - 2 };
    default:
      return state;
  }
};

const store = createStore(counterReducer);

export default store;
