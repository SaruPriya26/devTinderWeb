import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
	const feed = useSelector((store) => store.feed);
	console.log("data", feed);
	const dispatch = useDispatch();
	const getFeed = async () => {
		try {
			const feed = await axios.get(BASE_URL + "/user/feed", {
				withCredentials: true,
			});
			console.log("feed", feed);
			dispatch(addFeed(feed.data));
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		getFeed();
	}, []);

	if (!feed) return;

	if (feed.length === 0) {
		return <div>No feed found</div>;
	}

	return (
		feed && (
			<div className="bg-neutral flex justify-center p-8">
				<UserCard user={feed[0]} />
			</div>
		)
	);
};

export default Feed;
