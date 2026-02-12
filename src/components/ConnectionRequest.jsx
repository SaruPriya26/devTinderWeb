import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
	addConnectionRequest,
	removeConnectRequest,
} from "../utils/connectRequest";

const ConnectionRequest = () => {
	const connectionRequest = useSelector((store) => store.connectionRequest);
	const dispatch = useDispatch();
	const fetchConnectionRequest = async () => {
		const res = await axios.get(BASE_URL + "/user/requests", {
			withCredentials: true,
		});
		dispatch(addConnectionRequest(res.data.data));
	};

	useEffect(() => {
		fetchConnectionRequest();
	}, []);
	const handleConnectionRequest = async (status, id) => {
		try {
			const res = await axios.post(
				BASE_URL + "/request/review/" + status + "/" + id,
				{},
				{ withCredentials: true },
			);
			if (res.status === 200) {
				dispatch(removeConnectRequest(id));
			}
		} catch (err) {
			console.log(err);
		}
	};

	if (!connectionRequest) return;

	if (connectionRequest.length === 0) {
		return <div>No connections request found</div>;
	}

	return (
		<div className="justify-center p-4">
			<h1 className="flex justify-center mb-3 text-xl">Connections</h1>
			<div className="flex justify-center align-center flex-col">
				{connectionRequest &&
					connectionRequest.map((request) => {
						const { _id, firstName, lastName, age, gender, photoUrl, about } =
							request.fromUserId;
						return (
							<div
								key={request._id}
								className="bg-neutral flex flex-wrap align-center justify-center p-2 m-4"
							>
								<img src={photoUrl} alt="photo" className="w-20 h-20" />
								<div className="flex justify-center">
									<div className="w-50 p-2">
										<h2 className="">{firstName + " " + lastName}</h2>
										<p className="">{age + " " + gender}</p>
										<p className="">{about}</p>
									</div>
									<div className="w-50 card-actions justify-center mt-3 p-2">
										<button
											className="btn btn-primary"
											onClick={() =>
												handleConnectionRequest("accepted", request._id)
											}
										>
											Accept
										</button>
										<button
											className="btn btn-primary"
											onClick={() =>
												handleConnectionRequest("rejected", request._id)
											}
										>
											Reject
										</button>
									</div>
								</div>
							</div>
						);
					})}
			</div>
		</div>
	);
};

export default ConnectionRequest;
