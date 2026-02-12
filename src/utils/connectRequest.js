import { createSlice } from "@reduxjs/toolkit";

const connectRequestSlice = createSlice({
	name: "connectRequest",
	initialState: null,
	reducers: {
		addConnectionRequest: (state, action) => {
			return action.payload;
		},
		removeConnectRequest: (state, action) => {
			const newArray = state.filter((r) => r._id !== action.payload);
			return newArray;
		},
	},
});

export const { addConnectionRequest, removeConnectRequest } =
	connectRequestSlice.actions;

export default connectRequestSlice.reducer;
