import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
	const feed = useSelector((store) => store.feed);
	const dispatch = useDispatch();
	const getFeed = async () => {
		try {
			const feed = await axios.get(BASE_URL + "/feed", {
				withCredentials: true,
			});
			dispatch(addFeed(feed.data));
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		getFeed();
	}, []);
	return (
		feed && (
			<div className="flex justify-center p-8">
				<UserCard user={feed[0]} />
			</div>
		)
	);
};

export default Feed;
