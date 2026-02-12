import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
	const dispatch = useDispatch();
	const { _id, firstName, lastName, age, gender, photoUrl, about } = user;

	const sendRequest = async (status, id) => {
		try {
			const res = await axios.post(
				BASE_URL + "/request/send/" + status + "/" + id,
				{},
				{ withCredentials: true },
			);
			if (res.status === 200) {
				dispatch(removeFeed(id));
			}
		} catch (err) {
			console.log(err);
		}
	};
	return (
		<div className="card bg-neutral bg-base-100 w-96 shadow-sm">
			<figure>
				<img src={photoUrl} alt="Shoes" />
			</figure>
			<div className="card-body">
				<h2 className="card-title">{firstName + " " + lastName}</h2>
				<p>
					{age} {gender}
				</p>
				<p>{about}</p>
				<div className="card-actions justify-center mt-3">
					<button
						className="btn btn-primary"
						onClick={() => sendRequest("ignored", _id)}
					>
						Ignore
					</button>
					<button
						className="btn btn-primary"
						onClick={() => sendRequest("interested", _id)}
					>
						Interested
					</button>
				</div>
			</div>
		</div>
	);
};

export default UserCard;
