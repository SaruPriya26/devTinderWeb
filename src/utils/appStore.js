import { configureStore } from "@reduxjs/toolkit";
import useReducer from "../utils/userSlice";
import feedReducer from "../utils/feedSlice";
import connectionReducer from "../utils/connections";
import connectRequest from "../utils/connectRequest";

const appStore = configureStore({
	reducer: {
		user: useReducer,
		feed: feedReducer,
		connections: connectionReducer,
		connectionRequest: connectRequest,
	},
});

export default appStore;
