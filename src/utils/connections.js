import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
	name: "connections",
	initialState: null,
	reducers: {
		addConnection: (state, action) => {
			return action.payload;
		},
		removeConnection: (state, action) => {
			const newArray = state.filter((r) => r._id !== action.payload);
			return newArray;
		},
	},
});

export const { addConnection, removeConnection } = connectionSlice.actions;

export default connectionSlice.reducer;
