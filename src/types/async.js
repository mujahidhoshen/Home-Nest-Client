// Request/Response type definitions
export const RequestStatus = {
  IDLE: "idle",
  PENDING: "pending",
  SUCCESS: "success",
  ERROR: "error"
};

export function createAsyncState(initialData = null) {
  return {
    data: initialData,
    status: RequestStatus.IDLE,
    error: null,
    isLoading: false,
    isError: false,
    isSuccess: false
  };
}

export function createAsyncAction(type) {
  return {
    PENDING: `${type}_PENDING`,
    SUCCESS: `${type}_SUCCESS`,
    ERROR: `${type}_ERROR`,
    RESET: `${type}_RESET`
  };
}

export function handleAsyncAction(state, action, type) {
  switch (action.type) {
    case type.PENDING:
      return {
        ...state,
        status: RequestStatus.PENDING,
        isLoading: true,
        error: null
      };
    case type.SUCCESS:
      return {
        ...state,
        data: action.payload,
        status: RequestStatus.SUCCESS,
        isLoading: false,
        isSuccess: true
      };
    case type.ERROR:
      return {
        ...state,
        error: action.payload,
        status: RequestStatus.ERROR,
        isLoading: false,
        isError: true
      };
    case type.RESET:
      return createAsyncState(state.data);
    default:
      return state;
  }
}
